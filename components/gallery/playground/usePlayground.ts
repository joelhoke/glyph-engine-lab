'use client'

import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../home/useReducedMotion'
import { useSectionVisibility } from '../../home/useSectionVisibility'

export interface PlaygroundEngine<S> {
  update(settings: S): void
  render(delta: number, running: boolean): void
  getFrame?(): { time: number; camera?: number[] }
  dispose(): void
}
// Some studio players already own a frame loop and redraw on update.
type Player<S> = Omit<PlaygroundEngine<S>, 'render'> & { play(running: boolean): void }
type Engine<S> = PlaygroundEngine<S> | Player<S>
export type EngineFactory<S> = (canvas: HTMLCanvasElement, settings: S, fail: (message: string) => void) => Promise<Engine<S>>

function update<S>(engine: Engine<S>, settings: S) {
  engine.update(settings)
  if ('render' in engine) engine.render(0, false)
}

/** One lifecycle for lazy loading, motion preferences, visibility, and GPU cleanup. */
export function usePlayground<S>(settings: S, create: EngineFactory<S>) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const engine = useRef<Engine<S> | null>(null)
  const latest = useRef(settings)
  const [menuOpen, setMenuOpen] = useState(false)
  const { ref, near, active } = useSectionVisibility<HTMLDivElement>(!menuOpen)
  const reduced = useReducedMotion()
  const [intent, setIntent] = useState<'auto' | 'play' | 'pause'>('auto')
  // A cached player can finish resetting in one React batch. Track its
  // identity so playback always attaches to the replacement instance.
  const [loaded, setLoaded] = useState<Engine<S> | null>(null)
  const [error, setError] = useState('')
  const [revision, setRevision] = useState(0)
  const running = intent === 'play' || (intent === 'auto' && !reduced)
  useEffect(() => { if (reduced) setIntent(value => value === 'play' ? 'pause' : value) }, [reduced])
  useEffect(() => {
    latest.current = settings
    try { if (engine.current) update(engine.current, settings) }
    catch { setError('The preview could not update. Try resetting the playground.') }
  }, [settings])
  useEffect(() => {
    if (!near || !canvas.current) return
    let canceled = false
    let instance: Engine<S> | undefined
    setLoaded(null); setError('')
    const fail = (message: string) => { if (!canceled) setError(message) }
    const lost = (event: Event) => { event.preventDefault(); fail('The graphics connection was interrupted. Reset to try again.') }
    const element = canvas.current
    element.addEventListener('webglcontextlost', lost)
    create(element, latest.current, fail).then(value => {
      if (canceled) { value.dispose(); return }
      instance = value; engine.current = value
      update(value, latest.current); setLoaded(value)
    }).catch(() => fail('The preview could not start. Try resetting, or use a browser with hardware acceleration.'))
    return () => { canceled = true; element.removeEventListener('webglcontextlost', lost); instance?.dispose(); engine.current = null }
  }, [near, create, revision])
  useEffect(() => {
    if (!loaded || loaded !== engine.current || !active || error) return
    if ('play' in loaded) {
      loaded.play(running)
      return () => loaded.play(false)
    }
    let frame = 0, last = 0
    const tick = (now: number) => {
      if (loaded !== engine.current) return
      try { loaded.render(last ? Math.min((now - last) / 1000, 0.05) : 0, running) }
      catch { setError('The preview stopped. Reset to try again.'); return }
      last = now; frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [loaded, active, running, error])
  return { canvas, ref, ready: !!loaded, error, reduced, running, playbackChanged: intent !== 'auto', setMenuOpen,
    getFrame: () => engine.current?.getFrame?.() ?? { time: 0 },
    pause: () => setIntent('pause'),
    toggle: () => setIntent(running ? 'pause' : 'play'),
    reset: () => { setIntent('auto'); setRevision(value => value + 1) },
  }
}

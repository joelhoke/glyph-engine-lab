'use client'

import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState, type PointerEvent } from 'react'
import { W, H, HALF, clamp, palettes } from '../../../public/assets/gallery/inkblot-studio/src/core/paper.js'
import { History, fresh, readStudy, sample, uniqueSeed, type Drop, type Edit, type Study } from '../../../public/assets/gallery/inkblot-studio/src/core/study.js'
import { ActionButton, SelectControl, UndoButton } from '../playground/Controls'
import PaletteSelect from '../playground/PaletteSelect'
import PlaygroundShell from '../playground/PlaygroundShell'
import { Preview } from '../playground/Preview'
import { usePlayground, type EngineFactory } from '../playground/usePlayground'
import { useUndoHistory } from '../playground/useUndoHistory'
import styles from '../playground/playground.module.css'
import tide from './tide.inkblot.json'
import canopy from './canopy.inkblot.json'
import { copyLeaf, createEngine, drawTrail } from './renderer'
import local from './inkblot.module.css'

const studies = [
  { name: 'Wings', open: () => ({ ...sample(), id: 'wings' }) },
  { name: 'Tide', open: () => readStudy(JSON.stringify(tide)) },
  { name: 'Canopy', open: () => readStudy(JSON.stringify(canopy)) },
]
const snapshot = (history: History) => ({ doc: history.snapshot(), at: Date.now() })
const defaultWell = (palette: number) => palettes[palette].method === 'mono' ? palettes[palette].wells.length - 1 : 0
const initialAim = { x: 475, y: 400 }
type Stroke = { id: number; drop: Drop; distance: number }
type Press = { id: number; start: number; t: number }
type Fold = 'held' | 'pressing' | 'printing' | 'opening'

function point(event: PointerEvent<HTMLCanvasElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  return {
    x: W * clamp((event.clientX - rect.left) / rect.width),
    y: H * clamp((event.clientY - rect.top) / rect.height),
  }
}

export default function InkblotPlayground() {
  const [history] = useState(() => new History(studies[0].open()))
  const [{ doc, at }, setPrint] = useState(() => snapshot(history))
  const [shown, setShown] = useState<Study>()
  const [seconds, setSeconds] = useState(0)
  const [well, setWell] = useState(0)
  const [fold, setFold] = useState<Fold>()
  const [aim, setAim] = useState(initialAim)
  const stroke = useRef<Stroke | null>(null)
  const press = useRef<Press | null>(null)
  const timer = useRef<number>(undefined)
  const sheen = useRef<HTMLCanvasElement>(null)
  const draft = useRef<HTMLCanvasElement>(null)
  const leaf = useRef<HTMLCanvasElement>(null)
  const { record, canUndo, undo, clear } = useUndoHistory()
  const create = useCallback<EngineFactory<Study>>(async (art, _, fail) =>
    createEngine(art, sheen.current!, history, setShown, setSeconds, fail), [history])
  const play = usePlayground(doc, create)
  const pending = doc !== shown
  const locked = !!fold || !!play.error || !play.ready
  const wet = !pending && seconds > 0
  const duration = play.reduced ? 0 : 420
  const { wells } = palettes[doc.palette]
  const studioHref = useMemo(() => '/assets/gallery/inkblot-studio/#' +
    new URLSearchParams({ gallery: JSON.stringify(doc), ink: String(well), at: String(at) }), [doc, well, at])

  function commit(action: Edit) {
    history.commit(action)
    record(() => {
      history.undo()
      setPrint(snapshot(history))
    })
    setPrint(snapshot(history))
  }

  function changePaper(next: Study, ink = defaultWell(next.palette)) {
    const before = history.snapshot()
    function load(print: Study, color: number) {
      history.load(print)
      setWell(color)
      setPrint(snapshot(history))
    }
    record(() => load(before, well))
    load(next, ink)
  }

  function reset() {
    cancel()
    history.load(studies[0].open())
    setWell(0)
    setAim(initialAim)
    setPrint(snapshot(history))
    clear()
    if (play.error) play.reset()
  }

  function beginStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (locked || !event.isPrimary || event.button !== 0 || stroke.current) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const drop: Drop = {
      kind: 'drop', ...point(event), ink: well, palette: doc.palette,
      t: history.now(), seed: uniqueSeed(), path: [],
    }
    stroke.current = { id: event.pointerId, drop, distance: 0 }
    drawTrail(draft.current!, drop)
  }

  function draw(event: PointerEvent<HTMLCanvasElement>) {
    const active = stroke.current
    if (active?.id !== event.pointerId || active.distance >= 600) return
    const { x, y } = point(event)
    const { drop } = active
    const last = drop.path.at(-1)
    const distance = Math.hypot(x - (last?.[0] ?? drop.x), y - (last?.[1] ?? drop.y))
    if (distance < (last ? 1.6 : 4 * W / event.currentTarget.clientWidth)) return
    active.distance += distance
    drop.path.push([x, y, history.now() - drop.t])
    drawTrail(draft.current!, drop)
  }

  function endStroke(event: PointerEvent<HTMLCanvasElement>) {
    const active = stroke.current
    if (active?.id !== event.pointerId) return
    if (event.type === 'pointerup') {
      draw(event)
      commit(active.drop)
    } else drawTrail(draft.current!)
    stroke.current = null
  }

  // Hold the paper closed until the worker has finished both halves of the
  // new impression. A long press changes the simulation's pressure.
  function startFold(id: number) {
    if (locked || !wet || stroke.current || press.current) return
    press.current = { id, t: history.now(), start: performance.now() }
    copyLeaf(leaf.current!, play.canvas.current!, sheen.current!)
    setFold('held')
  }

  function release(id: number) {
    const active = press.current
    if (active?.id !== id) return
    press.current = null
    const elapsed = performance.now() - active.start
    const pressure = clamp((elapsed - 260) / 1550)
    setFold('pressing')
    timer.current = window.setTimeout(() => {
      setFold('printing')
      commit({ kind: 'fold', t: active.t, pressure })
    }, Math.max(0, duration - elapsed))
  }

  useEffect(() => {
    if (!pending && !stroke.current) drawTrail(draft.current!)
    if (fold === 'printing' && (!pending || play.error)) {
      copyLeaf(leaf.current!, play.canvas.current!, sheen.current!)
      setFold('opening')
    }
    if (fold === 'opening') {
      const timeout = window.setTimeout(() => setFold(undefined), duration)
      return () => window.clearTimeout(timeout)
    }
  }, [pending, fold, duration, play.canvas, play.error])

  const cancel = useCallback(() => {
    if (press.current) {
      press.current = null
      setFold('opening')
    }
    if (stroke.current) {
      stroke.current = null
      drawTrail(draft.current!)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('blur', cancel)
    return () => {
      window.clearTimeout(timer.current)
      window.removeEventListener('blur', cancel)
    }
  }, [cancel])

  function tapFold() {
    startFold(-1)
    release(-1)
  }

  const shortcut = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing) return
    if (stroke.current || fold) {
      if (event.key === 'Escape' || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z')) {
        event.preventDefault()
        cancel()
      }
      return
    }
    if (locked || event.altKey || event.metaKey || event.ctrlKey) return
    const target = event.target
    if (!(target instanceof HTMLElement) || !target.closest('[data-playground-workspace]') || target.closest('[role="combobox"]')) return
    const key = event.key.toLowerCase()
    if (key === 'f' && !event.repeat) {
      event.preventDefault()
      tapFold()
    } else if (target === play.canvas.current) {
      if (key.startsWith('arrow')) {
        event.preventDefault()
        const step = event.shiftKey ? 35 : 7
        setAim({
          x: clamp(aim.x + (key === 'arrowright' ? step : key === 'arrowleft' ? -step : 0), 0, W),
          y: clamp(aim.y + (key === 'arrowdown' ? step : key === 'arrowup' ? -step : 0), 0, H),
        })
      } else if ((key === ' ' || key === 'enter') && !event.repeat) {
        event.preventDefault()
        commit({ kind: 'drop', ...aim, ink: well, palette: doc.palette, t: history.now(), seed: uniqueSeed(), path: [] })
      }
    }
  })
  useEffect(() => {
    document.addEventListener('keydown', shortcut, true)
    return () => document.removeEventListener('keydown', shortcut, true)
  }, [])

  const estimate = seconds > 60 ? 'Dry in ~' + Math.round(seconds / 60) + ' min' : 'Dry in ' + seconds + 's'
  const hint = pending ? 'Making the print…' : fold === 'held' ? 'Hold for more pressure. Release to reveal the print.'
    : wet ? 'Tap or drag to add ink. Press Fold longer to spread it.'
    : 'Tap or drag to add fresh ink. Only wet ink transfers.'
  return <PlaygroundShell title="Inkblot" eyebrow="Folded ink prints"
    description="Pick an ink and tap the paper, then fold it to see the other half of your print. Dry a layer to keep it in place while you add the next one."
    onMenuOpenChange={play.setMenuOpen} controls={<div className={local.panel}>
      <div className={local.tools}>
        <ActionButton icon="fold" className={local.fold} data-held={fold === 'held'}
          disabled={fold !== 'held' && (locked || !wet)} aria-keyshortcuts="F"
          onPointerDown={event => {
            if (!event.isPrimary || event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            startFold(event.pointerId)
          }}
          onPointerUp={event => release(event.pointerId)} onLostPointerCapture={cancel} onPointerCancel={cancel}
          onClick={event => { if (!event.detail) tapFold() }}>Fold</ActionButton>
        <ActionButton icon="dry" aria-label="Dry now" aria-describedby="dry-time" disabled={locked || !wet} onClick={() => commit({ kind: 'dry' })}>
          <span>Dry now<small id="dry-time">{pending ? '…' : wet ? estimate : 'Dry'}</small></span>
        </ActionButton>
      </div>
      <fieldset disabled={locked} className={styles.settings}>
        <PaletteSelect options={palettes} value={doc.palette}
          onChange={palette => { if (palette !== doc.palette) changePaper({ ...history.snapshot(), palette }) }} />
        <div className={local.inks} role="group" aria-label="Ink wells">
          {wells.map(([name, hex], i) => <button key={name} type="button" aria-label={name + ' ink'}
            title={name} aria-pressed={well === i} onClick={() => setWell(i)}>
            <span style={{ backgroundColor: hex }} />
          </button>)}
        </div>
        <SelectControl label="Study" value={doc.id}
          icon={id => <img className={local.study} src={`/assets/gallery/inkblot/${id}.webp`} alt="" width="150" height="100" />}
          onChange={id => changePaper(studies.find(s => s.name.toLowerCase() === id)!.open())}>
          {studies.map(s => <option key={s.name} value={s.name.toLowerCase()}>{s.name}</option>)}
        </SelectControl>
      </fieldset>
      <div className={local.actions}>
        <UndoButton canUndo={!locked && canUndo} onUndo={undo} />
        <ActionButton icon="remove" disabled={locked || !doc.actions.length}
          onClick={() => changePaper({ ...fresh(), palette: doc.palette }, well)}>Clear</ActionButton>
        <ActionButton icon="reset" disabled={!!fold} onClick={reset}>Reset</ActionButton>
      </div>
    </div>}>
    <Preview {...play} viewport={play.ref} label="Inkblot paper. Aim with the arrow keys, press Space to drop ink and F to fold." hint={hint} studioPending={!play.ready}
      studioHref={play.ready ? studioHref : undefined} repo="joelhoke/inkblot-playground"
      canvasProps={{ width: W, height: H, tabIndex: 0, 'aria-busy': pending,
        onPointerDown: beginStroke, onPointerMove: draw, onPointerUp: endStroke,
        onPointerCancel: endStroke, onLostPointerCapture: endStroke,
      }}>
      <div className={local.paper} data-fold={fold} aria-hidden="true">
        <canvas width={W} height={H} ref={sheen} />
        <canvas width={W} height={H} ref={draft} />
        <div className={local.leaf}><canvas width={HALF} height={H} ref={leaf} /></div>
        <span className={local.aim} style={{ left: 100 * aim.x / W + '%', top: 100 * aim.y / H + '%', backgroundColor: wells[well][1] }} />
      </div>
    </Preview>
  </PlaygroundShell>
}

'use client'

import { useEffect, useRef, useState } from 'react'
import { useSectionVisibility } from '../../home/useSectionVisibility'
import { ActionButton, FullStudioLink, RangeControl, SelectControl, UndoButton } from '../playground/Controls'
import PlaygroundShell from '../playground/PlaygroundShell'
import { useUndoHistory } from '../playground/useUndoHistory'
import { withStudioState } from '../playground/studioHandoff'
import styles from '../playground/playground.module.css'
import { PROJECT_PREVIEWS } from '../../../content/projectPreviews'
import PanelSpacing from './PanelSpacing'
import { previewUrl } from './preview-url'

const media = PROJECT_PREVIEWS['/gallery/tunneltecture']
const studio = '/assets/gallery/tunneltecture-studio/index.html'
const families = ['Architectural', 'Organic', 'Geometric'] as const
const views = ['Orbit', 'Entrance'] as const
type Settings = { family: typeof families[number]; count: number; routeLength: number; view: typeof views[number] }
type Preview = { update(settings: Settings): void; camera(): object | undefined; dispose(): void }
const initial: Settings = { family: 'Architectural', count: 24, routeLength: 13.8, view: 'Orbit' }

export default function TunnelPlayground() {
  const [settings, setSettings] = useState(initial)
  const [revision, setRevision] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const { ref, near } = useSectionVisibility<HTMLDivElement>(!menuOpen)
  const preview = useRef<Preview | null>(null)
  const latest = useRef(initial)
  const history = useUndoHistory()

  useEffect(() => {
    latest.current = settings
    preview.current?.update(settings)
  }, [settings])

  useEffect(() => {
    const host = ref.current
    if (!near || !host) return
    let canceled = false
    setState('loading')
    const lost = () => setState('unavailable')
    host.addEventListener('webglcontextlost', lost, true)
    import(/* webpackIgnore: true */ previewUrl).then(({ createPreview }) => {
      if (canceled) return
      const instance: Preview = createPreview(host)
      preview.current = instance
      instance.update(latest.current)
      setState('ready')
    }).catch(() => { if (!canceled) setState('unavailable') })
    return () => {
      canceled = true
      host.removeEventListener('webglcontextlost', lost, true)
      preview.current?.dispose()
      preview.current = null
    }
  }, [near, ref, revision])

  function edit<K extends keyof Settings>(key: K, value: Settings[K]) {
    if (settings[key] === value) return
    history.record(() => setSettings(settings), key === 'count' ? key : undefined)
    setSettings({ ...settings, [key]: value })
  }

  function reset() {
    history.clear()
    setSettings(initial)
    setRevision(n => n + 1)
  }

  function studioHref() {
    const camera = preview.current?.camera()
    return camera || history.canUndo ? withStudioState(studio, { ...settings, camera }) : studio
  }

  return <PlaygroundShell title="Tunneltecture" eyebrow="Procedural architecture"
    description="Shape a passage from individually cut limestone panels. Change the cutout, panel count, and spacing, then look through the entrance."
    onMenuOpenChange={setMenuOpen} controls={<>
      <div className={styles.settings}>
        <SelectControl label="Tunnel family" value={settings.family} icon={{ Architectural: 'cube', Organic: 'surface', Geometric: 'shapes' }}
          onChange={value => edit('family', value as Settings['family'])}>
          {families.map(family => <option key={family}>{family}</option>)}
        </SelectControl>
        <RangeControl label="Panel count" value={settings.count} min={1} max={128} step={1} onChange={value => edit('count', value)} />
        <PanelSpacing value={settings.count > 1 ? settings.routeLength / (settings.count - 1) : 0}
          disabled={settings.count === 1} onChange={spacing => edit('routeLength', spacing * (settings.count - 1))} />
        <SelectControl label="Camera view" value={settings.view} icon={{ Orbit: 'orbit', Entrance: 'inspect' }}
          onChange={value => edit('view', value as Settings['view'])}>
          {views.map(view => <option key={view}>{view}</option>)}
        </SelectControl>
      </div>
      <div className={styles.actions}>
        <UndoButton canUndo={history.canUndo} onUndo={history.undo} />
        <ActionButton icon="reset" onClick={reset}>Reset</ActionButton>
      </div>
    </>}>
    <div ref={ref} className={styles.viewport} data-render-state={state}>
      {state !== 'ready' && <picture>
        <source media="(prefers-color-scheme: dark)" srcSet={media.darkPoster} />
        <img className={styles.poster} src={media.poster} alt="A passage through a sequence of limestone panels" />
      </picture>}
    </div>
    <div className={styles.previewFooter}>
      <p className={styles.hint}>Drag to orbit. Scroll or pinch to zoom.</p>
      <FullStudioLink href={studioHref} />
    </div>
    {state === 'unavailable' && <p className={styles.status} role="status">The 3D preview needs WebGL. Reset to try again.</p>}
  </PlaygroundShell>
}

'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ActionButton, RangeControl, SelectControl, UndoButton } from '../playground/Controls'
import PlaygroundShell from '../playground/PlaygroundShell'
import { Preview } from '../playground/Preview'
import { usePlayground } from '../playground/usePlayground'
import { useUndoHistory } from '../playground/useUndoHistory'
import styles from '../playground/playground.module.css'
import PaletteSelect from '../playground/PaletteSelect'
import { createEngine, studioHref, type Settings } from './renderer'
import { openingTime, palettes, previewUrl, studies } from './studio'
import local from './kaleidoscope.module.css'

const studyImage = (id: string) => `/assets/gallery/kaleidoscope/${id}.webp?v=${previewUrl.split('/').pop()}`
const paletteOptions = palettes.map(({ name, colors }) => ({
  name,
  gradient: `linear-gradient(105deg, ${[0, 1, 2, 5, 4, 3].map(i => '#' + colors[i]).join(', ')})`,
}))

function orientationIcon(layout: string) {
  const width = layout === 'side' ? 14 : 32
  const height = layout === 'stacked' ? 8 : 20
  return <svg aria-hidden="true" viewBox="0 0 36 24" width="29" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="2" y="2" width={width} height={height} rx="2" />
    {layout !== 'single' && <rect x={34 - width} y={22 - height} width={width} height={height} rx="2" />}
  </svg>
}

function mirrorIcon(value: string) {
  return <svg aria-hidden="true" viewBox="0 0 36 26" width="32" height="23" fill="none"
    stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
    {value === '2' ? <>
      <path d="M3 3 18 23 33 3" /><path d="M9 3 23 16 12 16 27 3" opacity=".65" />
    </> : <>
      <path d="M3 23 18 3 33 23Z" /><path d="M10.5 13H25.5L18 23Z" opacity=".65" />
    </>}
  </svg>
}

export default function KaleidoscopePlayground() {
  // The original renderer releases the WebGL context on disposal.
  const [revision, setRevision] = useState(0)
  return <Workspace key={revision} onReset={() => setRevision(n => n + 1)} />
}

function Workspace({ onReset }: { onReset(): void }) {
  const [settings, setSettings] = useState(studies[0])
  const { record, undo, canUndo } = useUndoHistory()
  const clock = useRef(openingTime)
  const [pausedAt, setPausedAt] = useState(openingTime)
  const create = useCallback((canvas: HTMLCanvasElement) => createEngine(canvas, clock), [])
  const play = usePlayground(settings, create)
  const drag = useRef({ x: 0, rotation: 0 })
  useEffect(() => { if (!play.running) setPausedAt(clock.current) }, [play.running])

  function change(next: Settings, group?: string) {
    const switchStudy = next.study !== settings.study
    const previousTime = clock.current
    function seek(time: number) {
      clock.current = time
      setPausedAt(time)
    }
    record(() => {
      if (switchStudy) seek(previousTime)
      setSettings(settings)
    }, group)
    if (switchStudy) seek(next.study === 'bloom' ? openingTime : 0)
    setSettings(next)
  }
  function edit<K extends Exclude<keyof Settings, 'study' | 'name' | 'layout'>>(key: K, value: Settings[K]) {
    if (settings[key] === value) return
    const discrete = key === 'mirrors' || key === 'triangle' || key === 'palette'
    change({ ...settings, [key]: value }, discrete ? undefined : key)
  }

  return <PlaygroundShell title="Kaleidoscope" eyebrow="Mirrored glass" stickyPreview
    description="Turn the barrel to shift the glass. Change the mirror angle to see a single bead become a ring of light."
    onMenuOpenChange={play.setMenuOpen} controls={<div className={local.controls}>
      <SelectControl label="Study" value={settings.study}
        icon={id => <img className={local.study} width="64" height="48" alt="" src={studyImage(id)} />}
        onChange={id => {
          if (id !== settings.study) change({ ...studies.find(s => s.study === id)!, layout: settings.layout, background: settings.background })
        }}>
        {studies.map(s => <option key={s.study} value={s.study}>{s.name.replace(' ', '\n')}</option>)}
      </SelectControl>
      <div className={`${styles.settings} ${local.optics}`}>
        <div className={local.orientation}>
          <SelectControl label="Orientation" value={settings.layout} icon={orientationIcon}
            onChange={layout => { if (layout !== settings.layout) change({ ...settings, layout }) }}>
            <option value="single">Single</option>
            <option value="side">Side by side</option>
            <option value="stacked">Stacked</option>
          </SelectControl>
        </div>
        <SelectControl label="Mirrors" value={settings.mirrors} icon={mirrorIcon} onChange={v => edit('mirrors', Number(v))}>
          <option value="2">Two mirrors</option><option value="3">Three mirrors</option>
        </SelectControl>
        {settings.mirrors === 2 ?
          <RangeControl label="Symmetry" min={3} max={24} step={1} value={settings.symmetry}
            display={`${settings.symmetry} folds · ${Number((180 / settings.symmetry).toFixed(1))}°`}
            onChange={value => edit('symmetry', value)} /> :
          <SelectControl label="Mirror angle" value={settings.triangle} onChange={v => edit('triangle', Number(v))}>
            <option value="0">60°</option><option value="1">45°</option><option value="2">30°</option>
          </SelectControl>}
        <RangeControl label="Barrel rotation" min={-180} max={180} step={0.1} value={settings.rotation}
          display={`${Number(settings.rotation.toFixed(1))}°`} onChange={value => edit('rotation', value)} />
        <div className={local.colors}>
          <PaletteSelect options={paletteOptions} value={settings.palette} onChange={v => edit('palette', v)} />
          <label className={styles.swatch}>Background
            <input type="color" value={settings.background} onChange={event => edit('background', event.target.value)} />
          </label>
        </div>
      </div>
      <div className={local.actions}>
        <ActionButton icon={play.running ? 'pause' : 'play'} onClick={play.toggle} disabled={!play.ready || !!play.error}>
          {play.running ? 'Pause' : 'Play'}
        </ActionButton>
        <UndoButton canUndo={canUndo} onUndo={undo} />
        <ActionButton icon="reset" onClick={onReset}>Reset</ActionButton>
      </div>
      <details className={styles.details}>
        <summary>Glass and motion</summary>
        <fieldset className={styles.settings}>
          <RangeControl label="Glass scale" min={35} max={180} step={1} value={settings.size} display={`${settings.size}%`} onChange={v => edit('size', v)} />
          <RangeControl label="Refraction" max={100} step={1} value={settings.refraction} onChange={v => edit('refraction', v)} />
          <RangeControl label="Tumble" max={100} step={1} value={settings.tumble} onChange={v => edit('tumble', v)} />
          <RangeControl label="Glow" max={100} step={1} value={settings.glow} onChange={v => edit('glow', v)} />
        </fieldset>
      </details>
    </div>}>
    <Preview {...play} viewport={play.ref} label={`${settings.name} kaleidoscope`}
      hint="Drag left or right to turn the barrel."
      studioHref={studioHref(settings, play.running, pausedAt)} repo="joelhoke/kaleidoscope"
      canvasProps={{
        style: { touchAction: 'pan-y', cursor: 'grab' },
        onPointerDown(event) {
          if (!event.isPrimary || event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current = { x: event.clientX, rotation: settings.rotation }
        },
        onPointerMove(event) {
          if (!event.currentTarget.hasPointerCapture(event.pointerId) || !event.isPrimary) return
          const degrees = drag.current.rotation + (event.clientX - drag.current.x) * .22
          edit('rotation', Math.round((((degrees + 180) % 360 + 360) % 360 - 180) * 10) / 10)
        },
      }}>
      {(!play.ready || play.error) && <img className={local.poster} alt={`${settings.name} kaleidoscope`} src={studyImage(settings.study)} />}
    </Preview>
  </PlaygroundShell>
}

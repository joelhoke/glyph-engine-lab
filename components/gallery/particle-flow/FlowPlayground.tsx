'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ActionButton, PaletteControl, PlaybackControls, RangeControl, SelectControl, UndoButton } from '../playground/Controls'
import PlaygroundShell from '../playground/PlaygroundShell'
import { Preview } from '../playground/Preview'
import { withStudioState } from '../playground/studioHandoff'
import { useLightTheme } from '../playground/useLightTheme'
import { usePlayground } from '../playground/usePlayground'
import { useUndoHistory } from '../playground/useUndoHistory'
import { createParticleEngine, randomizeParticleSettings } from './engine'
import { bindForceInput } from './forceInput'
import { initialEdits, meshStops, particleSettings, particleStops, studyNames, type ColorStop, type FlowEdits, type Study } from './studies'
import styles from '../playground/playground.module.css'
import flowStyles from './flow.module.css'

const patternIcons = { Vortex: 'orbit', ScatterTrip: 'noise', Tidal: 'surface', Ladder: 'ladder', Triforce: 'triforce', TwistedRibs: 'flow' } as const
const studio = '/assets/gallery/particle-flow-studio/'

export default function FlowPlayground() {
  const [edits, setEdits] = useState(initialEdits)
  const light = useLightTheme()
  const settings = useMemo(() => particleSettings(edits, light), [edits, light])
  const play = usePlayground(settings, createParticleEngine)
  const { record, undo, canUndo, clear } = useUndoHistory()
  const marker = useRef<HTMLSpanElement>(null)
  const { canvas, ready } = play
  const backgroundStops = edits.fill === 'mesh' ? meshStops : meshStops.slice(0, edits.fill === 'solid' ? 1 : 2)

  useEffect(() => {
    if (ready && canvas.current && marker.current) return bindForceInput(canvas.current, marker.current)
  }, [ready, canvas])

  function changePattern(study: Study) {
    if (!edits.generated && study === edits.study) return
    const previous = { study: edits.study, generated: edits.generated }
    record(() => setEdits(current => ({ ...current, ...previous })))
    setEdits(current => ({ ...current, study, generated: null }))
  }

  function randomize() {
    const candidate = crypto.getRandomValues(new Uint32Array(1))[0]
    const seed = candidate === settings.seed ? (candidate + 1) >>> 0 : candidate
    const generated = randomizeParticleSettings(settings, seed)
    const previous = edits.generated
    record(() => setEdits(current => ({ ...current, generated: previous })))
    setEdits(current => ({ ...current, generated }))
  }

  function change<K extends 'pointer' | 'fill' | 'mesh' | 'gradientMotion' | 'mapping' | 'speed'>(key: K, value: FlowEdits[K]) {
    const previous = edits[key]
    if (previous === value) return
    record(() => setEdits(current => ({ ...current, [key]: previous })), key === 'speed' ? 'speed' : undefined)
    setEdits(current => ({ ...current, [key]: value }))
  }

  function changeColor(stops: readonly ColorStop[], values: string[]) {
    const index = stops.findIndex((stop, i) => values[i].toLowerCase() !== settings[stop].toLowerCase())
    if (index < 0) return
    const stop = stops[index]
    const apply = (color: string | undefined) => setEdits(current => ({ ...current, colors: { ...current.colors, [stop]: color } }))
    record(() => apply(edits.colors[stop]), stop)
    apply(values[index])
  }

  function reset() {
    clear()
    setEdits(initialEdits)
    play.reset()
  }

  return <PlaygroundShell title="Particle Flow" description="Pull particles into swirls or push them apart. Their paths stir the colors beneath them."
    onMenuOpenChange={play.setMenuOpen} controls={<div className={flowStyles.flowControls}>
      <SelectControl label="Pointer force" icon={{ attract: 'grab', repel: 'breathe' }}
        value={edits.pointer} onChange={value => change('pointer', value as FlowEdits['pointer'])}>
        <option value="attract">Attract</option>
        <option value="repel">Repel</option>
      </SelectControl>
      <SelectControl label="Particle pattern" icon={patternIcons} buttons value={edits.generated ? 'custom' : edits.study} onChange={value => changePattern(value as Study)}>
        {studyNames.map(study => <option key={study}>{study}</option>)}
      </SelectControl>
      {edits.generated && <p role="status" className={styles.hint}>Custom pattern · {edits.generated.formation}</p>}
      <div className={styles.actions}>
        <ActionButton icon="roll" onClick={randomize} disabled={!ready || !!play.error}>Randomize</ActionButton>
        <UndoButton onUndo={undo} canUndo={canUndo} />
      </div>
      <SelectControl label="Background fill" icon={{ solid: 'object', linear: 'bands', radial: 'radial', mesh: 'elements' }}
        value={edits.fill} onChange={value => change('fill', value as FlowEdits['fill'])}>
        <option value="solid">Solid</option>
        <option value="linear">Linear</option>
        <option value="radial">Radial</option>
        <option value="mesh">Mesh</option>
      </SelectControl>
      {edits.fill !== 'solid' && <SelectControl label="Gradient motion" icon={{ off: 'pause', formation: 'flow', stir: 'ripple' }}
        value={settings.backgroundMotion} onChange={value => edits.fill === 'mesh'
          ? change('mesh', value as FlowEdits['mesh'])
          : change('gradientMotion', value as FlowEdits['gradientMotion'])}>
        <option value="off">Static</option>
        <option value="formation">Follow formation</option>
        {edits.fill === 'mesh' && <option value="stir">Stir + ripple</option>}
      </SelectControl>}
      <PaletteControl label="Particle colors" colors={particleStops.map(stop => settings[stop])} onChange={colors => changeColor(particleStops, colors)} />
      <PaletteControl label={edits.fill === 'solid' ? 'Background color' : 'Gradient colors'}
        colors={backgroundStops.map(stop => settings[stop])} onChange={colors => changeColor(backgroundStops, colors)} />
      <PlaybackControls running={play.running} onToggle={play.toggle} onReset={reset} disabled={!play.ready || !!play.error} />
      {play.reduced && !play.running && <p className={styles.hint}>Motion is paused for your preference. Play the animation to try the pointer forces.</p>}
      <details className={styles.details}><summary>Fine-tune the flow</summary><fieldset className={styles.settings}>
        <SelectControl label="Particle gradient" icon={{ radius: 'radial', height: 'rays', depth: 'cube' }}
          value={settings.gradient} onChange={value => {
            if (value !== settings.gradient) change('mapping', value as FlowEdits['mapping'])
          }}>
          <option value="radius">Radius</option>
          <option value="height">Height</option>
          <option value="depth">Depth</option>
        </SelectControl>
        <RangeControl label="Speed" value={edits.speed} display={`${edits.speed.toFixed(2)}×`} min={.25} max={2} step={.05} onChange={speed => change('speed', speed)} />
      </fieldset></details>
    </div>}>
    <Preview {...play} viewport={play.ref} label="Interactive particle formation"
      hint={`Move your pointer or touch the canvas to ${edits.pointer} particles. Focus the canvas and use the arrow keys to steer.`}
      studioHref={canUndo || play.playbackChanged
        ? withStudioState(studio, { settings, name: edits.generated ? 'Discovery' : edits.study, playing: play.running })
        : studio} repo="joelhoke/particle-flow">
      <span className={flowStyles.forceMarker} aria-hidden="true" hidden ref={marker} />
    </Preview>
  </PlaygroundShell>
}

'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSystemTheme } from '../../../engine/useSystemTheme'
import { PROJECT_PREVIEWS } from '../../../content/projectPreviews'
import { ActionButton, RangeControl, SelectControl, UndoButton } from '../playground/Controls'
import PaletteSelect from '../playground/PaletteSelect'
import PlaygroundShell from '../playground/PlaygroundShell'
import { Preview } from '../playground/Preview'
import { usePlayground, type EngineFactory } from '../playground/usePlayground'
import { useUndoHistory } from '../playground/useUndoHistory'
import styles from '../playground/playground.module.css'
import local from './optix.module.css'
import { openingPalette, starter } from './settings'
import { artwork, palettes, previewUrl } from './studio'

type Study = typeof starter & { palette?: number }
type Settings = Required<Study> & { reveal: boolean }
const media = PROJECT_PREVIEWS['/gallery/optix']
const tuning = { contrast: 'Contrast', scatter: 'Scatter', interaction: 'Ripple strength' } as const

export default function OptixPlayground() {
  const theme = useSystemTheme()
  const [study, setStudy] = useState<Study>(starter)
  const [reveal, setReveal] = useState(false)
  const { record, canUndo, undo, clear } = useUndoHistory()
  const settings = useMemo(() => ({
    ...study, palette: study.palette ?? openingPalette[theme], reveal,
  }), [study, theme, reveal])
  const toggle = useRef<() => void>(() => {})
  const create = useCallback<EngineFactory<Settings>>(async (canvas, initial, fail) => {
    const { createPreview } = await import(/* webpackIgnore: true */ previewUrl)
    return createPreview(canvas, initial, () => toggle.current(), fail)
  }, [])
  const play = usePlayground(settings, create)
  useEffect(() => { toggle.current = play.toggle }, [play.toggle])
  const disabled = !play.ready || !!play.error
  const params = new URLSearchParams({
    gallery: JSON.stringify({ ...study, palette: settings.palette }), paused: play.running ? '0' : '1', guide: reveal ? '1' : '0',
  })

  function change<K extends keyof Study>(key: K, value: Study[K]) {
    if (value === settings[key]) return
    record(() => setStudy(study), key === 'subject' || key === 'palette' ? undefined : key)
    setStudy({ ...study, [key]: value })
  }
  function reset() {
    clear()
    setStudy(starter)
    setReveal(false)
    play.reset()
  }
  const canvasAction = reveal ? 'Hide the outline' : play.running ? 'Pause the illusion' : 'Play the illusion'
  const hint = reveal ? 'Tap the canvas to hide the outline.' : play.running
    ? 'Move to stir the grain. Tap to hide the shape.'
    : 'Tap to play and see the shape again.'

  return <PlaygroundShell title="Optix" eyebrow="Motion illusions" stickyPreview fillModal
    description="The grain inside the shape moves against the grain around it. Pause and the shape disappears. Press play to bring it back."
    onMenuOpenChange={play.setMenuOpen} controls={<div className={local.panel}>
      <SelectControl label="Subject" value={study.subject} buttons onChange={id => change('subject', id)}
        icon={id => <span aria-hidden="true" className={local.subject} style={{ maskImage: `url(/assets/gallery/optix/${id}.webp)` }} />}>
        {artwork.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
      </SelectControl>
      <PaletteSelect options={palettes} value={settings.palette} onChange={index => change('palette', index)} />
      <div className={styles.settings}>
        <RangeControl label="Grain size" min={1} max={12} step={.1} value={study.grain}
          onChange={value => change('grain', value)} />
        <RangeControl label="Loop duration" min={2} max={12} step={1} value={study.duration}
          display={study.duration + 's'} onChange={value => change('duration', value)} />
      </div>
      <div className={local.actions}>
        <ActionButton icon={play.running ? 'pause' : 'play'} onClick={play.toggle} disabled={disabled}>
          {play.running ? 'Pause' : 'Play'}
        </ActionButton>
        <ActionButton icon="inspect" onClick={() => setReveal(!reveal)} disabled={disabled} aria-pressed={reveal}>
          {reveal ? 'Hide shape' : 'Show shape'}
        </ActionButton>
        <UndoButton canUndo={canUndo} onUndo={undo} />
        <ActionButton icon="reset" onClick={reset}>Reset</ActionButton>
      </div>
      <details className={styles.details}>
        <summary>Grain and ripples</summary>
        <fieldset>
          {(Object.keys(tuning) as (keyof typeof tuning)[]).map(key =>
            <RangeControl key={key} label={tuning[key]} max={100} step={1} value={study[key]}
              display={study[key] + '%'} onChange={value => change(key, value)} />)}
        </fieldset>
      </details>
    </div>}>
    <Preview {...play} viewport={play.ref} label={canvasAction} hint={hint}
      studioHref={`/assets/gallery/optix-studio/#${params}`} repo="joelhoke/optix"
      canvasProps={{
        role: 'button', tabIndex: disabled ? -1 : 0, 'aria-disabled': disabled,
        // Playback handles taps and ripples unless its placement guide is visible.
        onClick: reveal ? () => setReveal(false) : undefined,
        onKeyDown(event) {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          if (!event.repeat) reveal ? setReveal(false) : play.toggle()
        },
      }}>
      {disabled && <img className={local.poster} alt="Flight in Optix" src={theme === 'dark' ? media.darkPoster : media.poster} />}
    </Preview>
  </PlaygroundShell>
}

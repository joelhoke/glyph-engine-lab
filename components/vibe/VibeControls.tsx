'use client'

import { useMemo, useState } from 'react'
import type { QualityTier } from '../../engine/qualityTiers'
import type { SonificationDirection } from '../../engine/sonificationConfig'
import { CLIP_DURATION_DEFAULT_MS } from '../../engine/clipRecorder'
import VibeToolbar, { type VibeToolbarProps } from './VibeToolbar'
import AmbientCarousel, { type AmbientCarouselProps } from './AmbientCarousel'
import PondControl, { type PondControlProps } from './PondControl'
import SoundControl from './SoundControl'
import SonificationOverlay from './SonificationOverlay'
import { useSonification } from './useSonification'
import { useClipRecorder } from './useClipRecorder'

type VibeControlsProps = Omit<VibeToolbarProps, 'open' | 'sound' | 'onSoundConfigChange' | 'onSoundPlay' | 'onSoundPause' | 'clip'> & {
  qualityTier: number
  ambientControls: AmbientCarouselProps
  pondControls: PondControlProps
  onSoundInteract: () => void
}

/** Load the recording and audio engines only with the interactive editor.
 * The hooks own their resources and stop both on unmount. */
export default function VibeControls({
  qualityTier, ambientControls, pondControls, onSoundInteract, ...toolbar
}: VibeControlsProps) {
  const { canvasRef: sceneCanvasRef, config } = toolbar
  const [soundExpanded, setSoundExpanded] = useState(false)
  const sonification = useSonification({
    enabled: true,
    sceneCanvasRef,
    qualityTier: (qualityTier >= 0 && qualityTier <= 3 ? qualityTier : 0) as QualityTier,
    backgroundColor1: config.backgroundColor1,
    backgroundColor2: config.backgroundColor2,
    ambient: config.ambient,
  })

  // 15/10/5-second vibe clips: canvas captureStream + sonification
  // soundtrack. The dev-only ?clipTestMs= query param (clamped 500–15000)
  // OVERRIDES any chosen duration for automated verification; production has
  // no override and always honors the chooser's 5/10/15s selection.
  const clipDurationOverrideMs = useMemo(() => {
    if (process.env.NODE_ENV !== 'development' || typeof window === 'undefined') {
      return null
    }
    const raw = new URLSearchParams(window.location.search).get('clipTestMs')
    const parsed = raw ? Number(raw) : NaN
    return Number.isFinite(parsed)
      ? Math.min(CLIP_DURATION_DEFAULT_MS, Math.max(500, parsed))
      : null
  }, [])
  const clipRecorder = useClipRecorder({
    enabled: true,
    sceneCanvasRef,
    beginCapture: sonification.beginCapture,
    durationOverrideMs: clipDurationOverrideMs,
  })

  // Sound control: the transport locks out while a clip records (same gate as
  // the toolbar's Reset/Share), and the direction button cycles the sweep.
  const clipRecordingActive =
    clipRecorder.phase === 'recording' || clipRecorder.phase === 'processing'
  const SOUND_DIRECTION_CYCLE: readonly SonificationDirection[] = [
    'left-to-right',
    'top-to-bottom',
    'right-to-left',
    'bottom-to-top',
  ]
  const handleSoundPlay = () => {
    if (clipRecordingActive) return
    sonification.play()
  }
  const handleSoundPause = () => {
    if (clipRecordingActive) return
    sonification.pause()
  }
  const handleSoundDisable = () => {
    sonification.stop()
    setSoundExpanded(false)
  }
  const handleSoundCycleDirection = () => {
    const current = sonification.config.direction
    const index = SOUND_DIRECTION_CYCLE.indexOf(current)
    const next = SOUND_DIRECTION_CYCLE[(index + 1) % SOUND_DIRECTION_CYCLE.length]
    sonification.updateConfig({ direction: next })
  }

  return (
    <>
      <VibeToolbar
        {...toolbar}
        open
        onReset={() => {
          sonification.stop()
          toolbar.onReset()
        }}
        sound={sonification}
        onSoundConfigChange={sonification.updateConfig}
        onSoundPlay={sonification.play}
        onSoundPause={sonification.pause}
        clip={clipRecorder}
      />
      <AmbientCarousel {...ambientControls} />
      <PondControl {...pondControls} />
      <SoundControl
        expanded={soundExpanded}
        playback={sonification.playback}
        error={sonification.error}
        direction={sonification.config.direction}
        onExpand={() => setSoundExpanded(true)}
        onDisable={handleSoundDisable}
        onPlay={handleSoundPlay}
        onPause={handleSoundPause}
        onCycleDirection={handleSoundCycleDirection}
        onInteract={onSoundInteract}
      />
      <SonificationOverlay
        active={sonification.playback === 'playing' || sonification.playback === 'paused'}
        getSweepPosition={sonification.getSweepPosition}
        getActiveDirection={sonification.getActiveDirection}
      />
    </>
  )
}

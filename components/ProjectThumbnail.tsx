'use client'

import { memo, useEffect, useRef, useState } from 'react'
import { getProjectPreview } from '../content/projectPreviews'
import { observeThumbnail, useThumbnailEnvironment } from './useThumbnailEnvironment'
import styles from './ProjectThumbnail.module.css'

// Only public, build-time gallery art has a smaller variant. Keep revision
// query strings intact and pass community and hosted media through unchanged.
const tilePoster = (src: string) =>
  src.replace(/^\/assets\/gallery\/(?=(?:previews\/)?[\w-]+\.webp(?:\?|$))/, '/assets/gallery/tiles/')

// The carousel tops out at 560 CSS pixels. Use its 640px gallery tile on
// standard displays and keep the full poster available for denser screens.
function posterSources(src: string) {
  const tile = tilePoster(src)
  return tile === src ? undefined : `${tile} 1x, ${src} 2x`
}

/** Shared by gallery, homepage, collection cards and linked case-study teasers. */
export default memo(function ProjectThumbnail({ src, href, preview, active, alt = '', title = '', className = '', aspectRatio, compact = false, responsive, eager }: {
  src: string; href?: string; preview?: string; active?: boolean; alt?: string; title?: string; className?: string; aspectRatio?: string; compact?: boolean
  responsive?: boolean; eager?: boolean
}) {
  const media = getProjectPreview(href, src)
  const lightSource = media?.poster ?? src, darkSource = media?.darkPoster ?? lightSource
  const lightPoster = compact ? tilePoster(lightSource) : lightSource
  const darkPoster = compact ? tilePoster(darkSource) : darkSource
  const { motion, pageVisible, light } = useThumbnailEnvironment()
  const videoSrc = !light && media?.darkPoster ? media.darkVideo : media?.video ?? preview
  const root = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hovered, setHovered] = useState(false), [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [settled, setSettled] = useState(false)
  const [failedImage, setFailedImage] = useState(''), [failedVideo, setFailedVideo] = useState(''), [readyVideo, setReadyVideo] = useState('')
  const selectedPoster = light ? lightPoster : darkPoster
  const requested = (active ?? (hovered || focused)) && visible && motion && pageVisible
  const playing = requested && (focused || settled)

  // A swipe can pass several previews under a stationary pointer. Wait for
  // hover intent before attaching a multi-megabyte clip. Focus stays immediate.
  useEffect(() => {
    if (!requested || focused) { setSettled(false); return }
    const track = root.current?.closest('.home-gallery-track')
    let timer: number
    const waitForRest = () => {
      window.clearTimeout(timer)
      setSettled(false)
      timer = window.setTimeout(() => setSettled(true), 120)
    }
    waitForRest()
    track?.addEventListener('scroll', waitForRest, { passive: true })
    return () => {
      window.clearTimeout(timer)
      track?.removeEventListener('scroll', waitForRest)
    }
  }, [requested, focused])

  useEffect(() => {
    const node = root.current
    if (!node) return
    const unobserve = observeThumbnail(node, setVisible)
    // The entire link/button activates the thumbnail, including its title.
    const trigger = node.closest('a, button') ?? node
    const enter = () => setHovered(true), leave = () => setHovered(false)
    const focus = () => setFocused(true), blur = () => setFocused(false)
    if (active === undefined) {
      // The carousel can mount a poster after its link receives keyboard focus.
      if (trigger.matches(':focus-within')) focus()
      trigger.addEventListener('pointerenter', enter); trigger.addEventListener('pointerleave', leave)
      trigger.addEventListener('focusin', focus); trigger.addEventListener('focusout', blur)
    }
    return () => {
      unobserve()
      trigger.removeEventListener('pointerenter', enter); trigger.removeEventListener('pointerleave', leave)
      trigger.removeEventListener('focusin', focus); trigger.removeEventListener('focusout', blur)
    }
  }, [active === undefined])

  useEffect(() => {
    // A paused preview keeps its last decoded frame; leaving the viewport or
    // changing the media/theme releases it and restores the matching poster.
    setReadyVideo('')
  }, [videoSrc, visible, motion])

  useEffect(() => {
    const video = videoRef.current
    if (!video || !playing || !videoSrc || failedVideo === videoSrc) return
    let live = true
    video.play().catch(() => {
      if (!live) return
      // An interrupted play() or autoplay-policy rejection does not mean the
      // clip is broken. Keep the poster and retry on the next activation.
      // Actual loading/decoding failures are handled by the media error event.
      setReadyVideo('')
    })
    return () => { live = false; video.pause() }
  }, [playing, videoSrc, failedVideo])

  return <span ref={root} className={`${styles.root} ${className} ${playing && (!videoSrc || failedVideo === videoSrc) ? styles.drift : ''}`}
    style={aspectRatio ? { aspectRatio, height: 'auto' } : undefined}>
    <span className={styles.fallback} aria-hidden="true">{title}</span>
    {failedImage !== selectedPoster && <picture>
      {lightPoster !== darkPoster && <source media="(prefers-color-scheme: light)" srcSet={responsive ? posterSources(lightPoster) ?? lightPoster : lightPoster} />}
      <img srcSet={responsive ? posterSources(darkPoster) : undefined} src={darkPoster} alt={alt}
        loading={visible || eager ? 'eager' : 'lazy'} decoding="async" draggable={false} onError={() => setFailedImage(selectedPoster)} />
    </picture>}
    {visible && motion && (playing || readyVideo === videoSrc) && videoSrc && failedVideo !== videoSrc && <video key={videoSrc} ref={videoRef} src={videoSrc} muted loop playsInline preload="none"
      aria-hidden="true" onPlaying={() => setReadyVideo(videoSrc)} onError={event => {
        if (event.currentTarget.error && event.currentTarget.error.code !== MediaError.MEDIA_ERR_ABORTED) setFailedVideo(videoSrc)
      }} style={{ opacity: readyVideo === videoSrc ? 1 : 0 }} />}
  </span>
})

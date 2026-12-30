'use client'

import dynamic from 'next/dynamic'
import { useEffect, useId, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import type { GalleryItem } from '../gallery/galleryTypes'
import type { HomeGalleryProject } from './galleryProjects'
import { galleryLoopOffset } from './galleryLoop'
import { useGalleryTransition } from '../gallery-transition/context'
import ProjectThumbnail from '../ProjectThumbnail'

const GalleryDialog = dynamic(() => import('../gallery/GalleryDialog'))

function ProjectImage({ project }: { project: HomeGalleryProject }) {
  return (
    <span className="home-project-image">
      <ProjectThumbnail src={project.thumbnail} href={project.href} preview={project.preview} title={project.title} />
    </span>
  )
}

export default function HomeGalleryCarousel({ projects, introduction, action, portrait }: {
  projects: HomeGalleryProject[]
  introduction: ReactNode
  action: ReactNode
  portrait: ReactNode
}) {
  const trackRef = useRef<HTMLUListElement>(null)
  const moveRef = useRef<(direction: number) => void>(() => {})
  const progressRef = useRef(0)
  const trackId = useId()
  const { carouselReady } = useGalleryTransition()
  useEffect(() => { carouselReady(trackRef.current); return () => carouselReady(null) }, [carouselReady])
  const looping = projects.length > 1
  const [copiesBefore, setCopiesBefore] = useState(2)
  const [dialog, setDialog] = useState<{ item: GalleryItem; trigger: HTMLAnchorElement } | null>(null)
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    // Native lazy loading can wait until a slide crosses the overflow clip
    // in WebKit. Warm one screen on either side, only near this section.
    const slides = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const image = entry.target.querySelector('img')
        if (image) image.loading = 'eager'
        slides.unobserve(entry.target)
      }
    }, { root: track, rootMargin: '0px 100%' })
    const section = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      section.disconnect()
      for (const slide of track.children) slides.observe(slide)
    }, { rootMargin: '500px 0px' })
    section.observe(track)
    return () => { section.disconnect(); slides.disconnect() }
  }, [copiesBefore, projects])
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotion = () => setReduced(motion.matches)
    const updateVisibility = () => setVisible(!document.hidden)
    updateMotion(); updateVisibility()
    motion.addEventListener('change', updateMotion)
    document.addEventListener('visibilitychange', updateVisibility)
    return () => {
      motion.removeEventListener('change', updateMotion)
      document.removeEventListener('visibilitychange', updateVisibility)
    }
  }, [])
  const openProject = (event: MouseEvent<HTMLAnchorElement>, project: HomeGalleryProject) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setDialog({ trigger: event.currentTarget, item: {
      id: project.id, title: project.title, category: project.collection,
      poster: project.thumbnail, requiresPassword: project.requiresPassword,
      action: project.galleryAction ?? { kind: 'link', href: project.href, embedHref: project.embedHref, reel: project.reel },
    } })
  }
  useEffect(() => {
    const track = trackRef.current
    if (!track || !looping) return
    let step = 0
    let period = 0
    let settleTimer: ReturnType<typeof setTimeout>
    let touching = false
    let lastInput = 0
    let lastScroll = 0
    let target: number | null = null
    const idleDelay = 200
    const behavior = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' as const : 'smooth' as const
    const jump = (left: number) => track.scrollTo({ left, behavior: 'instant' })
    const schedule = () => {
      clearTimeout(settleTimer)
      if (!touching) settleTimer = setTimeout(settle, Math.max(0, idleDelay - (performance.now() - Math.max(lastInput, lastScroll))))
    }
    const settle = () => {
      if (touching || !step) return
      if (performance.now() - Math.max(lastInput, lastScroll) < idleDelay) { schedule(); return }
      target = null
      // Preserve the exact released position. Only rebase between identical
      // copies once input and momentum stop; never snap to a card boundary.
      const offset = galleryLoopOffset(track.scrollLeft, period, copiesBefore)
      progressRef.current = (offset - copiesBefore * period) / period
      if (Math.abs(offset - track.scrollLeft) <= 1) return
      // The first card can straddle the loop seam. Keep the middle copy
      // while it's in use so its preview and keyboard focus stay in place.
      const active = track.querySelector('li:not([aria-hidden]) a:is(:hover, :focus)')?.getBoundingClientRect()
      if (active && active.right > 0 && active.left < track.clientWidth) return
      jump(offset)
    }
    const interrupt = () => {
      lastInput = performance.now()
      if (target !== null) { target = null; jump(track.scrollLeft) }
      schedule()
    }
    const touchStart = () => { touching = true; interrupt() }
    const touchEnd = () => { touching = false; interrupt() }
    const onScroll = () => { lastScroll = performance.now(); schedule() }
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown', 'Tab'].includes(event.key)) interrupt()
    }
    const measure = () => {
      const card = track.firstElementChild
      if (!card) return
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0
      const nextStep = card.getBoundingClientRect().width + gap
      const nextPeriod = nextStep * projects.length
      if (!nextPeriod) return
      const needed = Math.max(2, Math.ceil(track.clientWidth / nextPeriod) + 1)
      if (period) progressRef.current = (galleryLoopOffset(track.scrollLeft, period, copiesBefore) - copiesBefore * period) / period
      if (needed !== copiesBefore) { setCopiesBefore(needed); return }
      if (step === nextStep) return
      target = null
      step = nextStep
      period = nextPeriod
      jump((copiesBefore + progressRef.current) * period)
      lastScroll = performance.now()
      schedule()
    }
    moveRef.current = direction => {
      if (!step) return
      lastInput = performance.now()
      // Keep repeated arrow presses relative to the pending destination.
      target = (target ?? track.scrollLeft) + direction * step
      target = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, target))
      track.scrollTo({ left: target, behavior: behavior() })
      schedule()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    track.addEventListener('scroll', onScroll, { passive: true })
    track.addEventListener('wheel', interrupt, { passive: true })
    track.addEventListener('touchstart', touchStart, { passive: true })
    track.addEventListener('touchend', touchEnd, { passive: true })
    track.addEventListener('touchcancel', touchEnd, { passive: true })
    track.addEventListener('keydown', onKeyDown)
    measure()
    return () => {
      observer.disconnect()
      clearTimeout(settleTimer)
      moveRef.current = () => {}
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('wheel', interrupt)
      track.removeEventListener('touchstart', touchStart)
      track.removeEventListener('touchend', touchEnd)
      track.removeEventListener('touchcancel', touchEnd)
      track.removeEventListener('keydown', onKeyDown)
    }
  }, [projects.length, looping, copiesBefore])
  const move = (direction: number) => moveRef.current(direction)
  return (
    <div className="home-gallery-carousel" role="region" aria-label="Gallery projects" aria-roledescription="carousel">
      <div id="home/gallery" className="home-section-inner home-gallery-heading home-section-anchor">
        <div className="home-gallery-copy">{introduction}</div>
        <div className="home-gallery-portrait" aria-hidden="true">{portrait}</div>
        <div className="home-gallery-action">{action}</div>
        <div className="home-gallery-controls">
          <div>
            <button type="button" aria-label="Previous projects" aria-controls={trackId}
              disabled={!looping} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next projects" aria-controls={trackId}
              disabled={!looping} onClick={() => move(1)}>→</button>
          </div>
        </div>
      </div>
      <ul className={`home-gallery-track${looping ? ' home-gallery-track--loop' : ''}`} ref={trackRef} id={trackId}>
        {Array.from({ length: looping ? copiesBefore * 2 + 1 : 1 }, (_, copy) => projects.map((project, index) => (
          <li key={`${copy}-${project.id}`} className="home-gallery-slide" data-project-id={project.id} data-project-title={project.title} data-instance={`${copy}-${project.id}`}
            aria-hidden={looping && copy !== copiesBefore ? true : undefined}>
            <a className="home-project" href={project.href} aria-haspopup="dialog" onClick={event => openProject(event, project)}
              tabIndex={looping && copy !== copiesBefore ? -1 : undefined}>
              <ProjectImage project={project} />
              <span className="home-project-body">
                <span className="home-project-meta">{String(index + 1).padStart(2, '0')} / {project.collection}</span>
                <span className="home-project-title">{project.title}</span>
                <span className="home-project-summary">{project.summary}</span>
                <span className="home-project-access">{project.requiresPassword ? 'Open project · Password required' : project.href.startsWith('https://') ? `Play at ${new URL(project.href).hostname} ↗` : 'Open project'}</span>
              </span>
            </a>
          </li>
        )))}
      </ul>
      {dialog && <GalleryDialog selection={{ item: dialog.item }} trigger={dialog.trigger}
        onClose={() => setDialog(null)} reduced={reduced} visible={visible} browseGallery />}
    </div>
  )
}

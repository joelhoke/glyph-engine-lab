'use client'

import dynamic from 'next/dynamic'
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import type { GalleryItem } from '../gallery/galleryTypes'
import type { HomeGalleryProject } from './galleryProjects'
import { galleryLoopOffset } from './galleryLoop'
import { useGalleryTransition } from '../gallery-transition/context'
import ProjectThumbnail from '../ProjectThumbnail'

const GalleryDialog = dynamic(() => import('../gallery/GalleryDialog'))

function ProjectImage({ project, ready, eager }: { project: HomeGalleryProject; ready: boolean; eager: boolean }) {
  // Native lazy loading can fetch several full-size posters from far below
  // the fold. Use the track's proximity check, retaining the no-JS gallery.
  const image = <ProjectThumbnail responsive eager={eager} src={project.thumbnail} href={project.href} preview={project.preview} title={project.title} />
  return (
    <span className="home-project-image">
      {ready ? image : <noscript>{image}</noscript>}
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
  const looping = projects.length > 1
  const [copiesBefore, setCopiesBefore] = useState(0)
  const [warmed, setWarmed] = useState(() => new Set<string>())
  const [dialog, setDialog] = useState<{ item: GalleryItem; trigger: HTMLAnchorElement } | null>(null)
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(true)
  // Keep one accessible pass in the export and on the initial landing.
  // Back navigation restores scrollLeft before the carousel is on screen.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track || !looping || copiesBefore) return
    if (location.hash === '#home/gallery' || history.state?.jhGalleryMorph?.role === 'home') {
      setCopiesBefore(2)
      return
    }
    const section = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setCopiesBefore(2)
    }, { rootMargin: '500px 0px' })
    section.observe(track)
    return () => section.disconnect()
  }, [looping, copiesBefore])
  useEffect(() => {
    const track = trackRef.current
    if (!track || !copiesBefore) return
    // Native lazy loading can wait until a slide crosses the overflow clip
    // in WebKit. Warm one screen on either side. Empty buffer slots reserve
    // the full scroll distance without mounting four more sets of players.
    const slides = new IntersectionObserver(entries => {
      const entering: string[] = []
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const slide = entry.target as HTMLElement
        const image = slide.querySelector('img')
        if (image) image.loading = 'eager'
        else if (slide.dataset.instance) entering.push(slide.dataset.instance)
        slides.unobserve(slide)
      }
      if (entering.length) setWarmed(previous => new Set([...previous, ...entering]))
    }, { root: track, rootMargin: '0px 100%' })
    for (const slide of track.children) slides.observe(slide)
    return () => slides.disconnect()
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
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track || !looping || !copiesBefore) return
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
  useLayoutEffect(() => {
    if (looping && !copiesBefore) return
    carouselReady(trackRef.current)
    return () => carouselReady(null)
  }, [carouselReady, looping, copiesBefore])
  const move = (direction: number) => moveRef.current(direction)
  const copies = looping ? copiesBefore : 0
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
        {Array.from({ length: copies * 2 + 1 }, (_, i) => i - copies).flatMap(copy => projects.map((project, index) => {
          // Relative keys keep the canonical links mounted as buffers appear.
          const instance = `${copy}-${project.id}`
          const buffer = copy !== 0
          if (buffer && !warmed.has(instance)) {
            return <li key={instance} className="home-gallery-slide" data-instance={instance} aria-hidden="true" />
          }
          return <li key={instance} className="home-gallery-slide" data-project-id={project.id} data-project-title={project.title} data-instance={instance}
            aria-hidden={buffer || undefined}>
            <a className="home-project" href={project.href} aria-haspopup="dialog" onClick={event => openProject(event, project)}
              tabIndex={buffer ? -1 : undefined}>
              <ProjectImage project={project} ready={!looping || copiesBefore > 0} eager={buffer} />
              <span className="home-project-body">
                <span className="home-project-meta">{String(index + 1).padStart(2, '0')} / {project.collection}</span>
                <span className="home-project-title">{project.title}</span>
                <span className="home-project-summary">{project.summary}</span>
                <span className="home-project-access">{project.requiresPassword ? 'Open project · Password required' : project.href.startsWith('https://') ? `Play at ${new URL(project.href).hostname} ↗` : 'Open project'}</span>
              </span>
            </a>
          </li>
        }))}
      </ul>
      {dialog && <GalleryDialog selection={{ item: dialog.item }} trigger={dialog.trigger}
        onClose={() => setDialog(null)} reduced={reduced} visible={visible} browseGallery />}
    </div>
  )
}

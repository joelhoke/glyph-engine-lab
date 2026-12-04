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
      <ProjectThumbnail src={project.thumbnail} href={project.href} title={project.title} />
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
  const trackId = useId()
  const { carouselReady } = useGalleryTransition()
  useEffect(() => { carouselReady(trackRef.current); return () => carouselReady(null) }, [carouselReady])
  const looping = projects.length > 1
  const [copiesBefore, setCopiesBefore] = useState(2)
  const [dialog, setDialog] = useState<{ item: GalleryItem; trigger: HTMLAnchorElement } | null>(null)
  const [reduced, setReduced] = useState(true)
  const [visible, setVisible] = useState(true)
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
    let period = 0
    let settleTimer: ReturnType<typeof setTimeout>
    let snapFrame = 0
    const jump = (offset: number) => {
      // Reposition between identical copies without animating or snapping
      // through the intervening projects.
      cancelAnimationFrame(snapFrame)
      track.style.scrollSnapType = 'none'
      track.scrollLeft = offset
      snapFrame = requestAnimationFrame(() => { track.style.scrollSnapType = '' })
    }
    const settle = () => {
      clearTimeout(settleTimer)
      const offset = galleryLoopOffset(track.scrollLeft, period, copiesBefore)
      if (Math.abs(offset - track.scrollLeft) > 1) jump(offset)
    }
    const measure = () => {
      const card = track.firstElementChild
      if (!card) return
      const css = getComputedStyle(track)
      const gap = parseFloat(css.columnGap) || 0
      const nextPeriod = (card.getBoundingClientRect().width + gap) * projects.length
      if (!nextPeriod) return
      // Keep enough copies on both sides even on unusually wide screens.
      const needed = Math.max(2, Math.ceil(track.clientWidth / nextPeriod) + 1)
      if (needed !== copiesBefore) { setCopiesBefore(needed); return }
      const progress = period ? galleryLoopOffset(track.scrollLeft, period, copiesBefore) / period - copiesBefore : 0
      period = nextPeriod
      jump((copiesBefore + progress) * period)
    }
    const onScroll = () => {
      clearTimeout(settleTimer)
      // Allow touch momentum and smooth arrow scrolling to finish first.
      // Recenter early only when a large gesture approaches a physical edge.
      if (track.scrollLeft < period / 2 || track.scrollLeft + track.clientWidth > track.scrollWidth - period / 2) settle()
      else settleTimer = setTimeout(settle, 160)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    track.addEventListener('scroll', onScroll, { passive: true })
    track.addEventListener('scrollend', settle)
    measure()
    return () => {
      observer.disconnect()
      clearTimeout(settleTimer)
      cancelAnimationFrame(snapFrame)
      track.style.scrollSnapType = ''
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('scrollend', settle)
    }
  }, [projects.length, looping, copiesBefore])
  const move = (direction: number) => {
    const track = trackRef.current
    const card = track?.firstElementChild
    if (!track || !card) return
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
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

'use client'

import { useCallback, useEffect, useRef, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import type { GalleryController } from '@joelhoke/spherical-gallery'
import { captureCarousel, centerProject, ease, frameStyle, pairTiles, tileCenters, type HomePosition, type MorphTile } from './geometry'
import './transition.css'

import { GalleryTransitionContext as Context } from './context'

type Visit = HomePosition & { id: string; homeKey: string; centers: ReturnType<typeof tileCenters>; width: number; height: number }
type Job = { direction: 'enter' | 'leave'; visit: Visit; cancelled: boolean; reduced: boolean }
const nextFrame = () => new Promise<void>(resolve => {
  const timer = setTimeout(() => { cancelAnimationFrame(frame); resolve() }, 60)
  const frame = requestAnimationFrame(() => { clearTimeout(timer); resolve() })
})
const marker = () => history.state?.jhGalleryMorph as { id: string; role: 'home' | 'gallery' } | undefined
const stamp = (id: string, role: 'home' | 'gallery') => history.replaceState({ ...history.state, jhGalleryMorph: { id, role } }, '')
const isHome = () => location.pathname === '/'

/** Owns only the home-carousel ↔ gallery journey; all other navigation stays native. */
export default function GalleryTransition({ children }: { children: ReactNode }) {
  const router = useRouter()
  const layer = useRef<HTMLDivElement>(null), content = useRef<HTMLDivElement>(null)
  const gallery = useRef<GalleryController | null>(null), carousel = useRef<HTMLElement | null>(null)
  const visits = useRef(new Map<string, Visit>()), activeVisit = useRef<Visit | null>(null)
  const job = useRef<Job | null>(null), restorePending = useRef<Visit | null>(null)
  const galleryReady = useCallback((controller: GalleryController | null) => { gallery.current = controller }, [])
  const carouselReady = useCallback((track: HTMLElement | null) => { carousel.current = track }, [])

  useEffect(() => {
    let live = true
    let releaseSnapHold = () => {}
    let observer: IntersectionObserver | null = null
    const observe = () => {
      const track = carousel.current
      if (!track) return
      observer?.disconnect()
      observer = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) {
          router.prefetch('/gallery')
          // Warm the client renderer as well as the route payload.
          void import('../gallery/SphericalGallery').catch(() => {})
          observer?.disconnect()
        }
      }, { rootMargin: '500px' })
      observer.observe(track)
    }
    let observedTrack: HTMLElement | null = null
    const mutation = new MutationObserver(() => {
      if (carousel.current !== observedTrack) { observedTrack = carousel.current; observe() }
    })
    mutation.observe(content.current!, { childList: true, subtree: true })
    observe()
    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)')
    const reduced = () => motionPreference.matches
    const waitFor = async <T,>(get: () => T | null): Promise<T | null> => {
      const start = performance.now()
      do { const value = get(); if (value) return value; await nextFrame() }
      while (live && performance.now() - start < 350)
      return null
    }
    const restore = (visit: Visit) => {
      if (!isHome() || !carousel.current) return false
      const track = carousel.current
      track.style.scrollSnapType = 'none'
      track.scrollLeft = visit.offset
      window.scrollTo({ top: visit.scrollY, behavior: 'instant' })
      // Cooperate with PortfolioExperience's existing history/font restoration.
      history.replaceState({ ...history.state, jhHome: { key: visit.homeKey, scrollY: visit.scrollY } }, '')
      return true
    }
    const clearHeaderHold = () => {
      const html = document.documentElement
      html.removeAttribute('data-gallery-morph-header')
      html.style.removeProperty('--gallery-morph-header-left')
      html.style.removeProperty('--gallery-morph-header-right')
    }
    const release = () => {
      clearHeaderHold()
      document.documentElement.removeAttribute('data-gallery-morph')
      document.documentElement.removeAttribute('data-gallery-morph-phase')
      content.current?.removeAttribute('inert')
      layer.current?.replaceChildren()
      if (layer.current) layer.current.hidden = true
      document.querySelectorAll<HTMLElement>('[data-morph-hidden]').forEach(e => e.removeAttribute('data-morph-hidden'))
      gallery.current?.finishTransition()
      if (carousel.current && isHome() && job.current?.direction === 'leave') {
        // Re-enabling CSS snap immediately would erase a saved fractional
        // offset. Resume snap on the next carousel gesture/arrow activation.
        releaseSnapHold()
        const track = carousel.current, region = track.closest('.home-gallery-carousel')!
        restore(job.current.visit)
        const resume = (event?: Event) => {
          const target = event?.target as Element | undefined
          if (target && !track.contains(target) && !target.closest('.home-gallery-controls')) return
          track.style.scrollSnapType = ''
          region.removeEventListener('pointerdown', resume, true)
          region.removeEventListener('wheel', resume, true)
          region.removeEventListener('keydown', resume, true)
          releaseSnapHold = () => {}
        }
        region.addEventListener('pointerdown', resume, true)
        region.addEventListener('wheel', resume, { capture: true, passive: true })
        region.addEventListener('keydown', resume, true)
        releaseSnapHold = resume
      } else releaseSnapHold()
    }
    const paintTile = (tile: MorphTile) => {
      const node = document.createElement('div')
      node.className = 'gallery-morph-tile'
      node.dataset.project = tile.id ?? ''
      if (tile.poster) {
        const img = document.createElement('img'); img.src = tile.poster; img.alt = ''; node.append(img)
      } else {
        const fallback = document.createElement('span'); fallback.className = 'gallery-morph-placeholder'
        fallback.textContent = tile.title; node.append(fallback)
      }
      Object.assign(node.style, frameStyle(tile, tile, 0))
      layer.current!.append(node)
      return node
    }
    const focusDestination = (direction: Job['direction']) => {
      const target = document.querySelector<HTMLElement>(direction === 'enter' ? '.sg-heading h1' : '.home-gallery-action a')
      if (target) { if (direction === 'enter') target.tabIndex = -1; target.focus({ preventScroll: true }) }
    }
    async function run(direction: Job['direction'], visit: Visit, traverse = false) {
      if (job.current) return
      const current: Job = { direction, visit, cancelled: false, reduced: reduced() }
      job.current = current
      let source: MorphTile[] = [], destination: MorphTile[] = [], controller: GalleryController | null = null
      const animations: Animation[] = []
      const nodes: HTMLDivElement[] = []
      const lead = !traverse && !current.reduced ? 120 : 0
      const duration = 650 - lead
      let navigated = traverse
      const origin = gallery.current
      const outgoingHeader = document.querySelector<HTMLElement>('.site-header')
      const headerStyle = outgoingHeader && getComputedStyle(outgoingHeader)
      const headerStart = headerStyle && { paddingLeft: headerStyle.paddingLeft, paddingRight: headerStyle.paddingRight }
      if (headerStart && !current.reduced) {
        const html = document.documentElement
        html.style.setProperty('--gallery-morph-header-left', headerStart.paddingLeft)
        html.style.setProperty('--gallery-morph-header-right', headerStart.paddingRight)
        html.dataset.galleryMorphHeader = ''
      }
      try {
        // Back events fire while the outgoing page is still present. Freeze it
        // before the router can dispose the controller.
        const outgoing = direction === 'leave' && origin ? origin.prepareTransition({ preferredCenters: visit.centers.map(p => ({ id: p.id, x: p.x * innerWidth / visit.width, y: p.y * innerHeight / visit.height })) }) : null
        if (direction === 'enter' && carousel.current) source = captureCarousel(carousel.current)
        if (outgoing) source = (await outgoing).tiles.filter(t => t.id)
        if (!live) return
        if (!current.reduced) {
          layer.current!.hidden = false
          source.forEach(t => { nodes.push(paintTile(t)); t.element.dataset.morphHidden = '' })
          document.documentElement.dataset.galleryMorph = direction
          content.current!.inert = true
        }
        if (direction === 'leave') restorePending.current = visit
        if (!traverse) {
          if (lead) await new Promise(resolve => setTimeout(resolve, lead))
          if (!live) return
          navigated = true
          // Home's existing history state and Next's router fields are preserved.
          if (direction === 'enter') router.push('/gallery', { scroll: false })
          else router.back()
        }
        if (direction === 'enter') {
          controller = await waitFor(() => location.pathname === '/gallery' ? gallery.current : null)
          if (controller) {
            stamp(visit.id, 'gallery'); activeVisit.current = visit
            const snapshot = await controller.prepareTransition({ anchorId: centerProject(source), preferredCenters: tileCenters(source) })
            destination = snapshot.tiles
            if (snapshot.view !== 'sphere') current.cancelled = true
          } else current.cancelled = true
        } else {
          const track = await waitFor(() => isHome() ? carousel.current : null)
          if (track) {
            restore(visit)
            await nextFrame(); restore(visit)
            destination = captureCarousel(track)
            restorePending.current = null
          } else current.cancelled = true
        }
        if (!live || job.current !== current) return
        // Remove the temporary inherited gutters and measure the destination's
        // own CSS, then animate from the outgoing margins before the next paint.
        clearHeaderHold()
        const header = document.querySelector<HTMLElement>('.site-header')
        if (header && headerStart && !current.reduced) {
          const style = getComputedStyle(header)
          const fallback = current.cancelled || !source.length || !destination.length
          animations.push(header.animate([headerStart, { paddingLeft: style.paddingLeft, paddingRight: style.paddingRight }],
            { duration: fallback ? 150 : 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }))
        }
        if (current.reduced || current.cancelled || !source.length || !destination.length) {
          // Keep the interaction lock through the short fallback fade. Releasing
          // it here would display active links while the job still rejects clicks.
          document.documentElement.removeAttribute('data-gallery-morph')
          document.documentElement.removeAttribute('data-gallery-morph-phase')
          layer.current?.replaceChildren()
          if (layer.current) layer.current.hidden = true
          document.querySelectorAll<HTMLElement>('[data-morph-hidden]').forEach(e => e.removeAttribute('data-morph-hidden'))
          if (!current.reduced && !document.hidden) {
            const target = document.querySelector(direction === 'enter' ? '.sg-gallery' : '.home-gallery-carousel')
            const animation = target?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 })
            if (animation) { animations.push(animation); await animation.finished.catch(() => {}) }
          }
          focusDestination(direction)
          return
        }
        document.documentElement.dataset.galleryMorphPhase = 'animate'
        const pairs = pairTiles(source, destination)
        // The destination remains live behind the overlay, with only matched
        // images concealed. Extra rows fade in using their actual content.
        pairs.forEach(({ target }) => { if (target) target.element.dataset.morphHidden = '' })
        // Keep the same painted image nodes across the route commit. Replacing
        // them here can discard decoded surfaces and flash empty tiles while
        // the homepage mounts, even when the posters are already cached.
        const unmatched = destination.filter(t => !pairs.some(p => p.target === t))
        unmatched.forEach((tile, i) => {
          const a = tile.element.animate([{ opacity: 0 }, { opacity: 1 }],
            { duration: 350, delay: Math.max(0, 160 - lead) + Math.min(60, i * 10), fill: 'both', easing: 'ease-in-out' })
          animations.push(a)
        })
        // The looping track has five copies of the entire catalog. Animate
        // only the captions of the slides we actually measured on screen.
        const chrome = [...document.querySelectorAll(direction === 'enter' ? '.sg-dock' : '.home-gallery-heading > :not(.home-gallery-portrait)')]
        if (direction === 'leave') {
          for (const tile of destination) {
            const body = tile.element.parentElement?.querySelector('.home-project-body')
            if (body) chrome.push(body)
            // The sphere's smaller poster may be ready before the carousel's
            // full-size version. Keep that sharp image under the incoming one.
            const poster = source.find(t => t.id === tile.id)?.poster
            const image = tile.element.querySelector('img')
            if (poster && image && !image.naturalWidth) {
              tile.element.style.setProperty('--project-preview', `url(${JSON.stringify(poster)})`)
              image.addEventListener('load', () => tile.element.style.removeProperty('--project-preview'), { once: true })
            }
          }
        }
        chrome.forEach(node => animations.push(node.animate([{ opacity: 0 }, { opacity: 1 }],
          { duration: 180, delay: 470 - lead, fill: 'both', easing: 'ease-in-out' })))
        if (direction === 'leave') {
          const portrait = document.querySelector<HTMLElement>('.home-gallery-portrait')
          if (portrait) animations.push(portrait.animate([
            // Become visible before dropping, then give the landing a tiny rebound.
            { offset: 0, opacity: 0, transform: 'translateY(-56px)', easing: 'ease-out' },
            { offset: 120 / 450, opacity: 1, transform: 'translateY(-56px)', easing: 'ease-in' },
            { offset: 340 / 450, opacity: 1, transform: 'translateY(0)', easing: 'ease-out' },
            { offset: 395 / 450, opacity: 1, transform: 'translateY(-4px)', easing: 'ease-in' },
            { offset: 1, opacity: 1, transform: 'translateY(0)' },
          ], { duration: 450, delay: 200 - lead, fill: 'both' }))
        }
        const start = performance.now()
        while (live && !current.cancelled) {
          const elapsed = performance.now() - start, progress = ease(Math.min(1, elapsed / (540 - lead)))
          pairs.forEach(({ source: tile, target }, index) => {
            const node = nodes[index]
            if (target) {
              Object.assign(node.style, frameStyle(tile, target, progress))
              // Reveal the real destination poster/caption only at the final handoff.
              const handoff = Math.min(1, Math.max(0, (elapsed - (540 - lead)) / 110))
              node.style.opacity = String(1 - handoff)
              target.element.style.opacity = String(handoff)
              if (handoff > 0) target.element.removeAttribute('data-morph-hidden')
            } else node.style.opacity = String(1 - Math.min(1, elapsed / 180))
          })
          if (elapsed >= duration) break
          await nextFrame()
        }
        pairs.forEach(({ target }) => { if (target) target.element.style.opacity = '' })
      } catch {
        // Navigation must remain usable even if a renderer cannot be measured.
        current.cancelled = true
        if (!navigated && live) {
          if (direction === 'enter') router.push('/gallery', { scroll: false })
          else router.back()
        }
      } finally {
        animations.forEach(a => a.cancel())
        origin?.finishTransition(); controller?.finishTransition()
        if (job.current === current) {
          // A traversal can supersede entry while its destination is loading.
          // Complete restoration for the actual history entry before unlocking.
          if (restorePending.current && isHome() && marker()?.id === current.visit.id && carousel.current) {
            current.direction = 'leave'
            restore(restorePending.current)
            restorePending.current = null
          }
          release(); job.current = null
          if (location.pathname === '/gallery') focusDestination('enter')
          else if (isHome() && marker()?.id === current.visit.id) focusDestination('leave')
        }
      }
    }
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element)?.closest<HTMLAnchorElement>('a')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      if (job.current) { event.preventDefault(); event.stopPropagation(); return }
      if (isHome() && anchor.matches('.home-gallery-action a') && new URL(anchor.href).pathname === '/gallery' && carousel.current) {
        event.preventDefault(); event.stopPropagation()
        const id = crypto.randomUUID(), visit: Visit = { id, href: location.pathname + location.search + location.hash,
          homeKey: history.state?.jhHome?.key ?? id, scrollY, offset: carousel.current.scrollLeft,
          centers: tileCenters(captureCarousel(carousel.current)), width: innerWidth, height: innerHeight }
        visits.current.set(id, visit); activeVisit.current = visit
        stamp(id, 'home')
        history.replaceState({ ...history.state, jhHome: { key: visit.homeKey, scrollY: visit.scrollY } }, '')
        void run('enter', visit)
      } else if (location.pathname === '/gallery' && anchor.matches('.site-header-home') && marker()?.role === 'gallery') {
        const visit = visits.current.get(marker()!.id)
        if (!visit) return
        event.preventDefault(); event.stopPropagation(); void run('leave', visit)
      }
    }
    const pop = () => {
      if (job.current) {
        const expected = job.current.direction === 'leave' && isHome() && marker()?.id === job.current.visit.id
        if (!expected) {
          job.current.cancelled = true
          if (isHome() && marker()?.id === job.current.visit.id)
            restorePending.current = job.current.visit
        }
        return
      }
      const entry = marker(), visit = entry && visits.current.get(entry.id)
      if (!visit) return
      if (isHome() && entry?.role === 'home') void run('leave', visit, true)
      else if (location.pathname === '/gallery' && entry?.role === 'gallery') void run('enter', visit, true)
    }
    const interrupt = () => { if (job.current) job.current.cancelled = true }
    const visibility = () => { if (document.hidden) { interrupt(); release() } }
    const preventScroll = (event: Event) => { if (job.current) event.preventDefault() }
    const restoreLate = new MutationObserver(() => {
      const visit = restorePending.current
      if (visit && !job.current && restore(visit)) { restorePending.current = null; focusDestination('leave') }
      // A timed-out route can still finish later; retain the return association.
      if (!job.current && location.pathname === '/gallery' && activeVisit.current && marker()?.role !== 'gallery')
        stamp(activeVisit.current.id, 'gallery')
    })
    restoreLate.observe(content.current!, { childList: true, subtree: true })
    document.addEventListener('click', click, true)
    window.addEventListener('popstate', pop)
    window.addEventListener('resize', interrupt)
    motionPreference.addEventListener('change', interrupt)
    window.addEventListener('wheel', preventScroll, { passive: false })
    window.addEventListener('touchmove', preventScroll, { passive: false })
    document.addEventListener('visibilitychange', visibility)
    return () => {
      live = false; interrupt(); release(); releaseSnapHold(); observer?.disconnect(); mutation.disconnect(); restoreLate.disconnect()
      document.removeEventListener('click', click, true); window.removeEventListener('popstate', pop)
      motionPreference.removeEventListener('change', interrupt)
      window.removeEventListener('resize', interrupt); window.removeEventListener('wheel', preventScroll)
      window.removeEventListener('touchmove', preventScroll); document.removeEventListener('visibilitychange', visibility)
    }
  }, [router])

  return <Context.Provider value={{ galleryReady, carouselReady }}>
    <div ref={content} className="gallery-morph-content">{children}</div>
    <div ref={layer} className="gallery-morph-layer" aria-hidden="true" hidden />
  </Context.Provider>
}

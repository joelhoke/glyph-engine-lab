'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useGalleryTransition } from '../gallery-transition/context'
import { SphericalGallery } from '@joelhoke/spherical-gallery/react'
import { createMeshBackground, PALETTES } from '@joelhoke/mesh-backgrounds'
import type { GalleryController, GalleryItem as PackageItem, PlaceholderContext, Selection } from '@joelhoke/spherical-gallery'
import { JH_MARK_PATHS, JH_MARK_VIEWBOX } from '../JHMarkPaths'
import { fetchListedCreations } from '../../engine/creationClient'
import { getProjectPreview } from '../../content/projectPreviews'
import { APPROVED_PLAYGROUND_DEFAULTS } from '../../engine/playgroundConfig'
import type { GalleryItem } from './galleryTypes'
import type { GallerySelection } from './GalleryDialog'
import '@joelhoke/spherical-gallery/styles.css'
import '@joelhoke/mesh-backgrounds/styles.css'
import adapter from './packageAdapter.module.css'

const GalleryDialog = dynamic(() => import('./GalleryDialog'))

const label = (artwork: { palette: number }) => ({
  title: PALETTES[artwork.palette % PALETTES.length].name,
  category: 'Generative study',
})
function placeholder(context: PlaceholderContext) {
  const host = document.createElement('span')
  host.className = adapter.artwork
  const palette = PALETTES[context.artwork.palette % PALETTES.length]
  // Branding and the portfolio font remain entirely in this adapter.
  const overlay = document.createElement('span')
  overlay.className = adapter.mark
  overlay.style.color = palette.colors[context.artwork.seed % palette.colors.length]
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', JH_MARK_VIEWBOX)
  svg.setAttribute('aria-hidden', 'true')
  for (const d of JH_MARK_PATHS) {
    const path = document.createElementNS(svg.namespaceURI, 'path')
    path.setAttribute('d', d)
    path.setAttribute('fill', 'currentColor')
    svg.append(path)
  }
  overlay.append(svg)
  const mesh = createMeshBackground(host, {
    seed: context.artwork.seed,
    palette,
    active: context.active,
    renderer: 'ascii',
    font: APPROVED_PLAYGROUND_DEFAULTS.glyphFont,
    interactive: context.preview,
    pointer: context.pointer,
    overlay,
  })
  mesh.element.classList.add(adapter.artwork)
  mesh.element.style.position = 'absolute'
  mesh.element.style.inset = '0'
  return {
    element: mesh.element,
    update: (state: { active: boolean }) => mesh.setActive(state.active),
    destroy: () => mesh.destroy(),
  }
}
function adapt(item: GalleryItem, origin: string): PackageItem {
  const themed = getProjectPreview(item.action.kind === 'link' ? item.action.href : undefined, item.poster)
  const common = {
    id: item.id,
    title: item.title,
    category: item.category,
    accessLabel: item.requiresPassword ? 'Password required' : undefined,
    alt: item.action.kind === 'media' ? item.action.media.alt : `Preview of ${item.title}`,
    poster: themed ? { light: themed.poster, dark: themed.darkPoster } : item.poster,
    preview: themed ? { light: themed.video ?? item.preview ?? '', dark: themed.darkVideo } : item.preview,
  }
  if (item.action.kind === 'link') {
    const href = item.action.href
    return {
      ...common,
      destination: {
        kind: 'preview',
        href,
        embed: origin
          ? {
              origin,
              src: `${href}${href.includes('?') ? '&' : '?'}gallery-embed=1`,
              sandbox:
                'allow-scripts allow-same-origin allow-forms allow-popups allow-downloads allow-pointer-lock',
              allow: 'fullscreen',
            }
          : undefined,
      },
    }
  }
  const media = item.action.media
  return {
    ...common,
    destination: {
      kind: 'preview',
      href: media.src,
      media: media.kind,
      alt: media.alt,
      poster: media.kind === 'video' ? media.poster : undefined,
      captions: media.kind === 'video' ? media.captionsSrc : undefined,
      caption: media.caption,
      captionLink: media.captionAction,
    },
  }
}
export default function PortfolioGallery({ items: initialItems }: { items: GalleryItem[] }) {
  const { galleryReady } = useGalleryTransition()
  const controller = useRef<GalleryController | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const [catalogReady, setCatalogReady] = useState(false)
  const [selection, setSelection] = useState<GallerySelection | null>(null)
  const [reduced, setReduced] = useState(true), [visible, setVisible] = useState(true)
  const ready = useCallback((value: GalleryController | null) => {
    controller.current = value
    // Mount readiness alone is too early: the initial community response can
    // change the pattern's spacing after the transition has measured it.
    if (!value) galleryReady(null)
  }, [galleryReady])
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
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('project')
    const item = initialItems.find(item => item.id === id)
    if (item) setSelection({ item })
  }, [initialItems])
  // Unlock the surface before GalleryDialog's effect cleanup restores focus.
  useLayoutEffect(() => {
    const gallery = controller.current
    if (!selection || !gallery) return
    // The portfolio keeps its existing player/reel dialog; pause the reusable
    // surface underneath it, including previews and arriving catalog entries.
    void gallery.prepareTransition()
    return () => gallery.finishTransition()
  }, [selection])
  const [items, setItems] = useState(initialItems),
    [origin, setOrigin] = useState('')
  useEffect(() => setOrigin(location.origin), [])
  useEffect(() => {
    let live = true
    fetchListedCreations().then((creations) => {
      if (!live) return
      const entries: GalleryItem[] = creations.map((c) => {
        const date = new Date(c.capturedAt * 1000).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          timeZone: 'UTC',
        })
        const common = {
          id: `creation-${c.id}`,
          width: 1280,
          height: 720,
          alt: `Playground creation from ${date}`,
          caption: `Saved from the vibe playground · ${date}`,
          captionAction: { href: `/?memento=${encodeURIComponent(c.id)}#vibe`, label: 'Open in playground' },
        }
        return {
          id: common.id,
          title: `Playground / ${date}`,
          category: 'Community creation',
          poster: c.thumbUrl ?? '',
          preview: c.kind === 'clip' ? (c.mediaUrl ?? undefined) : undefined,
          action: {
            kind: 'media',
            media:
              c.kind === 'clip' && c.mediaUrl
                ? {
                    ...common,
                    kind: 'video',
                    src: c.mediaUrl,
                    poster: c.thumbUrl ?? '',
                    transcript: 'Ambient playground capture. No dialogue.',
                  }
                : { ...common, kind: 'image', src: c.thumbUrl ?? '' },
          },
        }
      })
      setItems([...initialItems, ...entries])
      setCatalogReady(true)
    })
    return () => {
      live = false
    }
  }, [initialItems])

  const select = useCallback((value: Selection) => {
    if ('artwork' in value) setSelection({ artwork: value.artwork })
    else {
      const item = items.find(item => item.id === value.item.id)
      if (item) setSelection({ item })
    }
  }, [items])
  const catalog = useMemo(() => items.map((item) => adapt(item, origin)), [items, origin])
  useEffect(() => {
    if (!catalogReady) return
    // The child adapter applies catalog updates in its effect before this parent
    // effect exposes the controller. The coordinator's 350 ms budget still bounds
    // slow requests, which continue via its ordinary navigation fallback.
    galleryReady(controller.current)
    return () => galleryReady(null)
  }, [catalogReady, catalog, galleryReady])
  return (
    <main id="main-content" className={adapter.root} onClickCapture={event => {
      // Capture the tile before its native onSelect runs. WebKit can leave
      // document.activeElement on the body after a pointer click.
      const tile = (event.target as Element).closest<HTMLElement>('.sg-tile')
      if (tile) trigger.current = tile
    }} onClick={event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      // onSelect opens the portfolio dialog; keep ordinary modified links native.
      if (trigger.current?.contains(event.target as Node)) event.preventDefault()
    }}>
      <SphericalGallery
        onReady={ready}
        previews={false}
        onSelect={select}
        items={catalog}
        title="Gallery"
        sizing="viewport"
        theme="system"
        storageKey="jh-gallery-view-v1"
        renderPlaceholder={placeholder}
        placeholderLabel={label}
      />
      {selection && <GalleryDialog selection={selection} trigger={trigger.current}
        onClose={() => setSelection(null)} reduced={reduced} visible={visible} />}
    </main>
  )
}

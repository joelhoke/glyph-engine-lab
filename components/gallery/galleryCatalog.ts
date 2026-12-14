// Build-time only. Never import this module into a client component.
import { listedStacks } from '../../functions/lib/prototypesManifest'
import { GALLERY_PLAYGROUNDS } from '../../content/galleryPlaygrounds'
import { GALLERY_HIGHLIGHTS } from '../../content/galleryHighlights'
import { HOME_HIGHLIGHTS } from '../../content/homeHighlights'
import { getProjectPreview } from '../../content/projectPreviews'
import type { GalleryItem } from './galleryTypes'
import type { HomeGalleryProject } from '../home/galleryProjects'

type CatalogItem = GalleryItem & HomeGalleryProject

const clips: Record<string, string> = {
  'three-gradient': 'three-gradient', 'joelops/demo': 'global-operations-demo',
  'type-lab/orbit-toy': 'orbit-toy', 'type-lab/glass-playground': 'glass-playground',
  'type-lab/logo-studio': 'logo-studio', 'golden-age-collectables/mild': 'golden-age-mild',
  'golden-age-collectables/medium': 'golden-age-medium',
  'november-2026': 'november-2026', 'october-2026': 'october-2026',
  'droplet': 'droplet', 'cars': 'cars',
}
const preview = (id: string) => clips[id] ? `/assets/gallery/previews/${clips[id]}.mp4?v=2` : undefined
const posterRevisions: Record<string, string> = { 'october-2026': '40ea7643b57e' }
const poster = (id: string, fallback: string) => clips[id] ? `/assets/gallery/previews/${clips[id]}.webp?v=${posterRevisions[id] ?? '2'}` : fallback

export function galleryProjectItem(project: HomeGalleryProject): CatalogItem {
  const media = getProjectPreview(project.href, project.thumbnail)
  return {
    ...project, category: project.category ?? 'Interactive playground',
    poster: media?.poster ?? project.thumbnail, preview: media?.video,
    action: { kind: 'link', href: project.href, embedHref: project.embedHref, reel: project.reel },
  }
}

export function buildGalleryCatalog(): CatalogItem[] {
  const playgrounds = [...GALLERY_PLAYGROUNDS, ...GALLERY_HIGHLIGHTS].map(galleryProjectItem)
  const prototypes: CatalogItem[] = listedStacks().flatMap(stack => stack.prototypes.map(p => {
    const id = `${stack.slug}/${p.slug}`
    return { id, title: stack.slug === 'golden-age-collectables' ? `${stack.title} — ${p.title}` : p.title,
      publishedAt: p.publishedAt, collection: stack.title, summary: p.summary, href: `/p/${id}`,
      thumbnail: p.publicThumbnail ?? `/p/${id}/${p.thumb}`,
      category: 'Interactive demo', poster: poster(id, p.publicThumbnail ?? `/p/${id}/${p.thumb}`),
      preview: preview(id), requiresPassword: stack.access.mode !== 'public', action: { kind: 'link' as const, href: `/p/${id}` } }
  }))
  const recaps: CatalogItem[] = HOME_HIGHLIGHTS.map(h => ({ id: h.id, title: h.title, category: 'Monthly recap',
    publishedAt: h.publishedAt, collection: 'Monthly recap', summary: h.caption,
    href: `/gallery?project=${encodeURIComponent(h.id)}`, thumbnail: poster(h.id, h.sources.landscape.poster), requiresPassword: false,
    poster: poster(h.id, h.sources.landscape.poster), preview: preview(h.id),
    action: { kind: 'media', media: h.media === 'video' ? {
      kind: 'video', id: h.id, src: h.sources.landscape.src, poster: h.sources.landscape.poster,
      width: h.sources.landscape.width, height: h.sources.landscape.height, alt: h.alt,
      transcript: 'Visual portfolio recap. No spoken dialogue.', caption: h.caption,
    } : { kind: 'image', id: h.id, src: h.sources.landscape.src, width: h.sources.landscape.width,
      height: h.sources.landscape.height, alt: h.alt, caption: h.caption } },
  }))
  const items = [...playgrounds, ...prototypes, ...recaps]
  for (const item of items) {
    // Fail the build instead of silently burying an undated future addition.
    const date = new Date(item.publishedAt)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.publishedAt) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== item.publishedAt) {
      throw new Error(`Gallery project ${item.id} needs a valid publishedAt date (YYYY-MM-DD)`)
    }
  }
  // Stable sort preserves editorial source order for projects published together.
  return items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

/** Explicit public projection; never send the prototype manifest to the client. */
export function buildHomeGalleryProjects(): HomeGalleryProject[] {
  return buildGalleryCatalog().map(({ id, publishedAt, title, collection, summary, href, embedHref, reel, thumbnail, preview, requiresPassword, action }) =>
    ({ id, publishedAt, title, collection, summary, href, embedHref, reel, thumbnail, preview, requiresPassword, galleryAction: action }))
}

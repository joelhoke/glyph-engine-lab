import type { GalleryItem, TikTokReel } from '../gallery/galleryTypes'

/** Public, listed project metadata only. The manifest stays on the server. */
export type HomeGalleryProject = {
  id: string
  /** First gallery publication date (YYYY-MM-DD), used for newest-first ordering. */
  publishedAt: string
  title: string
  collection: string
  /** Optional caption override for the gallery grid and sphere. */
  category?: string
  summary: string
  href: string
  /** Standalone player to load directly inside the gallery window, when available. */
  embedHref?: string
  reel?: TikTokReel
  /** Shared gallery behavior, including media-only entries such as monthly recaps. */
  galleryAction?: GalleryItem['action']
  thumbnail: string
  /** Short public hover clip, including entries without a project route. */
  preview?: string
  requiresPassword: boolean
}

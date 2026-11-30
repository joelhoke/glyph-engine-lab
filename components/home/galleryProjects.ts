import type { TikTokReel } from '../gallery/galleryTypes'

/** Public, listed project metadata only. The manifest stays on the server. */
export type HomeGalleryProject = {
  id: string
  title: string
  collection: string
  summary: string
  href: string
  /** Standalone player to load directly inside the gallery window, when available. */
  embedHref?: string
  reel?: TikTokReel
  thumbnail: string
  requiresPassword: boolean
}

import path from 'node:path'
import sharp from 'sharp'
import { getProjectPreview } from '../../content/projectPreviews'
import type { HomeGalleryProject } from '../home/galleryProjects'

// Static export only. One tiny copy per public poster is shared by every
// repeated tile and its transition overlay, even before hydration.
async function preview(src: string) {
  const file = src.split('?')[0]
  if (!/^\/assets\/gallery\/(?:previews\/)?[\w-]+\.webp$/.test(file)) return ''
  const bytes = await sharp(path.join(process.cwd(), 'public', file))
    .resize(48).webp({ quality: 45 }).toBuffer()
  return `url(data:image/webp;base64,${bytes.toString('base64')})`
}

export default async function GalleryPosterStyles({ projects }: {
  projects: (Pick<HomeGalleryProject, 'id' | 'href' | 'thumbnail'> & { action?: HomeGalleryProject['galleryAction'] })[]
}) {
  const rules = await Promise.all(projects.map(async ({ id, href, thumbnail, action }) => {
    if (!/^[\w/-]+$/.test(id)) return ''
    const media = getProjectPreview(href, thumbnail)
    const light = await preview(media?.poster ?? thumbnail)
    if (!light) return ''
    const dark = media?.darkPoster && await preview(media.darkPoster)
    // The sphere creates the native link a frame before React mounts its
    // contents. Give that link the same image through the entire handoff.
    const link = action?.kind === 'media' ? action.media.src : href
    const tile = action && /^\/[\w./-]+$/.test(link) ? `,.sg-tile[href="${link}"]` : ''
    const selector = `[data-project-id="${id}"],.gallery-morph-tile[data-project="${id}"]${tile}`
    const rule = (image: string) => `${selector}{--project-preview:${image}}`
    return rule(light) + (dark ? `@media(prefers-color-scheme:dark){${rule(dark)}}` : '')
  }))
  return <style>{rules.join('')}</style>
}

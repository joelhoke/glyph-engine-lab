import { quadTransform, type Point } from '@joelhoke/spherical-gallery'

export type MorphTile = {
  id?: string; key: string; title: string; poster?: string
  width: number; height: number; corners: Point[]; radius: number
  element: HTMLElement; clip?: number[]
}
export type HomePosition = { scrollY: number; offset: number; href: string }
export const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const tileCenter = (tile: MorphTile) => ({
  x: tile.corners.reduce((sum, p) => sum + p.x, 0) / 4,
  y: tile.corners.reduce((sum, p) => sum + p.y, 0) / 4,
})
export const tileCenters = (tiles: MorphTile[]) => tiles.flatMap(tile => tile.id ? [{ id: tile.id, ...tileCenter(tile) }] : [])
export function pairTiles(from: MorphTile[], to: MorphTile[], viewport = { width: innerWidth, height: innerHeight }) {
  const targets = new Map(to.filter(t => t.id).map(t => [t.id!, t]))
  return from.map(source => {
    const target = source.id ? targets.get(source.id) : undefined
    if (!target) return { source, target }
    const a = tileCenter(source), b = tileCenter(target)
    // Keep the gesture local even when no nearby copy survives a wrap or drag.
    // A distant identity match fades in place instead of flying across the view.
    const local = Math.abs(a.x - b.x) <= viewport.width * 0.4
      && Math.abs(a.y - b.y) <= viewport.height * 0.45
    return { source, target: local ? target : undefined }
  })
}
export function frameStyle(from: MorphTile, to: MorphTile, progress: number) {
  const width = lerp(from.width, to.width, progress), height = lerp(from.height, to.height, progress)
  const corners = from.corners.map((p, i) => ({ x: lerp(p.x, to.corners[i].x, progress), y: lerp(p.y, to.corners[i].y, progress) }))
  const clip = [0, 1, 2, 3].map(i => lerp(from.clip?.[i] ?? 0, to.clip?.[i] ?? 0, progress))
  return { width: `${width}px`, height: `${height}px`, transform: quadTransform(corners, width, height),
    borderRadius: `${lerp(from.radius, to.radius, progress)}px`, clipPath: `inset(${clip.map(v => `${v}%`).join(' ')})` }
}
/** Capture visible copies, not just the canonical/accessibility copy. */
export function captureCarousel(track: HTMLElement): MorphTile[] {
  const bounds = track.getBoundingClientRect(), best = new Map<string, { tile: MorphTile; area: number }>()
  for (const slide of track.querySelectorAll<HTMLElement>('[data-project-id]')) {
    const element = slide.querySelector<HTMLElement>('.home-project-image')
    if (!element) continue
    const rect = element.getBoundingClientRect()
    const left = Math.max(0, bounds.left, rect.left), right = Math.min(innerWidth, bounds.right, rect.right)
    const top = Math.max(0, bounds.top, rect.top), bottom = Math.min(innerHeight, bounds.bottom, rect.bottom)
    const area = Math.max(0, right - left) * Math.max(0, bottom - top)
    if (right - left < 2 || bottom - top < 2 || !area || !rect.width || !rect.height) continue
    const id = slide.dataset.projectId!, img = element.querySelector('img')
    const tile: MorphTile = { id, key: slide.dataset.instance!, title: slide.dataset.projectTitle ?? '',
      poster: img?.complete && img.naturalWidth ? img.currentSrc : undefined,
      width: rect.width, height: rect.height,
      corners: [{ x: rect.left, y: rect.top }, { x: rect.right, y: rect.top }, { x: rect.right, y: rect.bottom }, { x: rect.left, y: rect.bottom }],
      radius: parseFloat(getComputedStyle(element).borderRadius) || 0, element,
      clip: [(top - rect.top) / rect.height * 100, (rect.right - right) / rect.width * 100,
        (rect.bottom - bottom) / rect.height * 100, (left - rect.left) / rect.width * 100] }
    if (area > (best.get(id)?.area ?? 0)) best.set(id, { tile, area })
  }
  return [...best.values()].map(v => v.tile)
}
export function centerProject(tiles: MorphTile[]) {
  return [...tiles].sort((a, b) => Math.abs((a.corners[0].x + a.corners[1].x) / 2 - innerWidth / 2)
    - Math.abs((b.corners[0].x + b.corners[1].x) / 2 - innerWidth / 2))[0]?.id
}

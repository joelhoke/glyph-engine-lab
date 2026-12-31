export type Layout = 'regular'
export type Artwork = { seed: number; palette: number }
export type Point = { x: number; y: number }
export type GallerySlot = {
  id: string
  x: number
  y: number
  w: number
  h: number
  itemIndex?: number
  artwork?: Artwork
}
/** Width and height are wrap periods. Each row advances by stride in the shared sequence. */
export type GalleryPattern = { width: number; height: number; stride: number; slots: GallerySlot[] }
export const wrap = (value: number, period: number) => ((value % period) + period) % period

// Leave room for the foreshortened edge cards, including a partial card at
// either end of a drag. A tall screen needs more rows and fewer columns.
const landscape = { columns: 7, rows: 6, across: 4.5, down: 2.7 }
const portrait = { columns: 5, rows: 8, across: 2.9, down: 3.8 }
const paletteCount = 7
export function galleryMetrics(width: number, layout: Layout = 'regular', height = 0) {
  const frame = width > height ? landscape : portrait
  const cell = Math.max(210, width / frame.across, height / frame.down)
  return { cellX: cell, cellY: cell * 0.75, gap: width < 600 ? 14 : 24, frame }
}

export function galleryPattern(
  count: number,
  layout: Layout = 'regular',
  primaryCount = count,
  frame = landscape,
): GalleryPattern {
  const primary = Math.min(count, Math.max(0, Math.floor(primaryCount)))
  // Each row starts a few places farther along the same circular sequence.
  // One extra cell makes the stride and loop length coprime: straight swipes
  // visit every project, while a whole visible rectangle has distinct cards.
  const stride = frame.columns
  const rows = Math.max(frame.rows, Math.ceil((primary + paletteCount - 1) / stride))
  const size = stride * rows + 1
  const offset = (index: number, period: number) => {
    const d = index > period / 2 ? index - period : index
    const y = Math.round(d / stride)
    return { x: d - y * stride, y }
  }
  const distances = Array.from({ length: size }, (_, i) => {
    const { x, y } = offset(i, size)
    return x * x + y * y
  })
  // Spread the smaller set first. Give early work the center and its four
  // neighbours, then penalize close pairs even across the wrap seam.
  const spreadPrimary = primary < size / 2
  const cells = distances
    .map((d, index) => ({
      index,
      crowding: spreadPrimary ? 0 : d <= 1 ? Infinity : 1.5 / d,
    }))
    .sort((a, b) => distances[a.index] - distances[b.index])
  const spread = []
  const target = spreadPrimary ? primary : size - primary
  while (spread.length < target) {
    const best = cells.reduce((prev, cell, i) => (cell.crowding < cells[prev].crowding ? i : prev), 0)
    const chosen = cells.splice(best, 1)[0]
    spread.push(chosen)
    for (const cell of cells) {
      const distance = distances[wrap(cell.index - chosen.index, size)]
      cell.crowding += 1 / distance ** 2
    }
  }
  const projects = spreadPrimary ? spread : cells
  const gaps = spreadPrimary ? cells : spread

  // A secondary feed replaces studies in place. If it outgrows the gaps,
  // extend the loop with another pass of the work and new secondary cards.
  const passes = Math.max(1, Math.ceil((count - primary) / gaps.length))
  const period = size * passes
  const slots: GallerySlot[] = new Array(period)
  const palettes: number[][] = Array.from({ length: paletteCount }, () => [])
  for (let pass = 0; pass < passes; pass++) {
    const place = ({ index }: { index: number }, itemIndex: number) => {
      const i = pass * size + index
      const slot = { id: `slot-${i}`, ...offset(i, period), w: 1, h: 1 }
      if (itemIndex < count) {
        slots[i] = { ...slot, itemIndex }
        return
      }
      // Use every palette before repeating one, and keep repeats far apart.
      const separation = palettes.map((used) =>
        Math.min(...used.map((j) => distances[wrap(index - j, size)])),
      )
      const palette = separation.indexOf(Math.max(...separation))
      palettes[palette].push(index)
      slots[i] = { ...slot, artwork: { seed: 104729 + i * 7919, palette } }
    }
    projects.forEach(place)
    gaps.forEach((point, i) => place(point, primary + i * passes + pass))
  }
  return { width: period, height: period, stride, slots }
}

/** One continuous sphere cap, including perspective. Shared coordinates keep
 * neighbouring corners on the same surface instead of overlapping tangent cards. */
export function projectTile(x: number, y: number, width: number, height: number) {
  // Scale the lens with the sphere so wider displays don't pull additional
  // copies into the corners of the viewport.
  const radius = Math.max(900, Math.hypot(width, height) * 1.28)
  const depth = radius / Math.hypot(radius, x, y)
  const z = radius * (depth - 1)
  const focalLength = Math.max(1600, radius)
  const perspective = focalLength / (focalLength - z)
  return { x: x * depth * perspective, y: y * depth * perspective, z }
}

export function projectedCorners(x: number, y: number, w: number, h: number, width: number, height: number) {
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([sx, sy]) => projectTile(x + (sx * w) / 2, y + (sy * h) / 2, width, height))
}

/** Homography from the HTML rectangle to its four projected surface corners.
 * CSS applies this once; adding another perspective would distort the gaps. */
export function tileTransform(x: number, y: number, w: number, h: number, width: number, height: number) {
  return quadTransform(projectedCorners(x, y, w, h, width, height), w, h)
}

/** Map an untransformed rectangle to four clockwise viewport corners. */
export function quadTransform(corners: readonly Point[], w: number, h: number) {
  const [a, b, c, d] = corners
  const dx1 = b.x - c.x,
    dx2 = d.x - c.x,
    dx3 = a.x - b.x + c.x - d.x
  const dy1 = b.y - c.y,
    dy2 = d.y - c.y,
    dy3 = a.y - b.y + c.y - d.y
  const determinant = dx1 * dy2 - dx2 * dy1
  const g = (dx3 * dy2 - dx2 * dy3) / determinant
  const k = (dx1 * dy3 - dx3 * dy1) / determinant
  return `matrix3d(${[
    (b.x - a.x + g * b.x) / w,
    (b.y - a.y + g * b.y) / w,
    0,
    g / w,
    (d.x - a.x + k * d.x) / h,
    (d.y - a.y + k * d.y) / h,
    0,
    k / h,
    0,
    0,
    1,
    0,
    a.x,
    a.y,
    0,
    1,
  ].join(',')})`
}

export function diagonalWheel(deltaX: number, deltaY: number, mode: number, height: number) {
  const pixels = (deltaY !== 0 ? deltaY : deltaX) * (mode === 1 ? 16 : mode === 2 ? height : 1)
  // Preserve the ratio and direction, while bounding pathological devices/events.
  const distance = Math.max(-600, Math.min(600, pixels)) / Math.SQRT2
  return { x: distance, y: distance }
}

/** WheelEvent has no portable device identity. Recognize two-axis/precision
 * pixel input and remember it so a trackpad's later vertical-only swipes and
 * momentum tail do not suddenly switch to diagonal navigation. Discrete
 * vertical wheels (including line/page units) retain the diagonal shortcut. */
export function createGalleryWheelInput() {
  let directionalPixels = false
  return (deltaX: number, deltaY: number, mode: number, height: number): Point => {
    if (!deltaX && !deltaY) return { x: 0, y: 0 }
    if (mode !== 0) directionalPixels = false
    else if (deltaX !== 0 || Math.abs(deltaY) < 40 || !Number.isInteger(deltaY)) directionalPixels = true
    if (deltaX === 0 && !directionalPixels) return diagonalWheel(deltaX, deltaY, mode, height)
    const unit = mode === 1 ? 16 : mode === 2 ? height : 1
    const x = deltaX * unit,
      y = deltaY * unit
    // Bound pathological input without changing the swipe's angle.
    const scale = Math.min(1, 600 / Math.hypot(x, y))
    return { x: x * scale, y: y * scale }
  }
}

/** Invert the same projective plane used by CSS, so edge-tile pointer hits stay aligned. */
export function unprojectTilePoint(m: readonly number[], x: number, y: number) {
  const a = m[0] - x * m[3],
    b = m[4] - x * m[7]
  const c = m[1] - y * m[3],
    d = m[5] - y * m[7]
  const u = x * m[15] - m[12],
    v = y * m[15] - m[13]
  const determinant = a * d - b * c
  return { x: (u * d - b * v) / determinant, y: (a * v - u * c) / determinant }
}

export function seededRandom(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return state / 4294967296
  }
}

export function visibleTiles(
  pattern: GalleryPattern,
  position: Point,
  width: number,
  height: number,
  layout: Layout = 'regular',
) {
  const { cellX, cellY, gap } = galleryMetrics(width, layout, height)
  const tiles: (GallerySlot & {
    key: string
    left: number
    top: number
    width: number
    height: number
    distance: number
  })[] = []
  // Look up only the visible window plus overscan. Wrap the content index,
  // never the world coordinates used for DOM identity during a drag.
  const marginX = width * 0.8 + cellX * 2,
    marginY = height * 0.8 + cellY * 2
  const minX = Math.ceil((position.x - marginX) / cellX),
    maxX = Math.floor((position.x + marginX) / cellX)
  const minY = Math.ceil((position.y - marginY) / cellY),
    maxY = Math.floor((position.y + marginY) / cellY)
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const slot = pattern.slots[wrap(x + pattern.stride * y, pattern.slots.length)]
      const left = x * cellX - position.x,
        top = y * cellY - position.y
      tiles.push({
        ...slot,
        key: `${slot.id}:${x}:${y}`,
        left,
        top,
        width: cellX - gap,
        height: cellY - gap,
        distance: Math.hypot(left, top),
      })
    }
  }
  return tiles
}

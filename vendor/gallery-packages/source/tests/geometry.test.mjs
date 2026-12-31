import assert from 'node:assert/strict'
import {
  galleryPattern,
  galleryMetrics,
  visibleTiles,
  projectTile,
  projectedCorners,
  tileTransform,
  unprojectTilePoint,
  diagonalWheel,
  createGalleryWheelInput,
  seededRandom,
  wrap,
} from '../packages/spherical-gallery/dist/index.js'
import { PALETTES } from '../packages/mesh-backgrounds/dist/index.js'
for (const layout of ['regular'])
  for (const count of [0, 1, 11, 13, 29, 90]) {
    const pattern = galleryPattern(count, layout)
    assert.deepEqual(
      pattern.slots.flatMap((s) => s.itemIndex ?? []).sort((a, b) => a - b),
      Array.from({ length: count }, (_, i) => i),
    )
    assert.equal(
      new Set(pattern.slots.filter((s) => s.artwork).map((s) => s.artwork.palette)).size,
      PALETTES.length,
    )
    for (const [index, slot] of pattern.slots.entries()) {
      assert.equal(
        wrap(slot.x + pattern.stride * slot.y, pattern.slots.length),
        index,
        'each transition anchor must resolve to its own card',
      )
    }
    for (const width of [390, 1280, 2560]) {
      const metrics = galleryMetrics(width, layout, 720),
        base = { x: 217.375, y: -938.125 }
      const expected = visibleTiles(pattern, base, width, 720, layout)
      for (const cycles of [-1000, -1, 1, 1000]) {
        const next = visibleTiles(
          pattern,
          {
            x: base.x + cycles * pattern.width * metrics.cellX,
            y: base.y + cycles * pattern.height * metrics.cellY,
          },
          width,
          720,
          layout,
        )
        assert.equal(next.length, expected.length)
        next.forEach((t, i) => {
          assert.equal(t.id, expected[i].id)
          assert(Math.abs(t.left - expected[i].left) < 1e-6)
          assert(Math.abs(t.top - expected[i].top) < 1e-6)
          assert.deepEqual(t.artwork, expected[i].artwork)
        })
      }
    }
  }
// Include the edges of projected cards even when the centers are offscreen.
for (const [width, height] of [
  [390, 844],
  [834, 1194],
  [1024, 768],
  [1470, 833],
  [1920, 1080],
  [3440, 1440],
]) {
  const { cellX, cellY, frame } = galleryMetrics(width, 'regular', height)
  const projects = 27
  const initial = galleryPattern(projects, 'regular', projects, frame)
  const sequence = initial.slots
  for (const step of [1, initial.stride]) {
    const visited = sequence.map((_, i) => sequence[(i * step) % sequence.length])
    assert.equal(new Set(visited).size, sequence.length, 'straight swipes traverse all work before repeating')
    for (const [i, slot] of visited.entries()) {
      if (!slot.artwork) continue
      const next = visited[(i + 1) % visited.length].artwork
      assert.notEqual(next?.palette, slot.artwork.palette)
      assert(!next || !visited[(i + 2) % visited.length].artwork, 'no rows or columns of studies')
    }
  }
  for (const creations of [0, 2, 8, 17, 100]) {
    const pattern = galleryPattern(projects + creations, 'regular', projects, frame)
    const { slots, stride } = pattern
    assert.equal(slots[0].itemIndex, 0)
    for (const step of [1, -1, stride, -stride]) {
      assert(slots[wrap(step, slots.length)].itemIndex < projects, 'work surrounds the center')
    }
    assert.equal(new Set(slots.flatMap((s) => s.itemIndex ?? [])).size, projects + creations)
    for (const [i, slot] of slots.entries()) {
      const project = sequence[i % sequence.length].itemIndex
      if (project !== undefined) assert.equal(slot.itemIndex, project, 'feed updates keep projects in place')
      if (creations === 8) {
        for (const step of [1, stride]) {
          const next = slots[(i + step) % slots.length]
          assert(!(slot.artwork && next.artwork), 'adjacent studies in the current catalog')
          assert(!(slot.itemIndex >= projects && next.itemIndex >= projects), 'adjacent creations')
        }
      }
    }
    for (const start of [-1, 0, 1]) {
      for (const x of [0, 0.25, 0.5, 0.75])
        for (const y of [0, 0.25, 0.5, 0.75]) {
          const position = { x: (x + start * stride) * cellX, y: (y - start * frame.rows) * cellY }
          const tiles = visibleTiles(pattern, position, width, height)
          const ids = new Set()
          for (const tile of tiles) {
            const corners = projectedCorners(tile.left, tile.top, tile.width, tile.height, width, height)
            if (
              corners.every((p) => p.x <= -width / 2) ||
              corners.every((p) => p.x >= width / 2) ||
              corners.every((p) => p.y <= -height / 2) ||
              corners.every((p) => p.y >= height / 2)
            )
              continue
            const id = tile.itemIndex ?? tile.id
            assert(!ids.has(id), `duplicate ${id} at ${width} × ${height}`)
            ids.add(id)
          }
          assert(ids.size > 4)
        }
    }
  }
}
// Crossing either wrap seam must preserve the mounted identity of every
// overlapping tile. Otherwise canvases/images are recreated during movement.
for (const layout of ['regular']) {
  const pattern = galleryPattern(10, layout),
    metrics = galleryMetrics(1280, layout)
  for (const axis of ['x', 'y'])
    for (const cycle of [-2, -1, 0, 1, 2]) {
      const period = axis === 'x' ? pattern.width * metrics.cellX : pattern.height * metrics.cellY
      const before = { x: 173.25, y: 98.75, [axis]: cycle * period - 0.25 }
      const after = { ...before, [axis]: cycle * period + 0.25 }
      const oldTiles = visibleTiles(pattern, before, 1280, 720, layout)
      const nextTiles = new Map(visibleTiles(pattern, after, 1280, 720, layout).map((t) => [t.key, t]))
      for (const tile of oldTiles.filter((t) => Math.abs(t.left) < 640 && Math.abs(t.top) < 360)) {
        const next = nextTiles.get(tile.key)
        assert(next, 'visible tiles must stay mounted across the wrap seam')
        assert(
          Math.abs(next.left - tile.left + (axis === 'x' ? 0.5 : 0)) < 1e-6,
          'tile identity must follow its continuous horizontal position',
        )
        assert(
          Math.abs(next.top - tile.top + (axis === 'y' ? 0.5 : 0)) < 1e-6,
          'tile identity must follow its continuous vertical position',
        )
      }
    }
}
// Test actual screen polygons, including mixed-span T junctions at the edges.
const overlaps = (a, b) =>
  [a, b].every((poly) =>
    poly.every((point, i) => {
      const next = poly[(i + 1) % 4],
        axis = { x: -(next.y - point.y), y: next.x - point.x }
      const pa = a.map((p) => p.x * axis.x + p.y * axis.y),
        pb = b.map((p) => p.x * axis.x + p.y * axis.y)
      return Math.max(...pa) > Math.min(...pb) && Math.max(...pb) > Math.min(...pa)
    }),
  )
for (const layout of ['regular'])
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
    [2560, 1440],
  ]) {
    for (const position of [
      { x: 0, y: 0 },
      { x: 217.375, y: -938.125 },
      { x: 800.25, y: 633.75 },
    ]) {
      const tiles = visibleTiles(galleryPattern(13, layout), position, width, height, layout)
      const polygons = tiles.map((t) => projectedCorners(t.left, t.top, t.width, t.height, width, height))
      polygons.forEach((poly, i) => {
        for (let j = i + 1; j < polygons.length; j++)
          assert(!overlaps(poly, polygons[j]), `${layout} projected tiles overlap: ${i},${j} at ${width}`)
        const t = tiles[i],
          matrix = tileTransform(t.left, t.top, t.width, t.height, width, height)
            .slice(9, -1)
            .split(',')
            .map(Number)
        ;[
          [0, 0],
          [t.width, 0],
          [t.width, t.height],
          [0, t.height],
        ].forEach(([x, y], corner) => {
          const divisor = matrix[3] * x + matrix[7] * y + 1
          assert(Math.abs((matrix[0] * x + matrix[4] * y + matrix[12]) / divisor - poly[corner].x) < 1e-6)
          assert(Math.abs((matrix[1] * x + matrix[5] * y + matrix[13]) / divisor - poly[corner].y) < 1e-6)
          const hit = unprojectTilePoint(matrix, poly[corner].x, poly[corner].y)
          assert(
            Math.abs(hit.x - x) < 1e-6 && Math.abs(hit.y - y) < 1e-6,
            'pointer must align with the curved tile',
          )
        })
      })
    }
  }
assert.deepEqual(projectTile(0, 0, 1280, 720), { x: 0, y: 0, z: 0 })
assert(projectTile(600, 250, 1280, 720).z < 0)
for (const mode of [0, 1, 2]) {
  const a = diagonalWheel(0, 12, mode, 720),
    b = diagonalWheel(0, -12, mode, 720)
  assert.equal(a.x, a.y)
  assert.equal(a.x, -b.x)
  assert.equal(a.y, -b.y)
  assert.deepEqual(diagonalWheel(12, 0, mode, 720), a)
  assert.deepEqual(diagonalWheel(99, 12, mode, 720), a)
}
assert.equal(wrap(-0.25, 100), 99.75)
const wheel = createGalleryWheelInput()
for (const delta of [100, -100, 120, -120])
  assert.deepEqual(wheel(0, delta, 0, 720), diagonalWheel(0, delta, 0, 720))
for (const mode of [1, 2]) {
  assert.deepEqual(wheel(0, 3, mode, 720), diagonalWheel(0, 3, mode, 720))
  assert.deepEqual(wheel(0, -3, mode, 720), diagonalWheel(0, -3, mode, 720))
}
const trackpad = createGalleryWheelInput()
assert.deepEqual(trackpad(0, 4, 0, 720), { x: 0, y: 4 }, 'precision vertical swipes stay vertical')
assert.deepEqual(trackpad(0, 100, 0, 720), { x: 0, y: 100 }, 'fast trackpad frames retain their direction')
assert.deepEqual(trackpad(23, -7, 0, 720), { x: 23, y: -7 }, 'two-axis swipes preserve the supplied angle')
assert.deepEqual(trackpad(-23, 7, 0, 720), { x: -23, y: 7 }, 'swipe reversal reverses both axes')
assert.deepEqual(trackpad(-75, 0, 0, 720), { x: -75, y: 0 }, 'horizontal-only swipes stay horizontal')
for (const dy of [12, 6.5, 2, 0.25, 0])
  assert.deepEqual(trackpad(0, dy, 0, 720), { x: 0, y: dy }, 'native momentum tail gains no diagonal drift')
assert.deepEqual(trackpad(900, 1200, 0, 720), { x: 360, y: 480 }, 'input clamp preserves the swipe angle')
assert.deepEqual(
  trackpad(0, 3, 1, 720),
  diagonalWheel(0, 3, 1, 720),
  'line wheels still move diagonally after trackpad input',
)
assert.deepEqual(
  createGalleryWheelInput()(8, 3, 1, 720),
  { x: 128, y: 48 },
  'two-axis line input respects both axes',
)
assert.deepEqual(
  createGalleryWheelInput()(0, 42.5, 0, 720),
  { x: 0, y: 42.5 },
  'fractional pixel input uses its true direction',
)
const a = seededRandom(104729),
  b = seededRandom(104729),
  c = seededRandom(104730)
for (let i = 0; i < 100; i++) {
  assert.equal(a(), b())
  assert.notEqual(b(), c())
  a()
}
assert.deepEqual(
  PALETTES.map((p) => p.colors.length),
  [5, 5, 6, 5, 5, 6, 5],
)

// A route morph must land on the same projective surface as the live gallery.
const { quadTransform } = await import('../packages/spherical-gallery/dist/index.js')
for (const [x, y, w, h, vw, vh] of [
  [0, 0, 280, 210, 1440, 900],
  [-650, 360, 210, 157.5, 390, 844],
  [700, -450, 310, 232.5, 1920, 1080],
]) {
  const corners = projectedCorners(x, y, w, h, vw, vh).map((p) => ({ x: p.x + vw / 2, y: p.y + vh / 2 }))
  const matrix = quadTransform(corners, w, h).slice(9, -1).split(',').map(Number)
  for (const [i, [px, py]] of [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ].entries()) {
    const divisor = matrix[3] * px + matrix[7] * py + matrix[15]
    assert(Math.abs((matrix[0] * px + matrix[4] * py + matrix[12]) / divisor - corners[i].x) < 1e-7)
    assert(Math.abs((matrix[1] * px + matrix[5] * py + matrix[13]) / divisor - corners[i].y) < 1e-7)
  }
}

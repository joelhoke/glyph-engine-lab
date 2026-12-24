// Coordinates never depend on the screen. Time in a study is measured in seconds.
export const W = 1200,
  H = 800,
  HALF = W / 2,
  AREA = W * H,
  N = AREA / 2
export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v))
export const mix = (a, b, t) => a + (b - a) * t
export const mirror = (x) => Math.abs(x - HALF)
export const halfIndex = (x, y) => y * HALF + (x < HALF ? HALF - 1 - x : x - HALF)
export const fullIndex = (i) => i + (Math.floor(i / HALF) + 1) * HALF

export function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const inks = [
  ['Carbon', '#201e23'],
  ['Carmine', '#d92345'],
  ['Marigold', '#f69918'],
  ['Sap green', '#657e35'],
  ['Peacock', '#0b666f'],
  ['Ultramarine', '#234799'],
  ['Mulberry', '#81366b'],
  ['Burnt sienna', '#994328'],
]
// The toolbar, palette previews and renderer share one ordered set of wells.
function palette(name, method, wells) {
  return { name, method, wells, colors: wells.map(([, hex]) => hex) }
}
export const palettes = [
  palette('Original inks', 'original', inks),
  palette('Black & white', 'mono', [
    ['Mist', '#d7d7d7'],
    ['Pewter', '#909090'],
    ['Graphite', '#555555'],
    ['Jet black', '#181818'],
  ]),
  palette('Tidal pool', 'density', [
    ['Amber', '#eca32a'],
    ['Turquoise', '#1dada1'],
    ['Deep teal', '#0d6173'],
    ['Navy', '#15264c'],
  ]),
  palette('Embers', 'density', [
    ['Gold', '#f4ab1d'],
    ['Vermilion', '#e64c22'],
    ['Crimson', '#b61846'],
    ['Aubergine', '#371635'],
  ]),
  palette('Wild iris', 'density', [
    ['Coral', '#e79284'],
    ['Orchid', '#b96aab'],
    ['Violet', '#5b438a'],
    ['Midnight', '#20173c'],
  ]),
  palette('Botanical', 'shape', [
    ['Fern', '#4e7636'],
    ['Saffron', '#e49c37'],
    ['Poppy', '#c5493b'],
    ['Pine', '#135950'],
    ['Berry', '#802854'],
  ]),
  palette('Confetti', 'shape', [
    ['Rose', '#ec5275'],
    ['Cobalt', '#3a54b8'],
    ['Lagoon', '#178ca0'],
    ['Tangerine', '#ef792b'],
    ['Raspberry', '#bf2b52'],
  ]),
  palette('Night garden', 'ink', [
    ['Indigo', '#221d48'],
    ['Cornflower', '#5063ab'],
    ['Fuchsia', '#b84788'],
    ['Blue spruce', '#447c91'],
    ['Iris', '#62358a'],
    ['Cerise', '#d5275c'],
    ['Bronze', '#b3864f'],
    ['Slate blue', '#2c3a53'],
  ]),
  palette('Earth pigments', 'ink', [
    ['Umber', '#382929'],
    ['Red ochre', '#b94727'],
    ['Yellow ochre', '#ce8026'],
    ['Olive', '#747637'],
    ['Malachite', '#31534c'],
    ['Clay', '#863637'],
    ['Sepia', '#865641'],
    ['Terracotta', '#ad6531'],
  ]),
]
export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
// Built-ins have stable numeric references. Custom sets travel with the print
// as values so a later edit to the browser's library cannot change old ink.
export const paletteInfo = (ref = 0) => (typeof ref === 'number' ? palettes[ref] : ref)
export const paletteKey = (ref) =>
  typeof ref === 'number' ? ref : JSON.stringify([ref.name, ref.method, ref.colors])
export function sameColors(a, b) {
  if (a === b) return true
  const left = paletteInfo(a)
  const right = paletteInfo(b)
  return (
    left.method === right.method &&
    left.colors.length === right.colors.length &&
    left.colors.every((hex, i) => hex === right.colors[i])
  )
}
export const inkColor = (ink, source = 0) =>
  typeof ink === 'string' ? ink : paletteInfo(source).colors[ink]

export function normalizeHex(value) {
  if (typeof value !== 'string') return null
  const match = /^#?([a-f0-9]{3}|[a-f0-9]{6})$/i.exec(value.trim())
  if (!match) return null
  const code = match[1].toLowerCase()
  return '#' + (code.length === 3 ? code.replace(/./g, '$&$&') : code)
}

export function customPalette(value) {
  const name = typeof value?.name === 'string' ? value.name.trim() : ''
  const method = value?.method
  if (!name || name.length > 32 || !['ink', 'density', 'shape'].includes(method)) return null
  if (!Array.isArray(value.colors) || value.colors.length < 2 || value.colors.length > 8) return null
  const colors = value.colors.map(normalizeHex)
  return colors.every(Boolean) ? { name, method, colors } : null
}

// Re-sample the gesture by distance so fast swipes and sparse pointer events
// leave a continuous thread. Drop area, including the satellites, is fixed.
export const VOLUME = 36 ** 2
// A bead's area grows with radius squared. Along a continuous trail only
// the strip since the previous sample adds volume, so it grows linearly.
export const markVolume = (m) => (m.thread ? Math.min(m.r * m.r, 1.45 * m.r) : m.r * m.r)

function doseScale(marks) {
  let scale = 1
  for (let pass = 0; pass < 8; pass++) {
    let disks = 0,
      strips = 0
    for (const m of marks) {
      if (m.thread && scale * m.r > 1.45) strips += 1.45 * m.r
      else disks += m.r * m.r
    }
    const next = strips
      ? (2 * VOLUME) / (strips + Math.sqrt(strips * strips + 4 * disks * VOLUME))
      : Math.sqrt(VOLUME / disks)
    if (!strips || Math.abs(next - scale) < 1e-10) return next
    scale = next
  }
  return scale
}

export function deposits(action) {
  const { x, y, t, seed, path } = action
  const rand = random(seed)
  const marks = []
  const add = (x, y, r, t, thread = false) => marks.push({ x, y, r, t, thread })
  const place = (cx, cy, r, t, amount, major) => {
    add(cx, cy, r, t)
    const main = rand() * 6.283
    for (let j = 0; j < amount; j++) {
      const a = main + (j < 3 ? rand() * 0.7 : rand() * 6.28)
      const s = j < 2 ? 0.17 + rand() * 0.135 : 0.024 + 0.17 * rand() ** 3
      const d = r * (1.05 + s + rand() ** 0.79 * (major ? 3.4 : 2.3))
      add(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * s, t)
    }
  }
  if (!path?.length) {
    place(x, y, 34, t, 10 + Math.floor(rand() * 11), true)
  } else {
    let px = x,
      py = y,
      pt = t,
      fuel = 1,
      untilFleck = 16,
      running = 0
    place(x, y, 17, t, 6, false)
    for (const [qx, qy, dt] of path) {
      const dx = qx - px,
        dy = qy - py,
        length = Math.hypot(dx, dy)
      const duration = Math.max(0.001, t + dt - pt)
      const factor = clamp(0.74 + (0.36 * length) / (duration * 530), 0.77, 1.4)
      if (duration > 0.13 && fuel > 0.05) {
        const take = Math.min(fuel, 0.17 * duration)
        add(px, py, Math.sqrt(take) * 31, pt)
        fuel -= take
      }
      const step = 2.2
      const n = Math.max(1, Math.ceil(length / step))
      for (let j = 1; j <= n && fuel > 0; j++) {
        const u = j / n,
          cx = px + dx * u,
          cy = py + dy * u,
          ct = pt + duration * u
        const r = (1 + 9.8 * fuel ** 1.65) / factor
        const ds = length / n
        fuel -= ds / (410 * factor)
        running += ds
        if (fuel > 0.23 || Math.sin(running * 0.24) + rand() * 0.8 > 1 - fuel * 3) {
          add(cx, cy, r * (0.89 + rand() * 0.22), ct, true)
        }
        if ((untilFleck -= ds) < 0) {
          const a = rand() * 6.28,
            d = rand() * 17 + 1.3 * r
          add(cx + d * Math.sin(a), cy + d * Math.cos(a), r * (0.12 + 0.42 * rand()), ct)
          untilFleck = 7 + rand() * 24
        }
      }
      if (fuel <= 0) break
      px = qx
      py = qy
      pt += duration
    }
    if (fuel > 0.012) place(px, py, Math.sqrt(fuel) * 28, pt, Math.ceil(fuel * 4), false)
  }
  // Overlapping dabs along a string represent one continuous amount of liquid.
  const scale = doseScale(marks)
  for (const m of marks) {
    m.r *= scale
    m.life = clamp(25 + 335 * (m.r / 33) ** 1.24, 30, 380)
  }
  return marks
}

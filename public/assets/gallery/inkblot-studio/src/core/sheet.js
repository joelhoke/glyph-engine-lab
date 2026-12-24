import { W, H, AREA, clamp, deposits, halfIndex } from './paper.js'
import { press } from './press.js'

// Before pressing, a dome of liquid has a thick center and a sharp meniscus.
// Accumulate at actual landing positions. A drag can include hundreds of dabs.
function pool(action, marks, existing) {
  const pixels = new Map()
  for (const m of marks) {
    const r = m.r,
      nudge = action.seed % 247
    if (m.x + r < 0 || m.x - r > W || m.y + r < 0 || m.y - r > H) continue
    const center = clamp(m.y | 0, 0, H - 1) * W + clamp(m.x | 0, 0, W - 1)
    let under = 0
    for (const g of existing) {
      const p = g.lookup.get(center)
      if (p) under += clamp((p.end - m.t) / p.span)
    }
    m.life *= 1 + Math.min(0.62, under * 0.28)
    for (let y = Math.max(0, Math.floor(m.y - r - 2)); y < Math.min(H, m.y + r + 2); y++) {
      for (let x = Math.max(0, Math.floor(m.x - r - 2)); x < Math.min(W, m.x + r + 2); x++) {
        const u = (x + 0.5 - m.x) / r,
          v = (y + 0.5 - m.y) / r
        const d =
          Math.sqrt(u * u + v * v) +
          0.017 * Math.sin(9 * u + 11 * v + nudge) +
          0.012 * Math.sin(16 * u - 5 * v + nudge * 0.31)
        const coverage = clamp(0.5 + (1 - d) * r)
        if (coverage <= 0) continue
        const i = y * W + x
        const span = m.life * (1 - 0.32 * d ** 5)
        const mass = (2.84 + 0.6 * (1 - d) + 0.56 * d ** 8) * coverage
        const prev = pixels.get(i)
        if (prev && prev.mass >= mass && prev.end >= span + m.t) continue
        const nx = u * 0.82 - v * 0.57,
          ny = v * 0.82 + u * 0.57
        const shine =
          (0.032 +
            0.07 * clamp(-v) +
            0.76 * Math.exp(-((d - 0.78) ** 2) * 350) * clamp(-v - u - 0.38) +
            0.62 * Math.exp(-((nx + 0.03) ** 2 * 58 + (ny + 0.62) ** 2 * 175)) +
            0.23 * Math.exp(-((d - 0.92) ** 2) * 460) * clamp(v + u - 0.25)) *
          coverage
        pixels.set(i, { mass: Math.max(prev?.mass ?? 0, mass), span, end: span + m.t, shine })
      }
    }
  }
  const len = pixels.size
  const indices = new Uint32Array(len),
    amount = new Float32Array(len),
    life = new Float32Array(len)
  const until = new Float64Array(len),
    glint = new Uint8Array(len)
  let j = 0,
    deadline = 0
  for (const [index, v] of pixels) {
    indices[j] = index
    amount[j] = v.mass
    life[j] = v.span
    until[j] = v.end
    glint[j] = Math.round(255 * clamp(v.shine))
    deadline = Math.max(deadline, v.end)
    j++
  }
  const { ink, palette = 0 } = action
  const layer = { folded: false, ink, palette, len, indices, amount, life, until, deadline, glint }
  return { marks, layer, seed: action.seed, lookup: pixels }
}

function residue(layer, t) {
  if (layer.deadline <= t) return layer
  const amount = new Float32Array(layer.len)
  let keep = false
  for (let i = 0; i < layer.len; i++) {
    const fixed = 1 - clamp((layer.until[i] - t) / layer.life[i])
    // Only the absorbed part stays on its original side.
    const m = layer.amount[i] * fixed ** 2.15
    if (m > 0.002) {
      amount[i] = m
      keep = true
    }
  }
  return keep ? { ...layer, amount, deadline: 0 } : null
}

export const emptySheet = () => ({ groups: [], layers: [], deadline: 0 })

export function apply(sheet, action) {
  const { groups, layers } = sheet
  if (action.kind === 'drop') {
    const group = pool(action, deposits(action), groups)
    return {
      ...sheet,
      groups: [...groups, group],
      deadline: Math.max(group.layer.deadline, sheet.deadline),
    }
  }
  if (action.kind === 'dry') {
    return { groups: [], layers: allLayers(sheet).map((p) => ({ ...p, deadline: 0 })), deadline: 0 }
  }
  if (sheet.deadline <= action.t) return sheet
  const still = groups.map((g) => residue(g.layer, action.t)).filter(Boolean)
  const result = press(groups, layers, action).concat(still)
  return { groups: [], layers: result, deadline: result.reduce((v, p) => Math.max(v, p.deadline), 0) }
}

function allLayers(sheet) {
  return sheet.layers.concat(sheet.groups.map((g) => g.layer))
}

// Retain immutable layers for one-step Undo and a bounded number of checkpoints.
// The entire action history is always available independently of this cache.
export class Replay {
  constructor() {
    this.cache = []
    this.checkpoints = []
  }
  restore(doc) {
    const keys = doc.actions.map((a) => JSON.stringify(a))
    let n = 0,
      sheet = emptySheet()
    this.cache = this.cache.filter((c) => c.id === doc.id)
    this.checkpoints = this.checkpoints.filter((c) => c.id === doc.id)
    for (const c of [...this.cache, ...this.checkpoints]) {
      if (c.keys.length > n && c.keys.length <= keys.length && c.keys.every((k, i) => keys[i] === k)) {
        n = c.keys.length
        sheet = c.sheet
      }
    }
    for (; n < keys.length; n++) {
      sheet = apply(sheet, doc.actions[n])
      const count = n + 1
      if (count === keys.length || count % 12 === 0 || count === keys.length - 1) {
        const entry = { sheet, id: doc.id, keys: keys.slice(0, count) }
        if (count % 12 === 0) {
          this.checkpoints.push(entry)
          if (this.checkpoints.length > 2) this.checkpoints.shift()
        }
        if (count >= keys.length - 1) {
          this.cache.push(entry)
          if (this.cache.length > 2) this.cache.shift()
        }
      }
    }
    return sheet
  }
}

// Visible pigment is independent of the palette. Determine connected regions
// on folded coordinates for paired shape colors, even around dry openings.
export function regions(coverage) {
  const mask = new Uint8Array(AREA / 2),
    out = new Uint16Array(mask.length)
  for (let i = 0; i < AREA; i++) if (coverage[i] > 0.012) mask[halfIndex(i % W, (i / W) | 0)] = 1
  const queue = new Uint32Array(mask.length),
    w = W / 2
  let label = 0
  function push(i, n) {
    if (mask[i]) {
      mask[i] = 0
      out[i] = label
      queue[n++] = i
    }
    return n
  }
  for (let start = 0; start < mask.length; start++) {
    if (!mask[start]) continue
    label = (label % 65534) + 1
    let n = push(start, 0)
    for (let k = 0; k < n; k++) {
      const j = queue[k],
        x = j % w
      if (x > 0) n = push(j - 1, n)
      if (x < w - 1) n = push(j + 1, n)
      if (j >= w) n = push(j - w, n)
      if (j < mask.length - w) n = push(j + w, n)
    }
  }
  return out
}

export function layersOf(sheet) {
  return allLayers(sheet)
}

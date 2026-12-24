import { H, W, HALF as L, N, clamp, mix, mirror, halfIndex, random, markVolume } from './paper.js'

// Build all turbulence on the folded sheet. The two faces share the same
// channels of escaping liquid. Shorter wavelengths break up the tide line.
function noise(rand, octaves) {
  const out = new Float32Array(N)
  for (const [size, gain] of octaves) {
    const w = Math.ceil(L / size) + 1,
      grid = new Float32Array(w * (Math.ceil(H / size) + 1))
    for (let i = 0; i < grid.length; i++) grid[i] = (2 * rand() - 1) * gain
    for (let y = 0, i = 0; y < H; y++) {
      const yi = Math.floor(y / size),
        f = y / size - yi,
        sy = f * f * (3 - 2 * f)
      for (let x = 0; x < L; x++, i++) {
        const xi = Math.floor(x / size),
          k = xi + w * yi,
          u = x / size - xi,
          sx = u * u * (3 - 2 * u)
        out[i] += mix(mix(grid[k], grid[k + 1], sx), mix(grid[k + w], grid[k + w + 1], sx), sy)
      }
    }
  }
  return out
}

function pressureMap(a, rand) {
  const pressure = noise(rand, [
    [122, 0.12],
    [47, 0.04],
  ])
  const base = 0.97 + rand() * 0.18 + a.pressure * 0.58
  for (let i = 0; i < N; i++) pressure[i] += base
  // Store local pressure in paper coordinates, independent of mouse frequency.
  if (a.rub?.length) {
    const extra = new Float32Array(N)
    for (const [px, py, p] of a.rub) {
      const cx = mirror(px),
        radius = 106 + 42 * p
      const x0 = Math.max(0, Math.floor(cx - radius)),
        x1 = Math.min(L, cx + radius)
      for (let y = Math.max(0, Math.floor(py - radius)); y < Math.min(H, py + radius); y++) {
        for (let x = x0; x < x1; x++) {
          const d = 1 - ((x - cx) ** 2 + (y - py) ** 2) / (radius * radius)
          if (d > 0) extra[x + L * y] = Math.max(extra[x + L * y], d * d * (0.55 + p * 0.66))
        }
      }
    }
    for (let i = 0; i < N; i++) pressure[i] += extra[i]
  }
  return pressure
}

function channels(action) {
  const rand = random(action.seed)
  const warp = [
    [75, 31],
    [37, 18],
    [17, 10],
    [7, 5.1],
    [3, 2.6],
    [1, 1.46],
  ]
  const pressure = pressureMap(action, rand)
  return {
    pressure,
    wx: noise(rand, warp),
    wy: noise(rand, warp),
    wash: noise(rand, [
      [96, 0.75],
      [44, 0.54],
      [20, 0.29],
      [9, 0.18],
      [4, 0.12],
      [1, 0.17],
    ]),
    pulp: noise(rand, [
      [11, 0.44],
      [5, 0.41],
      [2, 0.36],
      [1, 0.94],
    ]),
    contact: new Float32Array(N),
    wet: new Float32Array(N),
  }
}

const allocate = () => new Float32Array(N)
function scratch() {
  return { mass: allocate(), span: allocate(), end: new Float64Array(N) }
}

// Trim empty paper from each impression. Durations are local to each pixel,
// so pushing a nearly dry wash into a thin film cannot replenish the water.
export function compact(ink, values, count, folded = true) {
  const indices = new Uint32Array(count),
    amount = new Float32Array(count)
  const life = new Float32Array(count),
    until = new Float64Array(count)
  let deadline = 0,
    len = 0
  for (let i = 0; i < values.mass.length; i++) {
    if (values.mass[i] <= 0.0005) continue
    indices[len] = i
    amount[len] = values.mass[i]
    life[len] = values.span[i]
    until[len] = values.end[i]
    deadline = Math.max(deadline, until[len])
    len++
  }
  return { ink, indices, amount, life, until, deadline, folded, len }
}

function drain(source, buffer) {
  let count = 0
  for (let i = 0; i < N; i++) if (buffer.mass[i] > 0.0005) count++
  const layer = compact(source.ink, buffer, count)
  layer.palette = source.palette
  buffer.mass.fill(0)
  buffer.end.fill(0)
  buffer.span.fill(0)
  return layer
}

// A trail of overlapping, tapered fluid fronts. Separate the shape field
// from the pigment field so a spur can have a dark rim and a pale interior.
function form(mark, rand, wet, pressure, mask, ages) {
  const cx = mirror(mark.x),
    cy = mark.y
  const r = mark.r * (mark.thread ? 2.75 : 3.77) * (0.38 + 0.62 * Math.sqrt(wet)) * Math.sqrt(pressure)
  let left = L,
    right = 0,
    top = H,
    bottom = 0
  function dab(x, y, size) {
    const startX = Math.max(0, Math.floor(x - size)),
      stopX = Math.min(L, Math.ceil(x + size))
    const startY = Math.max(0, Math.floor(y - size)),
      stopY = Math.min(H, Math.ceil(y + size))
    left = Math.min(left, startX)
    right = Math.max(right, stopX)
    top = Math.min(top, startY)
    bottom = Math.max(bottom, stopY)
    const rr = 1 / (size * size)
    for (let b = startY; b < stopY; b++) {
      const d = 1 - (b - y + 0.5) ** 2 * rr
      for (let a = startX; a < stopX; a++) {
        const k = a + b * L,
          value = d - (a - x + 0.5) ** 2 * rr
        if (value > mask[k]) {
          mask[k] = value
          ages[k] = wet
        }
      }
    }
  }
  if (r < 9 || mark.thread) {
    dab(cx, cy, Math.max(0.65, r))
  } else {
    const base = rand() * Math.PI,
      thick = 0.48 + rand() * 0.22
    dab(cx, cy, r * thick)
    const count = r < 26 ? 2 : 3 + Math.floor(rand() * 3)
    for (let j = 0; j < count; j++) {
      let a = base + (j * Math.PI * 2) / count + (rand() - 0.5) * 0.96
      let x = cx,
        y = cy
      const length = r * (j === 0 ? 1.22 : 0.65 + rand() * 0.88)
      const bend = (rand() - 0.5) * 1.87,
        width = (0.22 + rand() * 0.31) * r
      const narrow = rand() < 0.43,
        steps = 18
      for (let k = 1; k <= steps; k++) {
        a += bend / steps + 0.14 * (rand() - 0.5)
        x += (length / steps) * Math.cos(a)
        y += (length / steps) * Math.sin(a)
        const u = k / steps
        const size =
          width *
          (0.97 - (narrow ? 0.95 : 0.62) * u + 0.26 * Math.sin(8 * u + j)) *
          (0.92 + rand() * 0.16)
        if (size > 0.6) dab(x, y, size)
        if (k === 12 && r > 40 && rand() < 0.6) {
          let bx = x,
            by = y,
            ba = a + (rand() > 0.5 ? 1 : -1) * (0.43 + rand() * 0.9)
          for (let q = 0; q < 13; q++) {
            bx += r * 0.051 * Math.cos(ba)
            by += r * 0.051 * Math.sin(ba)
            ba += (rand() - 0.43) * 0.4
            dab(bx, by, r * 0.108 * (1 - q / 14))
          }
        }
      }
      if (r > 20 && rand() > 0.38) {
        for (let k = 0; k < 4; k++) {
          const step = r * (0.09 + rand() * 0.36)
          dab(
            x + Math.cos(a) * step + (rand() - 0.5) * r * 0.21,
            y + Math.sin(a) * step + (rand() - 0.5) * r * 0.21,
            r * (0.012 + 0.041 * rand()),
          )
        }
      }
    }
  }
  return [left, top, right, bottom]
}

function bloom(group, a, c, mask, ages, tmp) {
  const rand = random(a.seed ^ group.seed)
  let l = L,
    top = H,
    r = 0,
    b = 0,
    liquid = 0,
    largest = 0
  for (const m of group.marks) {
    const w = clamp(1 - (a.t - m.t) / m.life)
    if (w <= 0) continue
    const i = halfIndex(clamp(Math.floor(m.x), 0, W - 1), clamp(Math.floor(m.y), 0, H - 1))
    const p = c.pressure[i] + 0.55 * c.wet[i]
    const bounds = form(m, rand, w, p, mask, ages)
    l = Math.min(l, bounds[0])
    top = Math.min(top, bounds[1])
    r = Math.max(r, bounds[2])
    b = Math.max(b, bounds[3])
    largest = Math.max(largest, m.r)
    liquid += markVolume(m) * w
  }
  if (!liquid) return
  let total = 0
  const warp = clamp(largest / 22, 0.25, 1)
  const x1 = Math.min(L, r + 72),
    y1 = Math.min(H, b + 72)
  for (let y = Math.max(0, top - 72); y < y1; y++) {
    for (let x = Math.max(0, l - 72); x < x1; x++) {
      const i = x + y * L
      const size = warp * (0.94 + c.pressure[i] * 0.16 + c.wet[i] * 0.25)
      const dx = Math.abs(x + c.wx[i] * size),
        dy = y + c.wy[i] * size
      if (dx >= L || dy < 0 || dy >= H) continue
      const j = (dx | 0) + (dy | 0) * L
      const d = mask[j]
      if (!d) continue
      const n = c.wash[i],
        f = c.pulp[i]
      const rim = Math.max(0, 1 - 5 * d)
      const interior = 0.46 + 0.47 * d + 0.6 * n + 0.18 * f
      // Stained tide lines, thin translucent washes and pigment caught in paper.
      const m =
        clamp(interior + rim * rim * (0.49 + 0.26 * n), 0.085, 2.8) *
        (1 + 0.18 * f) *
        (0.67 + 0.33 * clamp(d * 16)) *
        (x < 3 ? 1.48 : 1)
      tmp.mass[i] = m
      tmp.span[i] = ages[j]
      total += m
    }
  }
  // The last damp pixels must fade to zero transfer, even if a broad
  // pressure front would otherwise leave a faint full-size impression.
  const gain = Math.min(2.4, (62 * liquid) / Math.max(1, total))
  for (let i = 0; i < N; i++) {
    if (tmp.mass[i] === 0) continue
    const strength = tmp.mass[i] * gain
    const remaining = tmp.span[i]
    const life = clamp(32 + 86 * strength, 30, 180)
    tmp.mass[i] = strength
    tmp.span[i] = life
    tmp.end[i] = a.t + remaining * life
    c.contact[i] = Math.min(1, c.contact[i] + strength)
  }
  mask.fill(0)
  return drain(group.layer, tmp)
}

function spread(layer, a, c, tmp, newlyPressed) {
  const { indices, amount, life, until } = layer
  // Distribute a portion of mobile pigment along the pressure field. Each
  // source's dry fraction is pinned before any fresh ink arrives.
  function deposit(i, weight, remaining, duration) {
    if (weight <= 0.0005) return
    tmp.mass[i] += weight
    const expiry = a.t + remaining * duration
    if (expiry > tmp.end[i]) {
      tmp.end[i] = expiry
      tmp.span[i] = duration
    }
  }
  for (let j = 0; j < layer.len; j++) {
    const i = indices[j],
      m = amount[j],
      w = clamp((until[j] - a.t) / life[j])
    const contact = newlyPressed ? c.wet[i] : c.contact[i]
    if (!w || (newlyPressed && !contact)) {
      deposit(i, m, w, life[j])
      continue
    }
    const p = c.pressure[i],
      share = m * w * clamp(0.24 * p + 0.38 * contact, 0, 0.84)
    const span = life[j] * (1 - Math.min(0.42, 0.08 * p + 0.09 * contact))
    deposit(i, m - share, w, span)
    const reach = w * (0.17 * p + 0.58 * contact)
    const x = i % L,
      y = (i / L) | 0
    const vx = c.wx[i] * reach,
      vy = c.wy[i] * reach
    for (let k = 1; k <= 3; k++) {
      const dx = clamp(Math.round(Math.abs(x + (vx * k) / 3)), 0, L - 1)
      const dy = clamp(Math.round(y + (vy * k) / 3), 0, H - 1)
      deposit(dy * L + dx, share / 3, w, span * (1 - 0.105 * k))
    }
  }
  return drain(layer, tmp)
}

export function press(groups, layers, a) {
  const c = channels(a)
  for (const layer of layers) {
    if (!layer.folded || layer.deadline <= a.t) continue
    for (let k = 0; k < layer.len; k++) {
      const i = layer.indices[k]
      c.wet[i] = Math.max(c.wet[i], clamp((layer.until[k] - a.t) / layer.life[k]))
    }
  }
  const mask = allocate(),
    ages = allocate(),
    tmp = scratch()
  const fresh = groups.map((g) => bloom(g, a, c, mask, ages, tmp)).filter((p) => p?.len)
  const old = layers.map((p) => (p.folded && p.deadline > a.t ? spread(p, a, c, tmp, false) : p))
  return old.concat(fresh.map((p) => spread(p, a, c, tmp, true)))
}

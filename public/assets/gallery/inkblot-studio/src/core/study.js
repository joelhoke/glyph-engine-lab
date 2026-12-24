import { W, H, palettes, customPalette, paletteInfo } from './paper.js'

export const format = 'inkblot'
export const version = 1
const seed = () => crypto.getRandomValues(new Uint32Array(1))[0]
export const fresh = () => ({
  format,
  version,
  id: [seed(), seed()].map((n) => n.toString(16)).join('-'),
  size: [W, H],
  palette: 0,
  time: 0,
  actions: [],
})
export const uniqueSeed = seed
export const endOf = (a) => a.t + (a.path?.at(-1)?.[2] ?? 0)

const within = (n, max) => Number.isFinite(n) && n >= 0 && n <= max
const integer = (n, max) => Number.isInteger(n) && within(n, max)
const requireValid = (ok) => {
  if (!ok) throw Error('This file contains incomplete or invalid ink data.')
}
function readPalette(value) {
  if (integer(value, palettes.length - 1)) return value
  const custom = customPalette(value)
  requireValid(custom)
  return custom
}

export function readStudy(text) {
  let v
  try {
    v = JSON.parse(text)
  } catch {
    throw Error('Choose a project saved from Inkblot (.inkblot).')
  }
  if (v?.format !== format || v.version !== version)
    throw Error('This project format is not supported. Open a version 1 Inkblot file.')
  requireValid(
    Array.isArray(v.size) &&
      v.size.length === 2 &&
      v.size[0] === W &&
      v.size[1] === H &&
      typeof v.id === 'string' &&
      v.id.length <= 128,
  )
  const palette = readPalette(v.palette)
  requireValid(within(v.time, 1e10) && Array.isArray(v.actions))
  if (v.actions.length > 50000) throw Error('This project is too large to open on this device.')
  let end = 0,
    points = 0
  const actions = v.actions.map((a) => {
    requireValid(a && ['drop', 'fold', 'dry'].includes(a.kind) && within(a.t, v.time) && a.t >= end)
    const item = { kind: a.kind, t: a.t }
    if (a.kind !== 'dry') {
      requireValid(integer(a.seed, 4294967295))
      item.seed = a.seed
      const isDrop = a.kind === 'drop'
      if (isDrop) {
        // Older files only had the original eight wells. A well index now belongs to
        // the palette selected when the drop landed, independent of the current view.
        if (a.palette !== undefined) item.palette = readPalette(a.palette)
        const validInk =
          integer(a.ink, paletteInfo(item.palette).colors.length - 1) ||
          (typeof a.ink === 'string' && /^#[a-f0-9]{6}$/i.test(a.ink))
        requireValid(within(a.x, W) && within(a.y, H) && validInk)
        Object.assign(item, { x: a.x, y: a.y, ink: a.ink })
      } else {
        requireValid(within(a.pressure, 1))
        item.pressure = a.pressure
      }
      const key = isDrop ? 'path' : 'rub'
      if (a[key] !== undefined) {
        const path = a[key]
        requireValid(Array.isArray(path) && path.length <= 4096 && (points += path.length) <= 1000000)
        let last = 0
        item[key] = path.map((p) => {
          requireValid(Array.isArray(p) && p.length === 3 && within(p[0], W) && within(p[1], H))
          requireValid(isDrop ? within(p[2], v.time - a.t + 1e-6) && p[2] >= last : within(p[2], 1))
          last = p[2]
          return [...p]
        })
      }
    }
    end = endOf(item)
    requireValid(end <= v.time + 1e-6)
    return item
  })
  return { format, version, id: v.id, size: [W, H], palette, time: v.time, actions }
}

// The wall clock is a session detail. An exported file only contains paper time.
export class History {
  constructor(study = fresh(), clock = () => Date.now() / 1000) {
    this.clock = clock
    this.load(study)
  }
  load(study) {
    this.study = study
    this.rebase(study.time)
    this.repeat = null
  }
  rebase(t) {
    this.origin = this.clock() - t
    this.floor = t
  }
  now() {
    return (this.floor = Math.max(this.floor, this.clock() - this.origin))
  }
  snapshot() {
    return { ...this.study, actions: [...this.study.actions], time: this.now() }
  }
  undo() {
    const a = this.study.actions.pop()
    if (!a) return
    this.rebase(a.t)
    this.repeat = a.kind === 'fold' ? a : null
    return a
  }
  commit(event) {
    const previous = this.study.actions.at(-1)
    const action = { ...event, t: Math.max(event.t ?? this.now(), previous ? endOf(previous) : 0) }
    const old = this.repeat
    this.repeat = null
    if (action.kind === 'fold' && old) {
      action.seed = old.seed
      if (
        !old.pressure &&
        !old.rub?.length &&
        !action.pressure &&
        !action.rub?.length &&
        action.t - old.t <= 1
      ) {
        action.t = old.t
      }
    }
    if (action.kind !== 'dry') action.seed ??= seed()
    this.floor = Math.max(this.floor, endOf(action))
    this.study.actions.push(action)
    return action
  }
}

// A real editable study. The same renderer, history and export path serve
// the sample and every user-created print.
export function sample() {
  const study = fresh()
  const dots = [
    [4, 484, 293, 612],
    [1, 307, 393, 233],
    [2, 513, 519, 615],
  ]
  study.actions = dots.map(([ink, x, y, seed], i) => ({ kind: 'drop', x, y, ink, t: i * 0.35, seed }))
  study.actions.push({ kind: 'fold', t: 3, seed: 144, pressure: 0, rub: [] })
  study.time = 22
  return study
}

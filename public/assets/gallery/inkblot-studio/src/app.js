import {
  W,
  H,
  HALF,
  paletteInfo,
  paletteKey,
  deposits,
  clamp,
  inkColor,
  normalizeHex,
  rgb,
} from './core/paper.js'
import { createPaletteMenu } from './palettes.js'
import { fresh, History, readStudy, sample, uniqueSeed } from './core/study.js'

const el = (id) => document.getElementById(id)
const ctx = (id) => el(id).getContext('2d')
const art = el('art'),
  paper = el('paper'),
  fold = el('foldBtn'),
  tray = el('tray')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const fileInput = el('openFile')
const customBtn = el('customBtn'),
  customPanel = el('customPanel'),
  hexInput = el('hexInput')
const history = new History(sample())
const cursor = { x: 475, y: 400 }
let ink = 0,
  preview = true,
  dirty = false,
  deadline = 0,
  revision = 0,
  shown = -1,
  gesture = null
let presenting = false,
  exporting = false,
  reading = false,
  toastTimer,
  shineActive = false
let queued = [],
  restoring = null

function say(text, delay = 2600) {
  clearTimeout(toastTimer)
  el('toast').textContent = text
  el('toast').hidden = false
  toastTimer = setTimeout(() => (el('toast').hidden = true), delay)
}

function instruction(text) {
  if (el('guide').textContent !== text) el('guide').textContent = text
}

function update() {
  const actions = history.study.actions
  const blank = !actions.length
  const left = Math.max(0, deadline - history.now())
  const ready = shown === revision
  const busy = presenting || reading
  for (const id of [
    'newBtn',
    'saveBtn',
    'openBtn',
    'exportBtn',
    'helpBtn',
    'undoBtn',
    'dryBtn',
    'customBtn',
    'palettes',
    'files',
  ]) {
    el(id).disabled = busy
  }
  el('undoBtn').disabled = busy || blank
  el('openBtn').disabled = el('newBtn').disabled = busy || exporting
  el('dryBtn').disabled = busy || !ready || !left
  el('exportBtn').disabled = busy || exporting || !ready || blank
  el('saveBtn').disabled = busy || blank
  if (!gesture || gesture.type !== 'fold') fold.disabled = busy || !ready || !left
  el('estimate').textContent =
    left > 60
      ? 'Dry in ~' + Math.round(left / 60) + ' min'
      : left
        ? 'Dry in ' + Math.ceil(left) + 's'
        : 'Dry'
  el('useSample').hidden = !preview || busy || !!gesture
  if (busy || gesture) return
  if (preview) instruction('Tap or drag to start your own')
  else if (blank) instruction('Tap to drop ink or drag to leave a trail')
  else if (!left && ready) instruction('Ink is dry. Add a drop to make another impression.')
  else if (actions.at(-1)?.kind === 'fold') instruction('Add ink and fold again while the print is wet')
  else instruction('Tap Fold to reveal or hold to press')
}

function touch() {
  preview = false
  dirty = true
  el('useSample').hidden = true
}

function makeWorker() {
  if (typeof INK_WORKER === 'undefined') return new Worker('./src/worker.js', { type: 'module' })
  const url = URL.createObjectURL(new Blob([INK_WORKER], { type: 'text/javascript' }))
  const w = new Worker(url)
  URL.revokeObjectURL(url)
  return w
}

let worker = makeWorker(),
  opening = null
const pending = new Map()
function draw() {
  const id = ++revision
  const done = new Promise((resolve) => pending.set(id, resolve))
  worker.postMessage({ kind: 'draw', doc: history.study, id, time: history.now() })
  update()
  return done
}
function put(id, data) {
  ctx(id).putImageData(new ImageData(data, W, H), 0, 0)
}
function onFrame({ data }) {
  const { kind, id, pixels, shine } = data
  if (kind === 'png') {
    finishExport(pixels)
    return
  }
  if (kind === 'error') {
    exporting = false
    pending.get(id)?.(false)
    pending.delete(id)
    say('The print could not be rendered. ' + data.reason, 5000)
    update()
    return
  }
  if (kind === 'draw') {
    if (id >= shown) {
      put('art', pixels)
      put('sheen', shine)
      deadline = data.deadline
      shineActive = deadline > history.now()
      shown = id
      queued = queued.filter((q) => q.id > id)
      if (!queued.some((q) => q.hide) && !gesture?.first) {
        art.style.opacity = ''
        el('sheen').style.opacity = ''
      }
      paintDraft()
      update()
    }
    pending.get(id)?.(true)
    pending.delete(id)
  } else if (kind === 'shine' && id === shown) put('sheen', shine)
}
function onWorkerError(e) {
  for (const resolve of pending.values()) resolve(false)
  pending.clear()
  say('Could not start the ink renderer. Reload to try again.', 8000)
  console.error(e)
}
worker.onmessage = onFrame
worker.onerror = onWorkerError
const tick = setInterval(() => {
  if (document.hidden || presenting || reading || gesture || shown !== revision) return
  if (shineActive) {
    const time = history.now()
    worker.postMessage({ kind: 'shine', id: revision, time })
    shineActive = time < deadline
    update()
  }
}, 1000)
window.addEventListener('pagehide', (e) => {
  if (e.persisted) return
  clearInterval(tick)
  worker.terminate()
  opening?.terminate()
})

const lastWell = new Map()
function setInk(i) {
  ink = i
  const palette = history.study.palette
  if (typeof ink === 'number') lastWell.set(paletteKey(palette), ink)
  document.documentElement.style.setProperty('--accent', inkColor(ink, palette))
  for (const btn of el('wells').children)
    btn.setAttribute('aria-pressed', String(btn.dataset.ink === String(ink)))
}
function showWells(ref) {
  const p = paletteInfo(ref)
  const buttons = p.colors.map((hue, i) => {
    const name = p.wells?.[i][0] ?? 'Color ' + (i + 1)
    const b = document.createElement('button')
    b.className = 'well'
    b.dataset.ink = i
    b.style.setProperty('--hue', hue)
    b.title = name + ' · ' + hue + ' · select or drag onto paper'
    b.setAttribute('aria-label', p.wells ? name + ' ink' : name + ' ink ' + hue)
    b.append(document.createElement('i'))
    b.addEventListener('pointerdown', (e) => beginInk(e, i))
    b.addEventListener('click', (e) => {
      if (!e.detail && !presenting && !reading) setInk(i)
    })
    return b
  })
  el('wells').replaceChildren(...buttons, customBtn)
  setInk(lastWell.get(paletteKey(ref)) ?? (p.method === 'mono' ? p.colors.length - 1 : 0))
}

function previewHex() {
  const hex = normalizeHex(hexInput.value)
  el('hexPreview').style.backgroundColor = hex ?? 'transparent'
  hexInput.setAttribute('aria-invalid', String(!hex))
  el('useInk').disabled = !hex
  return hex
}
function chooseCustom(hex) {
  customBtn.dataset.ink = hex
  customBtn.style.setProperty('--hue', hex)
  const [r, g, b] = rgb(hex)
  customBtn.style.color = r * 0.299 + g * 0.587 + b * 0.114 > 148 ? '#171614' : '#fff'
  customBtn.title = hex + ' · tap to edit or drag onto paper'
  customBtn.setAttribute('aria-label', 'Custom ink color ' + hex)
  setInk(hex)
  toggleCustom(false)
  customBtn.focus({ preventScroll: true })
}
function showRecentInks() {
  const recent = el('recentInks')
  recent.replaceChildren()
  const colors = new Set()
  const actions = history.study.actions
  for (let i = actions.length - 1; i >= 0 && colors.size < 6; i--) {
    const hex = actions[i].ink
    if (typeof hex === 'string') colors.add(hex)
  }
  recent.hidden = !colors.size
  for (const hex of colors) {
    const b = document.createElement('button')
    b.type = 'button'
    b.title = hex
    b.setAttribute('aria-label', 'Use ' + hex)
    b.style.setProperty('--hue', hex)
    b.onclick = () => chooseCustom(hex)
    recent.append(b)
  }
}
function toggleCustom(show) {
  customPanel.hidden = !show
  customBtn.setAttribute('aria-expanded', String(show))
  if (!show) return
  toggleFiles(false)
  togglePalette(false)
  hexInput.value = customBtn.dataset.ink ?? inkColor(ink, history.study.palette)
  previewHex()
  showRecentInks()
  hexInput.focus()
  hexInput.select()
}
hexInput.oninput = previewHex
customPanel.onsubmit = (e) => {
  e.preventDefault()
  const hex = previewHex()
  if (hex) chooseCustom(hex)
}
el('closeCustom').onclick = () => {
  toggleCustom(false)
  customBtn.focus({ preventScroll: true })
}
customBtn.onpointerdown = (e) => {
  if (customBtn.dataset.ink) beginInk(e, customBtn.dataset.ink)
}
customBtn.onclick = (e) => {
  // Once this well is filled, pointerup distinguishes taps from drags.
  if (!e.detail || !customBtn.dataset.ink) toggleCustom(customPanel.hidden)
}
document.addEventListener('focusin', (e) => {
  if (!customPanel.hidden && !customPanel.contains(e.target) && e.target !== customBtn)
    toggleCustom(false)
})

function setPalette(ref) {
  history.study.palette = ref
  showWells(ref)
  const p = paletteInfo(ref)
  el('palettes').title = 'Palette · ' + p.name
  el('palettes').setAttribute('aria-label', 'Palettes, ' + p.name)
  el('palettes').classList.toggle('colored', ref !== 0)
  el('palettes').style.setProperty('--swatch', p.colors[1])
}
function togglePalette(show) {
  el('choices').hidden = !show
  el('palettes').setAttribute('aria-expanded', String(show))
  if (show) paletteMenu.show()
}
function toggleFiles(show) {
  el('fileActions').classList.toggle('popup', show)
  el('files').setAttribute('aria-expanded', String(show))
}
function closeMenus() {
  toggleCustom(false)
  togglePalette(false)
  toggleFiles(false)
}
const paletteMenu = createPaletteMenu({
  current: () => history.study.palette,
  close: closeMenus,
  notify: say,
  choose(ref) {
    if (paletteKey(history.study.palette) !== paletteKey(ref)) {
      setPalette(ref)
      if (!preview) dirty = true
      draw()
    }
    togglePalette(false)
    el('palettes').focus({ preventScroll: true })
  },
})
setPalette(0)
el('palettes').onclick = () => togglePalette(el('choices').hidden)
el('closePalette').onclick = () => togglePalette(false)
el('files').onclick = () => toggleFiles(!el('fileActions').classList.contains('popup'))
el('helpBtn').onclick = () => {
  closeMenus()
  el('helpPanel').showModal()
}
el('helpPanel').querySelector('button').onclick = () => el('helpPanel').close()
el('useSample').onclick = () => {
  preview = false
  update()
}
document.addEventListener(
  'pointerdown',
  (e) => {
    const menuOpen =
      !customPanel.hidden || !el('choices').hidden || el('fileActions').classList.contains('popup')
    if (!customPanel.contains(e.target) && !customBtn.contains(e.target)) toggleCustom(false)
    if (!el('choices').contains(e.target) && !el('palettes').contains(e.target)) togglePalette(false)
    if (!e.target.closest('nav')) toggleFiles(false)
    if (menuOpen && e.target === art) {
      e.preventDefault()
      e.stopPropagation()
    }
  },
  true,
)

function position(e, rect = paper.getBoundingClientRect()) {
  const u = (e.clientX - rect.left) / rect.width,
    v = (e.clientY - rect.top) / rect.height
  return { x: clamp(u) * W, y: clamp(v) * H, inside: u >= 0 && v >= 0 && u <= 1 && v <= 1 }
}
function hideSample(hide) {
  art.style.opacity = el('sheen').style.opacity = hide ? '0' : ''
}

// A lightweight preview follows the pointer while the paper is rendering.
function paintDraft() {
  const c = ctx('draft')
  c.clearRect(0, 0, W, H)
  const g = gesture
  const items = g?.type === 'drop' ? [...queued, g] : queued
  for (const q of items) {
    const color = inkColor(q.action.ink, q.action.palette)
    const animation = reduce.matches ? 1 : clamp((performance.now() - q.started) / 145)
    const d = animation === 1 ? 1 : 1 - (1 - animation) ** 3
    const marks = deposits(q.action)
    const origin = marks[0]
    c.fillStyle = color
    c.beginPath()
    for (const m of marks) {
      const x = q.action.path.length ? m.x : origin.x + (m.x - origin.x) * d
      const y = q.action.path.length ? m.y : origin.y + (m.y - origin.y) * d
      const r = m.r * (0.74 + 0.26 * d + 0.18 * Math.sin(Math.PI * d))
      c.moveTo(x + r, y)
      c.arc(x, y, r, 0, Math.PI * 2)
    }
    c.fill()
    for (const m of marks) {
      if (m.r < 8 || m.thread) continue
      c.beginPath()
      c.arc(m.x, m.y, m.r * 0.73, 3.5, 4.45)
      c.strokeStyle = '#ffffff8c'
      c.lineWidth = m.r * 0.086
      c.lineCap = 'round'
      c.stroke()
    }
  }
  if (!reduce.matches && items.some((q) => !q.action.path.length && performance.now() - q.started < 145))
    scheduleDraft()
}
let frame = 0
function scheduleDraft() {
  if (!frame)
    frame = requestAnimationFrame(() => {
      frame = 0
      paintDraft()
    })
}

function acceptInput(e) {
  return !gesture && !presenting && !reading && e.isPrimary && e.button === 0
}
function makeDrop(x, y, ink) {
  const palette = history.study.palette
  return { kind: 'drop', ink, palette, x, y, path: [], seed: uniqueSeed(), t: history.now() }
}
function beginInk(e, well) {
  if (!acceptInput(e)) return
  e.preventDefault()
  el('aim').hidden = true
  e.currentTarget.setPointerCapture(e.pointerId)
  const { x, y } = position(e)
  const isWell = well !== undefined
  if (isWell && typeof well === 'number') setInk(well)
  gesture = {
    type: isWell ? 'well' : 'drop',
    pid: e.pointerId,
    started: performance.now(),
    startX: e.clientX,
    startY: e.clientY,
    first: preview && !isWell,
    action: makeDrop(x, y, well ?? ink),
    distance: 0,
  }
  if (gesture.first) hideSample(true)
  el('useSample').hidden = true
  if (!isWell) {
    paintDraft()
    instruction('Drag to pull the ink across the paper')
  }
}
art.addEventListener('pointerdown', beginInk)
function samplePath(g, e) {
  const { x, y } = position(e)
  const a = g.action,
    prev = a.path.at(-1),
    dx = x - (prev?.[0] ?? a.x),
    dy = y - (prev?.[1] ?? a.y)
  const d = Math.hypot(dx, dy)
  if (
    (!a.path.length && Math.hypot(g.startX - e.clientX, g.startY - e.clientY) < 4) ||
    d < 1.6 ||
    g.distance >= 600
  )
    return
  g.distance += d
  a.path.push([x, y, Math.max(0, history.now() - a.t)])
  if (g.distance > 580) instruction('Lift to take another drop')
}
function commitDrop(g) {
  if (preview) {
    const time = Math.max(0, history.now() - g.action.t),
      doc = fresh()
    doc.palette = history.study.palette
    doc.time = time
    history.load(doc)
    g.action.t = 0
    hideSample(true)
    g.hide = true
  }
  touch()
  history.commit(g.action)
  g.id = revision + 1
  queued.push(g)
  draw()
  paintDraft()
}

function snapshotLeaf() {
  for (const name of ['pageFront', 'reverse']) {
    const c = ctx(name)
    c.drawImage(art, HALF, 0, HALF, H, 0, 0, HALF, H)
    c.drawImage(el('sheen'), HALF, 0, HALF, H, 0, 0, HALF, H)
  }
  const reverse = ctx('reverse')
  reverse.save()
  reverse.globalAlpha = 0.65
  reverse.globalCompositeOperation = 'multiply'
  reverse.translate(HALF, 0)
  reverse.scale(-1, 1)
  reverse.drawImage(art, 0, 0, HALF, H, 0, 0, HALF, H)
  reverse.restore()
  ctx('pressure').clearRect(0, 0, HALF, H)
}
function startFold(e) {
  if (fold.disabled || presenting || gesture || reading) return
  if (e) {
    if (!acceptInput(e)) return
    e.preventDefault()
    fold.setPointerCapture(e.pointerId)
  }
  closeMenus()
  el('aim').hidden = true
  const { left, top, width, height } = paper.getBoundingClientRect()
  const target = { left: left + width * 0.25, top, width, height }
  const g = (gesture = {
    type: 'fold',
    pid: e?.pointerId ?? -1,
    time: history.now(),
    started: performance.now(),
    rub: [],
    target,
    duration: reduce.matches ? 0 : 420,
  })
  snapshotLeaf()
  presenting = true
  update()
  tray.classList.add('busy')
  paper.classList.add('folding')
  paper.getBoundingClientRect()
  paper.classList.add('closed')
  instruction('Hold for pressure or slide onto the folded paper to rub')
  function pressing() {
    if (gesture !== g) return
    const p = force(g)
    fold.style.setProperty('--force', p * 100 + '%')
    if (p > 0) {
      el('foldLabel').textContent = 'Press'
      if (!g.rub.length) instruction('Rub the folded paper, then release to reveal')
    }
    requestAnimationFrame(pressing)
  }
  pressing()
}
const force = (g) => clamp((performance.now() - g.started - 260) / 1550)
function rub(g, e) {
  // Aim at the closed sheet even when a quick stroke beats the animation.
  const { x, y, inside } = position(e, g.target)
  if (!inside || x > HALF || g.rub.length >= 1024) return
  const last = g.rub.at(-1)
  if (last && Math.hypot(x - last[0], y - last[1]) < 9) return
  const p = e.pointerType === 'pen' ? clamp(e.pressure) : 0.64
  const steps = last ? Math.min(42, Math.ceil(Math.hypot(x - last[0], y - last[1]) / 22)) : 1
  const c = ctx('pressure')
  for (let j = 1; j <= steps; j++) {
    const a = last ? last[0] + ((x - last[0]) * j) / steps : x,
      b = last ? last[1] + ((y - last[1]) * j) / steps : y
    g.rub.push([a, b, p])
    const gradient = c.createRadialGradient(a, b, 2, a, b, 88)
    gradient.addColorStop(0, '#70442916')
    gradient.addColorStop(1, '#86604900')
    c.fillStyle = gradient
    c.fillRect(a - 88, b - 88, 176, 176)
  }
  instruction('Release to reveal your impression')
}
async function openPaper(g) {
  const c = ctx('pageFront')
  c.drawImage(art, HALF, 0, HALF, H, 0, 0, HALF, H)
  c.drawImage(el('sheen'), HALF, 0, HALF, H, 0, 0, HALF, H)
  paper.classList.remove('closed')
  await sleep(g.duration + 24)
  paper.classList.remove('folding')
  tray.classList.remove('busy')
  presenting = false
  fold.style.removeProperty('--force')
  el('foldLabel').textContent = 'Fold'
  update()
}
async function finishFold(g) {
  const pressure = force(g)
  const elapsed = performance.now() - g.started
  instruction('Pressing the ink…')
  await sleep(Math.max(0, g.duration - elapsed))
  touch()
  history.commit({ kind: 'fold', t: g.time, pressure, rub: g.rub })
  await Promise.all([draw(), sleep(g.duration ? 130 : 0)])
  await openPaper(g)
}

fold.addEventListener('pointerdown', startFold)
function tapFold() {
  startFold()
  if (gesture?.type === 'fold' && gesture.pid === -1) {
    const g = gesture
    gesture = null
    finishFold(g)
  }
}
fold.addEventListener('click', (e) => {
  if (!e.detail) tapFold()
})
document.addEventListener('pointermove', (e) => {
  const g = gesture
  if (!g || g.pid !== e.pointerId) return
  if (g.type === 'well') {
    if (!g.moved && Math.hypot(g.startX - e.clientX, g.startY - e.clientY) > 4) {
      g.moved = true
      toggleCustom(false)
      setInk(g.action.ink)
    }
    if (!g.moved) return
    el('bead').hidden = false
    el('bead').style.transform = 'translate(' + (e.clientX - 17) + 'px,' + (e.clientY - 17) + 'px)'
    instruction('Release on the paper to drop ink')
  } else if (g.type === 'fold') rub(g, e)
  else {
    const samples = e.getCoalescedEvents?.()
    if (samples?.length) for (const v of samples) samplePath(g, v)
    else samplePath(g, e)
    scheduleDraft()
  }
})
document.addEventListener('pointerup', (e) => {
  const g = gesture
  if (!g || g.pid !== e.pointerId) return
  gesture = null
  if (g.type === 'well') {
    el('bead').hidden = true
    const { x, y, inside } = position(e)
    if (inside) commitDrop({ action: makeDrop(x, y, g.action.ink), started: performance.now() })
    else if (!g.moved) {
      if (typeof g.action.ink === 'string') toggleCustom(customPanel.hidden)
      else {
        const p = paletteInfo(g.action.palette)
        say((p.wells?.[g.action.ink][0] ?? p.colors[g.action.ink]) + ' ink', 1100)
      }
    }
    update()
  } else if (g.type === 'fold') {
    rub(g, e)
    finishFold(g)
  } else {
    samplePath(g, e)
    commitDrop(g)
  }
})
function cancelGesture(e) {
  const g = gesture
  if (!g || (e?.pointerId != null && e.pointerId !== g.pid)) return
  gesture = null
  el('bead').hidden = true
  if (g.type === 'fold') {
    openPaper(g)
    return
  }
  if (g.first) hideSample(false)
  paintDraft()
  update()
}
document.addEventListener('pointercancel', cancelGesture)
document.addEventListener('lostpointercapture', cancelGesture)
window.addEventListener('blur', () => cancelGesture())

function undo() {
  if (gesture || presenting || reading || !history.undo()) return
  el('toast').hidden = true
  touch()
  draw()
}
el('undoBtn').onclick = undo
el('dryBtn').onclick = () => {
  if (gesture) return
  touch()
  history.commit({ kind: 'dry' })
  draw()
  say('Ink set. Undo restores its moisture.')
}

function download(blob, filename) {
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
function filename(ext) {
  return 'Inkblot-' + new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-') + ext
}
function saveProject() {
  const source = JSON.stringify(history.snapshot())
  download(new Blob([source], { type: 'application/octet-stream' }), filename('.inkblot'))
  dirty = false
  say('Project downloaded with its Undo history')
}
el('saveBtn').onclick = () => {
  closeMenus()
  if (!gesture) saveProject()
}
el('exportBtn').onclick = () => {
  if (gesture || exporting) return
  exporting = true
  update()
  say('Preparing a 3600 × 2400 print…', 8000)
  worker.postMessage({ kind: 'png', id: revision, time: history.now() })
}
function finishExport(pixels) {
  const output = document.createElement('canvas')
  output.width = W * 3
  output.height = H * 3
  try {
    output.getContext('2d').putImageData(new ImageData(pixels, output.width, output.height), 0, 0)
    output.toBlob((blob) => {
      if (blob) {
        download(blob, filename('.png'))
        say('PNG downloaded · 3600 × 2400')
      } else say('Could not create a PNG on this device.')
      output.width = 0
      exporting = false
      update()
    }, 'image/png')
  } catch {
    exporting = false
    update()
    say('Could not create a PNG on this device.')
  }
}

const confirmPanel = el('confirmPanel')
function replace(doc) {
  closeMenus()
  if (gesture || reading || presenting || exporting) return
  if (!dirty || !history.study.actions.length) load(doc)
  else {
    restoring = doc
    el('confirmTitle').textContent = doc ? 'Open this project?' : 'Start a new sheet?'
    el('confirmText').textContent =
      'The current print has unsaved changes. Save it first to keep the ink and its history.'
    confirmPanel.showModal()
  }
}
// Reconstruct in isolation. Neither malformed files nor a cancelled replay
// should replace the live sheet, reset its history, or stop its clock.
function stopOpen(message) {
  if (!opening) return
  opening.terminate()
  opening = null
  reading = false
  el('stopOpen').hidden = true
  update()
  if (message) say(message, 4200)
}
el('stopOpen').onclick = () => stopOpen()
function load(doc) {
  restoring = null
  if (!doc) {
    history.load(fresh())
    paletteMenu.openProject(history.study)
    preview = dirty = false
    setPalette(0)
    draw()
    return
  }
  const trial = makeWorker()
  reading = true
  opening = trial
  el('stopOpen').hidden = false
  instruction('Opening your project…')
  update()
  trial.onerror = () => {
    if (opening === trial) stopOpen('Could not open this project. Your sheet is unchanged.')
  }
  trial.onmessage = (event) => {
    if (opening !== trial) return
    if (event.data.kind !== 'draw') {
      stopOpen('This project could not be opened. Your sheet is unchanged.')
      return
    }
    worker.terminate()
    for (const resolve of pending.values()) resolve(false)
    pending.clear()
    queued = []
    worker = trial
    worker.onmessage = onFrame
    worker.onerror = onWorkerError
    revision = event.data.id
    opening = null
    reading = dirty = preview = false
    el('stopOpen').hidden = true
    history.load(doc)
    paletteMenu.openProject(doc)
    setPalette(doc.palette)
    onFrame(event)
    say('Project opened')
  }
  trial.postMessage({ kind: 'draw', doc, id: revision + 1, time: doc.time })
}
el('cancel').onclick = () => confirmPanel.close()
el('discard').onclick = () => {
  confirmPanel.close()
  load(restoring)
}
el('keep').onclick = () => {
  saveProject()
  confirmPanel.close()
  load(restoring)
}
el('newBtn').onclick = () => replace(null)
el('openBtn').onclick = () => {
  closeMenus()
  fileInput.click()
}
async function openFile(file) {
  if (!file || document.querySelector('dialog[open]')) return
  el('toast').hidden = true
  if (file.size > 32 * 1024 * 1024) {
    say('Please choose a project smaller than 32 MB.')
    return
  }
  try {
    replace(readStudy(await file.text()))
  } catch (e) {
    say(e.message, 4800)
  }
}
fileInput.onchange = () => {
  openFile(fileInput.files[0])
  fileInput.value = ''
}
window.addEventListener('dragover', (e) => {
  if (e.dataTransfer.types.includes('Files')) e.preventDefault()
})
window.addEventListener('drop', (e) => {
  e.preventDefault()
  openFile(e.dataTransfer.files[0])
})

function aim() {
  el('aim').hidden = false
  el('aim').style.left = (100 * cursor.x) / W + '%'
  el('aim').style.top = (100 * cursor.y) / H + '%'
}
art.addEventListener('focus', () => {
  if (art.matches(':focus-visible')) aim()
})
art.addEventListener('blur', () => {
  el('aim').hidden = true
})
document.addEventListener('keydown', (e) => {
  if (document.querySelector('dialog[open]')) return
  if (e.key === 'Escape') {
    if (!customPanel.hidden) customBtn.focus({ preventScroll: true })
    stopOpen()
    cancelGesture()
    closeMenus()
    return
  }
  if (presenting || gesture || reading || customPanel.contains(e.target)) return
  const key = e.key.toLowerCase()
  if (e.ctrlKey || e.metaKey) {
    if (key === 'z') {
      e.preventDefault()
      undo()
    } else if (key === 's' || key === 'o') {
      e.preventDefault()
      el(key === 's' ? 'saveBtn' : 'openBtn').click()
    }
    return
  }
  if (e.altKey) return
  if (key === 'f' && !e.repeat) {
    e.preventDefault()
    tapFold()
    return
  }
  if (e.target === art) {
    if (key.startsWith('arrow')) {
      e.preventDefault()
      const step = e.shiftKey ? 35 : 7
      cursor.x = clamp(cursor.x + step * ((key === 'arrowright') - (key === 'arrowleft')), 0, W)
      cursor.y = clamp(cursor.y + step * ((key === 'arrowdown') - (key === 'arrowup')), 0, H)
      aim()
    } else if ((key === ' ' || key === 'enter') && !e.repeat) {
      e.preventDefault()
      commitDrop({ action: makeDrop(cursor.x, cursor.y, ink), started: performance.now() })
    }
  }
})
window.addEventListener('beforeunload', (e) => {
  if (dirty && history.study.actions.length) {
    e.preventDefault()
    e.returnValue = true
  }
})
const gallery = new URLSearchParams(location.hash.slice(1))
if (gallery.has('gallery')) {
  try {
    const doc = readStudy(gallery.get('gallery'))
    const elapsed = (Date.now() - Number(gallery.get('at'))) / 1000
    if (gallery.has('at') && Number.isFinite(elapsed))
      doc.time = Math.min(1e10, doc.time + Math.max(0, elapsed))
    history.load(doc)
    preview = false
    paletteMenu.openProject(doc)
    setPalette(doc.palette)
    const well = Number(gallery.get('ink'))
    if (Number.isInteger(well) && paletteInfo(doc.palette).colors[well]) setInk(well)
  } catch {
    say('Could not open the gallery print. Showing the sample instead.', 5000)
  }
}
draw()

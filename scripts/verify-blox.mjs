// Run against the Pages export with Chrome installed.
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { chromium } from 'playwright-core'
import { applyEdits, MAX_GRID, PALETTES, paintLayer, starter, validate } from '../public/assets/gallery/blox-studio/painting.js'

const light = JSON.parse(await readFile('public/assets/gallery/blox-studio/first-light.blox.json', 'utf8'))
const dark = starter(true)
assert.deepEqual(starter(), light)
assert(validate(dark))
assert.deepEqual(dark, { ...light, solid: '#000000', ops: light.ops.map(op =>
  op.kind === 'wash' && op.color === 0 ? { ...op, color: '#041a23' } : op) })
assert.equal(PALETTES[light.palette].ink[0], '#ffdae9')

// Every painted block must stay in its original cell inside the added paper.
const colors = PALETTES[light.palette]
const originalGrid = paintLayer(light.ops, light.grid, colors)
for (const grid of [25, 43, 55, MAX_GRID]) {
  const extended = applyEdits(light, { ...light, ops: [] }, grid)
  assert(validate(extended))
  const pixels = paintLayer(extended.ops, grid, colors)
  const pad = (grid - light.grid) / 2
  for (let y = 0; y < light.grid; y++) {
    const offset = ((y + pad) * grid + pad) * 4
    assert.deepEqual(pixels.slice(offset, offset + light.grid * 4), originalGrid.slice(y * light.grid * 4, (y + 1) * light.grid * 4))
  }
}

const base = process.argv[2] || 'http://127.0.0.1:8788'
const qa = await mkdtemp(join(tmpdir(), 'blox-qa-'))
console.log('Screenshots in ' + qa)
const desktop = { width: 1440, height: 960 }
const phone = { width: 390, height: 844 }
const browser = await chromium.launch({ channel: 'chrome' })
const context = await browser.newContext({ viewport: desktop, colorScheme: 'light', reducedMotion: 'reduce' })
context.setDefaultTimeout(13000)
const errors = []
context.on('page', p => p.on('pageerror', e => errors.push(e.message)))
const page = await context.newPage()
const button = (root, name) => root.getByRole('button', { name, exact: true })
const art = root => root.locator('[data-render-state=ready] canvas')
const shot = (name, p = page) => p.screenshot({ path: join(qa, name + '.png'), fullPage: !name.endsWith('-dialog') })
async function galleryEdits(root) {
  const href = await root.getByRole('link', { name: 'Open full studio' }).getAttribute('href')
  const params = new URLSearchParams(new URL(href, base).hash.slice(1))
  return JSON.parse(params.get('gallery') || 'null')
}
const image = root => art(root).evaluate(async el => {
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  return el.toDataURL('image/webp', .65)
})

async function centered(canvas, viewport) {
  const [dx, dy, ratio, sizeError] = await canvas.evaluate(async (el, {selector, grid}) => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const area = el.closest(selector).getBoundingClientRect(), b = el.getBoundingClientRect()
    const cell = Math.min(area.width, area.height) / grid
    const extra = el.closest('[data-embedded=true]') ? Math.ceil(Math.abs(area.width - area.height) / (2 * cell)) : 0
    return [(b.left + b.right - area.left - area.right) / 2, (b.top + b.bottom - area.top - area.bottom) / 2,
      b.width / b.height, Math.abs(b.width - cell * (grid + 2 * extra))]
  }, {selector: viewport, grid: light.grid})
  assert(Math.abs(dx) < 1 && Math.abs(dy) < 1 && ratio === 1, `Canvas offset ${dx}, ${dy} and ratio ${ratio} in ${viewport}`)
  if (viewport === '[data-render-state]') assert(sizeError < 1, 'the full original grid fits the short edge')
}

async function stroke(root) {
  const el = art(root)
  const surface = root === page ? el : root.locator('[data-render-state=ready]')
  await surface.scrollIntoViewIfNeeded()
  const b = await surface.boundingBox()
  const x = b.x + 10, y = b.y + 10
  const before = await image(root)
  await page.mouse.move(x, y)
  if (root !== page) {
    const ring = await root.locator('[data-render-state] div[aria-hidden] span').boundingBox()
    assert(Math.abs(ring.x + ring.width / 2 - x) < 1 && Math.abs(ring.y + ring.height / 2 - y) < 1,
      'brush follows the pointer into the extended area')
    assert(Math.abs(ring.width - 5 * Math.min(b.width, b.height) / light.grid) < 1, 'brush size stays at five original cells')
  }
  await page.mouse.down()
  await page.mouse.move(b.x + b.width - 10, b.y + b.height - 10, { steps: 12 })
  await page.mouse.up()
  assert(before !== await image(root), 'The stroke changed the painting')
  assert(await button(root, 'Undo').isEnabled())
  const painting = await el.boundingBox()
  return [(x - painting.x) / painting.width, (y - painting.y) / painting.height]
}

async function exportProject(editor) {
  await button(editor, 'Export').click()
  const [file] = await Promise.all([editor.waitForEvent('download'), editor.getByRole('button', { name: /Editable project/ }).click()])
  return JSON.parse(await readFile(await file.path(), 'utf8'))
}

async function studio(root, expected, name) {
  const [editor] = await Promise.all([page.waitForEvent('popup'), root.getByRole('link', { name: 'Open full studio' }).click()])
  try {
    // A popup inherits the context preference, not the opener's emulation.
    await editor.emulateMedia({ colorScheme: expected.solid === '#000000' ? 'dark' : 'light' })
    await editor.waitForFunction(solid => {
      const c = document.querySelector('#canvas')
      return c?.width > 300 && (c.getContext('2d').getImageData(4,4,1,1).data[0] < 50) === (solid === '#000000')
    }, expected.solid)
    assert(isDeepStrictEqual(await exportProject(editor), expected), 'Export matches the playground painting')
    assert.equal(await editor.locator('#gridSize').inputValue(), String(expected.grid))
    await centered(editor.locator('#canvas'), '#viewport')
    await centered(editor.locator('#canvas'), '#workspace')
    await button(editor, 'Show grid').click()
    assert(await editor.locator('#guide').isVisible())
    await button(editor, 'Hide grid').click()
    await shot(name + '-studio', editor)
    await editor.setViewportSize(phone)
    await centered(editor.locator('#canvas'), '#viewport')
    await shot(name + '-studio-phone', editor)
    await editor.setViewportSize(desktop)
    await centered(editor.locator('#canvas'), '#workspace')
    await button(editor, 'Remix').click()
    assert.notDeepEqual((await exportProject(editor)).ops, expected.ops)
    await button(editor, 'Undo').click()
    assert.deepEqual(await exportProject(editor), expected)
  } finally { await editor.close() }
}

try {
  await page.goto(base + '/gallery/blox')
  await centered(art(page), '[data-render-state]')
  const original = await image(page)
  await shot('light')
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.waitForFunction(() => document.querySelector('main canvas').getContext('2d').getImageData(4, 4, 1, 1).data[0] < 50)
  const night = await image(page)
  assert(night !== original)
  await shot('dark')
  await studio(page, dark, 'dark')
  for (const label of ['Brush', 'Wash', 'Frame', 'Block']) {
    await button(page, label).click()
    await stroke(page)
    await page.keyboard.press('Control+z')
    assert(night === await image(page), label + ' undone as one edit')
    assert.equal(await button(page, label).getAttribute('aria-pressed'), 'true')
  }
  await page.getByRole('combobox', { name: 'Palette' }).selectOption({ label: 'Aurora' })
  await page.emulateMedia({ colorScheme: 'light' })
  assert.equal(await page.locator('select option:checked').innerText(), 'Aurora')
  await page.locator('summary').click()
  await page.getByRole('slider', { name: 'Grain' }).press('End')
  await button(page, 'Clear').click()
  assert(await button(page, 'Clear').isDisabled())
  await stroke(page)
  await button(page, 'Reset').click()
  assert(await button(page, 'Undo').isDisabled())
  assert(original === await image(page), 'Reset restores unmodified First Light')
  await stroke(page)
  const mobile = await browser.newPage({ viewport: phone, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
  await mobile.goto(base + '/gallery/blox')
  await centered(art(mobile), '[data-render-state]')
  await shot('mobile', mobile)
  assert(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  const mobileStart = await image(mobile)
  await art(mobile).tap()
  assert(mobileStart !== await image(mobile))
  await button(mobile, 'Undo').tap()
  assert(mobileStart === await image(mobile))
  await mobile.goto(base + '/gallery?project=blox')
  const modal = mobile.locator('dialog[open] iframe').contentFrame()
  await modal.locator('[data-embedded=true]').waitFor()
  await centered(art(modal), '[data-render-state]')
  await shot('mobile-dialog', mobile)
  await modal.locator('[data-render-state=ready]').tap({ position: { x: 12, y: 12 } })
  assert(await button(modal, 'Undo').isEnabled())
  await mobile.close()
  console.log('Passed painting, Undo, Reset, theme changes, studio export, centering and mobile touch')

  for (const [route, name] of [['/gallery', 'grid'], ['/#home/gallery', 'home']]) {
    await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' })
    await page.goto(base + route)
    const card = name === 'grid'
      ? page.getByRole('list', { name: 'All gallery works' }).locator('a[href="/gallery/blox"]')
      : page.getByRole('region', { name: 'Gallery projects' }).locator('li:not([aria-hidden=true]) a[href="/gallery/blox"]')
    await card.scrollIntoViewIfNeeded()
    await card.locator('img').evaluate(el => el.decode())
    await card.hover()
    assert(await card.locator('video').evaluateAll(videos => videos.every(v => v.paused)))
    await card.click()
    const dialog = page.getByRole('dialog', { name: 'Blox', exact: true })
    const embed = dialog.locator('iframe').contentFrame()
    await embed.locator('[data-embedded=true]').waitFor()
    await centered(art(embed), '[data-render-state]')
    assert.equal(await galleryEdits(embed), null)
    await shot(name + '-dialog')
    await embed.locator('[data-render-state=ready]').click()
    const center = await galleryEdits(embed)
    assert.equal(center.grid ?? light.grid, light.grid, 'a central stroke keeps the original project size')
    assert(Math.abs(center.ops[0].radius * light.grid - 2.5) < .001)
    await button(embed, 'Undo').click()
    await button(dialog, 'Enter fullscreen').click()
    await centered(art(embed), '[data-render-state]')
    await page.keyboard.press('Escape')
    await button(dialog, 'Enter fullscreen').waitFor()
    const [x, y] = await stroke(embed)
    const edits = await galleryEdits(embed)
    assert(edits.grid > light.grid, 'the studio keeps strokes beyond the original edges')
    assert.equal(edits.ops.length, 1)
    assert.equal(edits.ops[0].kind, 'brush')
    const [sx, sy] = edits.ops[0].pts
    assert(Math.abs(x - sx) < .002 && Math.abs(y - sy) < .002, 'saved point matches the full painting')
    if (name === 'grid') {
      await page.setViewportSize({ width: 834, height: 1194 })
      const viewport = embed.locator('[data-render-state=ready]')
      await viewport.hover()
      const area = await viewport.boundingBox()
      const ring = await embed.locator('[data-render-state] div[aria-hidden] span').boundingBox()
      const span = (1 - 2 * sx) * edits.grid * ring.width / 5
      assert(span <= area.width + 1, 'the extended stroke stays in frame after rotating to portrait')
      assert.deepEqual(await galleryEdits(embed), edits, 'resizing leaves the painting intact')
      await shot('portrait-dialog')
      await page.setViewportSize(desktop)
    }
    await studio(embed, applyEdits(light, edits), name)
    await button(dialog, 'Close preview').click()
    await dialog.waitFor({ state: 'hidden' })
    assert(await card.evaluate(el => document.activeElement === el), 'Focus returns to Blox on ' + route)
    await card.evaluate(el => el.blur())
    await page.mouse.move(0, 0)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme })
      const slug = colorScheme === 'light' ? 'blox' : 'blox-dark'
      if (colorScheme === 'light') await card.hover()
      else await card.focus()
      await page.waitForFunction(({ el, slug }) => {
        const img = el.querySelector('img'), video = el.querySelector('video')
        return img?.naturalWidth && new URL(img.currentSrc).pathname.endsWith('/' + slug + '.webp') &&
          video && !video.paused && video.currentTime > .2 && video.duration === 7.5 &&
          new URL(video.currentSrc).pathname.endsWith('/' + slug + '.mp4') && Number(getComputedStyle(video).opacity) > .9
      }, { el: await card.elementHandle(), slug })
      await page.mouse.move(0, 0)
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(el => !el.querySelector('video') || el.querySelector('video').paused, await card.elementHandle())
    await shot(name + '-reduced')
    console.log('Passed dialog, studio handoff, focus return and themed hover and keyboard playback on ' + route)
  }
  assert.deepEqual(errors, [])
} catch (error) {
  await shot('failure').catch(() => {})
  console.error(errors)
  throw error
} finally { await browser.close() }

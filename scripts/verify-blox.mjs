// Run against the Pages export with Chrome installed.
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { chromium } from 'playwright-core'
import { PALETTES, starter, validate } from '../public/assets/gallery/blox-studio/painting.js'

const light = JSON.parse(await readFile('public/assets/gallery/blox-studio/first-light.blox.json', 'utf8'))
const dark = starter(true)
assert.deepEqual(starter(), light)
assert(validate(dark))
assert.deepEqual(dark, { ...light, solid: '#000000', ops: light.ops.map(op =>
  op.kind === 'wash' && op.color === 0 ? { ...op, color: '#041a23' } : op) })
assert.equal(PALETTES[light.palette].ink[0], '#ffdae9')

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
const shot = (name, p = page) => p.screenshot({ path: join(qa, name + '.png'), fullPage: true })
const image = root => art(root).evaluate(async el => {
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  return el.toDataURL('image/webp', .65)
})

async function centered(canvas, viewport) {
  const [dx, dy, ratio] = await canvas.evaluate(async (el, selector) => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const area = el.closest(selector).getBoundingClientRect(), b = el.getBoundingClientRect()
    return [(b.left + b.right - area.left - area.right) / 2, (b.top + b.bottom - area.top - area.bottom) / 2, b.width / b.height]
  }, viewport)
  assert(Math.abs(dx) < 1 && Math.abs(dy) < 1 && ratio === 1, `Canvas offset ${dx}, ${dy} and ratio ${ratio} in ${viewport}`)
}

async function stroke(root) {
  const el = art(root)
  await el.scrollIntoViewIfNeeded()
  const b = await el.boundingBox()
  const before = await image(root)
  await page.mouse.move(b.x + b.width * .13, b.y + b.height * .2)
  await page.mouse.down()
  await page.mouse.move(b.x + b.width * .78, b.y + b.height * .72, { steps: 12 })
  await page.mouse.up()
  assert(before !== await image(root), 'The stroke changed the painting')
  assert(await button(root, 'Undo').isEnabled())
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
    await shot(name + '-dialog')
    await button(dialog, 'Enter fullscreen').click()
    await centered(art(embed), '[data-render-state]')
    await page.keyboard.press('Escape')
    await button(dialog, 'Enter fullscreen').waitFor()
    await stroke(embed)
    const href = await embed.getByRole('link', { name: 'Open full studio' }).getAttribute('href')
    const edits = JSON.parse(new URLSearchParams(new URL(href, base).hash.slice(1)).get('gallery'))
    assert.equal(edits.ops.length, 1)
    assert.equal(edits.ops[0].kind, 'brush')
    await studio(embed, { ...light, ops: [...light.ops, ...edits.ops] }, name)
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

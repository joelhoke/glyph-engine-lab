// Run against the local Cloudflare Pages export.
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium, webkit } from 'playwright-core'
import sharp from 'sharp'
import { readStudy } from '../public/assets/gallery/inkblot-studio/src/core/study.js'
import { palettes, rgb } from '../public/assets/gallery/inkblot-studio/src/core/paper.js'

const base = process.argv[2] || 'http://127.0.0.1:8788'
const qa = await mkdtemp(join(tmpdir(), 'inkblot-qa-'))
console.log('Screenshots in ' + qa)
const button = (root, name) => root.getByRole('button', { name, exact: true })
const palette = root => root.getByRole('combobox', { name: 'Palette' })
const menu = root => root.getByRole('listbox', { name: 'Palette' })
const colors = root => root.locator('i').evaluateAll(inks => inks.map(ink => getComputedStyle(ink).backgroundColor))
const expected = palette => palette.wells.map(([, color]) => 'rgb(' + rgb(color).join(', ') + ')')
const paper = root => root.locator('[data-render-state=ready] > canvas[aria-busy=false]')
const link = root => root.getByRole('link', { name: 'Open full studio' })
const activePrint = async root => {
  const url = new URL(await link(root).getAttribute('href'), base)
  return readStudy(new URLSearchParams(url.hash.slice(1)).get('gallery'))
}
const ready = async root => {
  await paper(root).waitFor()
  await root.locator('[data-fold]').waitFor({ state: 'hidden' })
}
const image = canvas => canvas.evaluate(el => el.toDataURL('image/webp', .55))

async function checkPalettes(frame, shot, name) {
  const field = palette(frame)
  const list = menu(frame)
  await field.click()
  const options = list.getByRole('option')
  assert.deepEqual(await options.allTextContents(), palettes.map(p => p.name))
  for (const [i, p] of palettes.entries()) {
    assert.deepEqual(await colors(options.nth(i)), expected(p))
  }
  await shot(name + '-palettes')
  await field.press('c')
  assert.equal(await list.locator('[data-active=true]').textContent(), 'Confetti')
  await field.press('f')
  assert.equal(await frame.locator('[data-fold]').count(), 0)
  await field.press('Escape')
  await list.waitFor({ state: 'hidden' })
  assert.equal((await activePrint(frame)).palette, 0)
  await field.press('ArrowDown')
  await field.press('Enter')
  await ready(frame)
  assert.deepEqual(await colors(field), expected(palettes[1]))
  assert.equal(await button(frame, 'Jet black ink').getAttribute('aria-pressed'), 'true')
  await button(frame, 'Undo').click()
  await ready(frame)
  assert.deepEqual(await colors(field), expected(palettes[0]))
}

async function checkStudio(page, root, shot) {
  const print = await activePrint(root)
  const [editor] = await Promise.all([page.waitForEvent('popup'), link(root).click()])
  try {
    await editor.waitForFunction(() => document.querySelector('#art')?.getContext('2d').getImageData(0, 0, 1, 1).data[3])
    await editor.locator('#saveBtn:enabled').waitFor()
    await editor.locator('#exportBtn:enabled').waitFor()
    assert.equal(await editor.getByRole('link', { name: 'Joel Hoke home' }).getAttribute('href'), '/')
    await shot('studio-open', editor)
    const [download] = await Promise.all([editor.waitForEvent('download'), editor.locator('#saveBtn').click()])
    const saved = readStudy(await readFile(await download.path(), 'utf8'))
    assert.deepEqual(saved.actions, print.actions)
    assert.equal(saved.palette, print.palette)
    assert(saved.time >= print.time)
    assert(await image(editor.locator('#art')) === await image(paper(root)), 'Gallery and studio impressions match')
    if (root === page) {
      const [png] = await Promise.all([editor.waitForEvent('download'), editor.locator('#exportBtn').click()])
      const info = await sharp(await png.path()).metadata()
      assert.deepEqual([info.format, info.width, info.height], ['png', 3600, 2400])
      await editor.locator('#newBtn').click()
      await editor.locator('#openFile').setInputFiles({
        name: 'print.inkblot', mimeType: 'application/octet-stream', buffer: await readFile(await download.path()),
      })
      await editor.getByText('Project opened', { exact: true }).waitFor()
      assert(await image(editor.locator('#art')) === await image(paper(root)), 'The saved print reopens intact')
    }
    await editor.locator('#palettes').click()
    await button(editor, 'Custom palette').click()
    await editor.locator('#paletteEditor[open]').waitFor()
    await editor.getByRole('textbox', { name: 'Hex color 1', exact: true }).fill('#1F8A70')
    await button(editor, 'Save & use').click()
    await editor.locator('#paletteEditor').waitFor({ state: 'hidden' })
    await editor.locator('#wells button[title*="#1f8a70"]').waitFor()
    await shot('studio', editor)
    await editor.setViewportSize({ width: 320, height: 700 })
    await shot('studio-mobile', editor)
    assert(await editor.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  } finally { await editor.close() }
  assert(await link(root).isVisible())
}

async function checkSheet(page, shot) {
  await page.goto(base + '/gallery/inkblot')
  await ready(page)
  const start = await image(paper(page))
  await shot('direct')
  const fold = button(page, 'Fold')
  assert(await fold.isEnabled())
  assert(await button(page, 'Undo').isDisabled())
  for (const name of ['Tide', 'Canopy']) {
    await button(page, name).click()
    await ready(page)
    assert(await image(paper(page)) !== start)
    const study = await activePrint(page)
    assert.equal(study.id, name.toLowerCase())
    await button(page, 'Undo').click()
    await ready(page)
    assert(await image(paper(page)) === start)
  }
  await button(page, 'Clear').click()
  await ready(page)
  assert(await fold.isDisabled())
  await palette(page).click()
  await shot('palettes-light')
  await menu(page).getByRole('option', { name: 'Tidal pool' }).click()
  assert.deepEqual(await colors(palette(page)), expected(palettes[2]))
  await button(page, 'Turquoise ink').click()
  await page.emulateMedia({ colorScheme: 'dark' })
  await ready(page)
  assert.equal(await button(page, 'Turquoise ink').getAttribute('aria-pressed'), 'true')
  const art = paper(page)
  await art.scrollIntoViewIfNeeded()
  const b = await art.boundingBox()
  assert(Math.abs(b.width / b.height - 1.5) < .01)
  await page.mouse.move(b.x + .24 * b.width, b.y + .3 * b.height)
  await page.mouse.down()
  await page.mouse.move(b.x + .4 * b.width, b.y + .6 * b.height, { steps: 12 })
  await page.mouse.up()
  await ready(page)
  const before = await image(art)
  const [drop] = (await activePrint(page)).actions
  assert(drop.path.length && drop.palette === 2 && drop.ink === 1)
  await fold.hover()
  await page.mouse.down()
  await page.locator('[data-fold=held]').waitFor()
  await page.keyboard.press('Escape')
  await page.mouse.up()
  await ready(page)
  assert.equal((await activePrint(page)).actions.length, 1)
  await fold.hover()
  await page.mouse.down()
  await page.waitForTimeout(700)
  const held = await art.boundingBox()
  assert(Math.abs(held.x - b.x) < 1 && Math.abs(held.width - b.width) < 1, 'The crease stays fixed while folded')
  await page.mouse.up()
  await ready(page)
  assert((await activePrint(page)).actions.at(-1).pressure > .1)
  assert(await image(art) !== before)
  await page.keyboard.press('Control+z')
  await ready(page)
  assert(await image(art) === before)
  await art.press('ArrowRight')
  await art.press('Space')
  await ready(page)
  await art.press('f')
  await ready(page)
  assert.equal((await activePrint(page)).actions.at(-1).kind, 'fold')
  await button(page, 'Dry now').click()
  await ready(page)
  assert(await fold.isDisabled())
  await button(page, 'Undo').click()
  await ready(page)
  assert(await fold.isEnabled())
  await button(page, 'Reset').click()
  await ready(page)
  assert(await button(page, 'Undo').isDisabled())
  assert(await image(art) === start)
  await art.click()
  await ready(page)
  assert(await image(art) !== start)
  await shot('edited')
  await checkStudio(page, page, shot)
}

async function checkCard(page, home, shot) {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'light' })
  await page.goto(base + (home ? '/#home/gallery' : '/gallery'))
  if (home) await page.waitForFunction(() => document.querySelector('.home-gallery-track')?.scrollLeft > 0)
  const card = page.locator((home ? '.home-gallery-slide:not([aria-hidden]) a' : '.sg-tile[data-tile-key]') + '[href="/gallery/inkblot"]')
  // Hover also scrolls into view and resolves the tile again if the initial
  // community catalog replaces the gallery grid during hydration.
  await card.hover()
  await card.locator('img').evaluate(el => el.decode())
  const name = home ? 'home' : 'gallery'
  for (const theme of ['light', 'dark']) {
    const slug = theme === 'light' ? 'inkblot' : 'inkblot-dark'
    await page.emulateMedia({ colorScheme: theme })
    await page.waitForFunction(({ el, slug, home }) => {
      const img = el.querySelector('img')
      return img.naturalWidth && new URL(img.currentSrc).pathname === `/assets/gallery/${home ? '' : 'tiles/'}${slug}.webp`
    }, { el: await card.elementHandle(), slug, home })
    await card.hover()
    assert(await card.locator('video').evaluateAll(list => list.every(v => v.paused)))
    await shot(name + '-' + theme)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    if (theme === 'dark') {
      await page.mouse.move(0, 0)
      await card.focus()
    } else await card.hover()
    await page.waitForFunction(({ el, slug }) => {
      const v = el.querySelector('video')
      return v && v.currentTime > .1 && !v.paused && new URL(v.currentSrc).pathname.endsWith('/' + slug + '.mp4')
    }, { el: await card.elementHandle(), slug })
    if (theme === 'light') {
      // Keep the pointer over the card while the system changes appearance.
      await page.emulateMedia({ colorScheme: 'dark' })
      await page.waitForFunction(el => {
        const v = el.querySelector('video')
        return el.querySelector('img').currentSrc.includes('/inkblot-dark.webp') &&
          v && v.currentTime > .1 && !v.paused && v.currentSrc.includes('/inkblot-dark.mp4')
      }, await card.elementHandle())
    }
    await page.mouse.move(0, 0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(el => !el.querySelector('video') || el.querySelector('video').paused, await card.elementHandle())
  }
  await card.click()
  const dialog = page.getByRole('dialog', { name: 'Inkblot', exact: true })
  const frame = dialog.locator('iframe').contentFrame()
  await ready(frame)
  await shot(name + '-dialog')
  await checkPalettes(frame, shot, name)
  await button(dialog, 'Enter fullscreen').click()
  await button(frame, 'Clear').click()
  await ready(frame)
  await paper(frame).click({ position: { x: 175, y: 120 } })
  await ready(frame)
  await button(frame, 'Fold').click()
  await ready(frame)
  assert.deepEqual((await activePrint(frame)).actions.map(a => a.kind), ['drop', 'fold'])
  await page.keyboard.press('Escape')
  await button(dialog, 'Enter fullscreen').waitFor()
  await checkStudio(page, frame, shot)
  await button(dialog, 'Close preview').click()
  await card.and(page.locator(':focus')).waitFor()
  console.log('Passed themed cards, dialog, fullscreen, print transfer and focus return on ' + name)
}

for (const [name, type] of Object.entries({ chrome: chromium, webkit })) {
  const browser = await type.launch(type === chromium ? { channel: 'chrome' } : {})
  const context = await browser.newContext({ viewport: { width: 1440, height: 950 }, colorScheme: 'light' })
  context.setDefaultTimeout(15000)
  const errors = []
  context.on('page', p => p.on('pageerror', e => errors.push(e.message)))
  const page = await context.newPage()
  const shot = (label, p = page) => p.screenshot({ path: join(qa, name + '-' + label + '.png'), fullPage: label === 'direct' || label === 'phone' })
  try {
    await checkSheet(page, shot)
    const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
    await phone.goto(base + '/gallery/inkblot')
    await ready(phone)
    await shot('phone', phone)
    assert(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const before = await image(paper(phone))
    await paper(phone).tap()
    await ready(phone)
    assert(before !== await image(paper(phone)))
    await button(phone, 'Undo').tap()
    await ready(phone)
    assert(before === await image(paper(phone)))
    await button(phone, 'Clear').tap()
    await ready(phone)
    await paper(phone).tap()
    await ready(phone)
    await button(phone, 'Fold').tap()
    await ready(phone)
    assert.deepEqual((await activePrint(phone)).actions.map(a => a.kind), ['drop', 'fold'])
    await phone.goto(base + '/gallery?project=inkblot')
    const mobileFrame = phone.frameLocator('dialog[open] iframe[title=Inkblot]')
    await ready(mobileFrame)
    await shot('mobile-dialog', phone)
    await palette(mobileFrame).tap()
    await menu(mobileFrame).waitFor()
    await shot('mobile-palettes', phone)
    await menu(mobileFrame).getByRole('option', { name: 'Earth pigments' }).tap()
    await ready(mobileFrame)
    assert.deepEqual(await colors(palette(mobileFrame)), expected(palettes.at(-1)))
    assert(await mobileFrame.locator('html').evaluate(el => el.scrollWidth <= el.clientWidth))
    const bottomAction = await button(mobileFrame, 'Reset').boundingBox()
    assert(bottomAction.y + bottomAction.height <= phone.viewportSize().height - 8, 'All actions fit in the mobile gallery preview')
    await phone.close()
    console.log(name + ' passed mouse, keyboard, touch, undo, reset and studio')
    await checkCard(page, true, shot)
    await checkCard(page, false, shot)
    assert.deepEqual(errors, [])
  } catch (e) {
    await shot('failure').catch(() => {})
    console.log(errors)
    throw e
  } finally { await browser.close() }
}

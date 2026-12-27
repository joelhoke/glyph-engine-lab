// Exercise the packaged player, editor handoff, and both gallery entry points.
import assert from 'node:assert/strict'
import { mkdtemp, readFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium, webkit } from 'playwright-core'

const base = process.argv[2] || 'http://127.0.0.1:8788'
const qa = await mkdtemp(join(tmpdir(), 'optix-qa-'))
console.log('Screenshots in ' + qa)
const button = (root, name) => root.getByRole('button', { name, exact: true })
const canvas = root => root.locator('[data-render-state="ready"] > canvas')
const studio = root => root.getByRole('link', { name: 'Open full studio' })
const palette = root => root.getByRole('combobox', { name: 'Palette' })
const snapshot = root => canvas(root).evaluate(el => {
  const sample = document.createElement('canvas')
  sample.width = 80
  sample.height = 60
  sample.getContext('2d').drawImage(el, 0, 0, 80, 60)
  return sample.toDataURL()
})

async function checkStudio(page, root, shot) {
  const [editor] = await Promise.all([page.waitForEvent('popup'), studio(root).click()])
  try {
    await editor.getByRole('textbox', { name: 'Project name' }).waitFor()
    assert.equal(await editor.getByLabel('Project name').inputValue(), 'Swim')
    assert.equal(new URL(editor.url()).pathname, '/assets/gallery/optix-studio/')
    await shot('studio', editor)
    await button(editor, 'Add object').click()
    await button(editor, 'Add text').click()
    await editor.getByLabel('Artwork text').fill('WAVE')
    await button(editor, 'Export').click()
    await button(editor, 'Project').click()
    const [file] = await Promise.all([editor.waitForEvent('download'), button(editor, 'Download .optix').click()])
    const project = JSON.parse(await readFile(await file.path(), 'utf8'))
    assert.equal(project.ratio, '4:3', 'the modal size does not set the studio composition')
    assert.deepEqual(project.layers.map(l => l.kind).sort(), ['swim', 'type'])
    assert.equal(project.layers.find(l => l.kind === 'type').text, 'WAVE')
    assert.equal(project.palette.name, 'Glasshouse')
    assert.equal(project.grain, 6.2)
  } finally { await editor.close() }
  assert(await studio(root).isVisible())
}

async function checkFraming(root, modal) {
  const { width, height, aspect, centered, covered } = await canvas(root).evaluate(async el => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const art = el.getBoundingClientRect(), frame = el.parentElement.getBoundingClientRect()
    return {
      width: art.width, height: art.height, aspect: el.width / el.height,
      centered: Math.abs(art.left + art.right - frame.left - frame.right) < 2 &&
        Math.abs(art.top + art.bottom - frame.top - frame.bottom) < 2,
      covered: Math.abs(art.width - frame.width) < 1 && Math.abs(art.height - frame.height) < 1,
    }
  })
  assert(centered && Math.abs(width / height - aspect) < .015, 'render at the displayed aspect ratio')
  if (modal) assert(covered, 'Optix fills the modal without gutters')
  else assert(Math.abs(width / height - 4 / 3) < .001, 'standalone study retains 4:3 framing')
}

async function checkPlayer(page, root, shot) {
  await checkFraming(root, root !== page)
  await button(root, 'Play').click()
  const moving = await snapshot(root)
  await canvas(root).hover()
  await canvas(root).evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
  assert(await snapshot(root) !== moving, 'the grain moves during playback')
  await canvas(root).click()
  await button(root, 'Play').waitFor()
  const paused = await snapshot(root)
  await canvas(root).hover({ position: { x: 50, y: 50 } })
  assert(await snapshot(root) === paused, 'the grain stays still while paused')
  await button(root, 'Show shape').click()
  assert(await snapshot(root) !== paused, 'show shape reveals the silhouette')
  await button(root, 'Horse').click()
  await button(root, 'Undo').click()
  assert.equal(await button(root, 'Flight').getAttribute('aria-pressed'), 'true')
  await button(root, 'Dog').click()
  await canvas(root).press('Control+z')
  assert.equal(await button(root, 'Flight').getAttribute('aria-pressed'), 'true')
  await button(root, 'Bloom').click()
  await button(root, 'Reset').click()
  await canvas(root).waitFor()
  assert(await button(root, 'Undo').isDisabled())
  await button(root, 'Swim').click()
  await palette(root).click()
  await root.getByRole('option', { name: 'Glasshouse' }).click()
  await root.getByRole('slider', { name: 'Grain size' }).fill('6.2')
  await button(root, 'Show shape').click()
  await shot('edited')
  await checkStudio(page, root, shot)
}

async function checkCard(page, home, shot) {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto(base + (home ? '/#home/gallery' : '/gallery'))
  if (home) await page.waitForFunction(() => document.querySelector('.home-gallery-track')?.scrollLeft > 0)
  const card = page.locator((home ? '.home-gallery-slide:not([aria-hidden]) a' : '.sg-tile[data-tile-key]') + '[href="/gallery/optix"]')
  await card.hover()
  for (const theme of ['light', 'dark']) {
    const name = theme === 'light' ? 'optix' : 'optix-dark'
    await page.emulateMedia({ colorScheme: theme })
    await page.waitForFunction(({ tile, name }) => {
      const img = tile.querySelector('img')
      return img.naturalWidth && img.currentSrc.includes('/' + name + '.webp')
    }, { tile: await card.elementHandle(), name })
    await card.locator('img').evaluate(img => img.decode())
    assert(await card.locator('video').evaluateAll(list => list.every(v => v.paused)))
    await shot((home ? 'home' : 'gallery') + '-' + theme)
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    if (theme === 'dark') await card.focus()
    else await card.hover()
    await page.waitForFunction(({ tile, name }) => {
      const video = tile.querySelector('video')
      return video && !video.paused && video.currentTime > .1 && video.currentSrc.includes('/' + name + '.mp4')
    }, { tile: await card.elementHandle(), name })
    await page.mouse.move(0, 0)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(tile => !tile.querySelector('video') || tile.querySelector('video').paused, await card.elementHandle())
  }
  await card.click()
  const dialog = page.getByRole('dialog', { name: 'Optix', exact: true })
  const frame = dialog.locator('iframe').contentFrame()
  await canvas(frame).waitFor()
  await shot(home ? 'home-dialog' : 'gallery-dialog')
  await button(dialog, 'Enter fullscreen').click()
  await checkFraming(frame, true)
  await page.keyboard.press('Escape')
  await button(dialog, 'Enter fullscreen').waitFor()
  await checkPlayer(page, frame, shot)
  await button(dialog, 'Close preview').click()
  await card.and(page.locator(':focus')).waitFor()
}

for (const [name, type] of Object.entries({ chrome: chromium, webkit })) {
  const browser = await type.launch(type === chromium ? { channel: 'chrome' } : {})
  try {
    const ctx = await browser.newContext({ viewport: { width: 1470, height: 833 }, colorScheme: 'light', reducedMotion: 'reduce' })
    ctx.setDefaultTimeout(15000)
    const errors = []
    ctx.on('page', p => p.on('pageerror', error => errors.push(error.message)))
    const page = await ctx.newPage()
    const shot = (label, p = page) => p.screenshot({ path: join(qa, name + '-' + label + '.png'), fullPage: label === 'direct' })
    await page.goto(base + '/gallery/optix')
    await canvas(page).waitFor()
    await shot('direct')
    await checkPlayer(page, page, shot)
    await page.emulateMedia({ colorScheme: 'dark' })
    assert.equal(await palette(page).innerText(), 'Glasshouse')
    console.log(name, 'direct interaction, undo, reset, theme and studio export passed')
    for (const home of [true, false]) {
      await checkCard(page, home, shot)
      console.log(name, home ? 'homepage' : 'gallery', 'card, playback, dialog, export and focus return passed')
    }
    const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, colorScheme: 'dark' })
    await phone.goto(base + '/gallery/optix')
    await canvas(phone).waitFor()
    await button(phone, 'Pause').waitFor()
    await canvas(phone).tap()
    await button(phone, 'Play').waitFor()
    await button(phone, 'Show shape').tap()
    await shot('mobile', phone)
    assert(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await phone.emulateMedia({ colorScheme: 'light' })
    await palette(phone).filter({ hasText: 'Halation' }).waitFor()
    await button(phone, 'Reset').tap()
    await button(phone, 'Pause').waitFor()
    const resetFrame = await snapshot(phone)
    await canvas(phone).evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
    assert(await snapshot(phone) !== resetFrame, 'motion resumes on reset')
    await button(phone, 'Swim').tap()
    const [editor] = await Promise.all([phone.waitForEvent('popup'), studio(phone).tap()])
    await editor.getByLabel('Project name').waitFor()
    await shot('mobile-studio', editor)
    await editor.close()
    await phone.goto(base + '/gallery?project=optix')
    const dialog = phone.getByRole('dialog', { name: 'Optix' })
    const frame = dialog.locator('iframe').contentFrame()
    await canvas(frame).waitFor()
    await button(frame, 'Dog').tap()
    await button(frame, 'Show shape').tap()
    await checkFraming(frame, true)
    await shot('mobile-dialog', phone)
    await button(dialog, 'Enter fullscreen').tap()
    await checkFraming(frame, true)
    await canvas(frame).tap()
    await button(frame, 'Show shape').waitFor()
    assert.deepEqual(errors, [])
    console.log(name, 'mobile tap, reset, studio and overflow passed')
  } finally { await browser.close() }
}

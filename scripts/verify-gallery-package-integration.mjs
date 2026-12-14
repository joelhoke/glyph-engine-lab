import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium, webkit } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'

async function checkFullscreen(page, touch = false) {
  const dialog = page.locator('dialog[open]')
  const frame = dialog.locator('iframe')
  const { width, height } = page.viewportSize()
  const original = await frame.boundingBox()
  const activate = name => {
    const button = dialog.getByRole('button', { name, exact: true })
    return touch ? button.tap() : button.click()
  }
  const move = y => touch ? page.touchscreen.tap(width / 2, y) : page.mouse.move(width / 2, y)
  const checkBars = async edge => {
    await page.waitForFunction(edge => {
      const top = document.querySelector('dialog[open] header').getBoundingClientRect()
      const bottom = document.querySelector('dialog[open] footer').getBoundingClientRect()
      return (edge === 'top' ? Math.round(top.top) === 0 : top.bottom <= 0) &&
        (edge === 'bottom' ? Math.round(bottom.bottom) === innerHeight : bottom.top >= innerHeight)
    }, edge)
    // Mobile WebKit can report a fractional CSS pixel for 100dvh.
    const rect = await frame.boundingBox()
    assert.deepEqual([rect.x, rect.y, rect.width, rect.height].map(Math.round), [0, 0, width, height],
      'controls overlay the full project')
  }
  await activate('Enter fullscreen')
  await checkBars(null)
  await move(8)
  await checkBars('top')
  if (!touch) {
    await dialog.getByRole('button', { name: 'Close preview' }).hover()
    await move(height / 2)
    await checkBars(null)
  }
  await move(height - 8)
  await checkBars('bottom')
  assert.equal(await frame.contentFrame().locator('#detail[open]').count(), 0, 'edge taps do not open a tile')
  await activate('Exit fullscreen')
  assert.deepEqual(await frame.boundingBox(), original, 'leaving fullscreen restores the preview')
}

for (const [name, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch({ headless: true })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${base}/gallery`)
    await page.locator('.sg-grid').waitFor()
    for (const slug of ['jh-through-the-decades', 'neon-sign', 'particle-flow', 'pettyshetty']) {
      await page.locator(`.sg-tile[data-tile-key][href="/gallery/${slug}"]`).click()
      const dialog = page.locator('dialog[open]')
      await dialog.waitFor()
      assert.equal(new URL(page.url()).pathname, '/gallery', 'ordinary clicks retain the gallery')
      const src = await dialog.locator('iframe').first().getAttribute('src')
      assert(src.includes(slug === 'pettyshetty' ? '/play/pettyshetty/' : `/gallery/${slug}`))
      if (slug === 'jh-through-the-decades') {
        await dialog.frameLocator('iframe').locator('#slot13 svg').waitFor()
        await checkFullscreen(page)
      }
      if (slug === 'pettyshetty') assert(await dialog.getByRole('button', { name: 'Watch reel', exact: true }).isVisible())
      await dialog.getByRole('button', { name: 'Close preview', exact: true }).click()
      await page.waitForFunction(() => !document.querySelector('.sg-gallery').inert)
    }
    await page.goto(`${base}/gallery?project=pettyshetty`)
    await page.locator('dialog[open] iframe[src*="/play/pettyshetty/"]').waitFor()
    await page.getByRole('button', { name: 'Close preview', exact: true }).click()
    await page.waitForFunction(() => !document.querySelector('.sg-gallery').inert)
    await page.goto(`${base}/#home/gallery`)
    const card = page.locator('.home-gallery-slide:not([aria-hidden]) .home-project').first()
    await page.waitForFunction(() => document.querySelector('.home-gallery-track')?.scrollLeft > 0)
    await card.scrollIntoViewIfNeeded()
    await card.click()
    await page.locator('dialog[open]').waitFor()
    assert.equal(new URL(page.url()).pathname, '/', 'homepage cards retain their dialogs')
    await page.getByRole('button', { name: 'Close preview', exact: true }).click()
    assert.deepEqual(errors, [])
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
    await mobile.goto(`${base}/gallery?project=jh-through-the-decades`)
    await mobile.frameLocator('dialog[open] iframe').locator('#slot13 svg').waitFor()
    await checkFullscreen(mobile, true)
    console.log(`${name}: project dialogs, fullscreen controls, touch, player, reel, deep links, and homepage dialogs passed`)
  } finally { await browser.close() }
}

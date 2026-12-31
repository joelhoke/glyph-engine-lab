// Run against the Pages export with PREVIEW_URL set to its origin.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium, webkit } from 'playwright-core'

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8788'
const output = 'tmp-verify-gallery-loading'
// Holding all image connections can prevent WebKit from loading fonts.
// Capture what is actually painted during the stall.
process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = '1'
await mkdir(output, { recursive: true })

for (const [name, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch()
  try {
    const staticPage = await browser.newPage({ javaScriptEnabled: false, colorScheme: 'dark' })
    await staticPage.goto(base)
    const staticCard = staticPage.locator('.home-gallery-slide a[href="/gallery/vibe"]')
    assert.equal(await staticCard.count(), 1)
    await staticCard.scrollIntoViewIfNeeded()
    const poster = staticCard.locator('img')
    await poster.evaluate(image => image.decode())
    assert.match(await poster.evaluate(image => image.currentSrc), /vibe-dark\.webp/)
    await staticPage.close()
    console.log(`${name} static carousel keeps a themed poster and link without JavaScript`)

    for (const home of [true, false]) {
      const page = await browser.newPage({ colorScheme: 'dark', viewport: { width: 1470, height: 827 } })
      const requests = [], errors = []
      page.on('request', request => requests.push(new URL(request.url()).pathname))
      page.on('pageerror', error => errors.push(error.message))
      let release
      const waiting = new Promise(resolve => { release = resolve })
      await page.route(/\/assets\/gallery\/.*\.webp/, async route => {
        await waiting
        await route.continue()
      })
      await page.route('**/api/creations', route => route.fulfill({ json: { creations: [] } }))
      if (!home) await page.addInitScript(() => {
        window.emptyTiles = []
        const sample = () => {
          for (const tile of document.querySelectorAll('.sg-surface a.sg-tile:has(> span:empty)')) {
            if (getComputedStyle(tile).backgroundImage === 'none') window.emptyTiles.push(tile.href)
          }
          requestAnimationFrame(sample)
        }
        requestAnimationFrame(sample)
      })
      await page.goto(base + (home ? '/#home/gallery' : '/gallery'), { waitUntil: 'domcontentloaded' })
      if (home) {
        await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
        await page.waitForFunction(() => document.querySelector('.home-gallery-track').scrollLeft > 0)
      } else await page.locator('.sg-surface .sg-media img').first().waitFor()

      const selector = home ? '.home-project-image img' : '.sg-surface .sg-media img'
      const previews = await page.locator(selector).evaluateAll(images => images.filter(image => {
        const box = image.getBoundingClientRect()
        return box.right > 0 && box.left < innerWidth && box.top < innerHeight && box.bottom > 0
      }).map(image => {
        const fallback = image.closest('picture').previousElementSibling
        return !image.naturalWidth && getComputedStyle(fallback, '::after').backgroundImage.includes('data:image/webp')
      }))
      assert(previews.length >= 2 && previews.every(Boolean), 'visible cards retain artwork while requests are stalled')
      const path = `${output}/${name}-${home ? 'carousel' : 'sphere'}`
      await page.screenshot({ path: path + '-waiting.png' })
      release()
      await page.waitForFunction(selector => [...document.querySelectorAll(selector)].every(image => {
        const box = image.getBoundingClientRect()
        return box.right <= 0 || box.left >= innerWidth || box.top >= innerHeight || box.bottom <= 0 || image.naturalWidth
      }), selector)
      await page.screenshot({ path: path + '-loaded.png' })
      assert(!requests.some(url => /\/models\/(crt|notebook)\//.test(url)), 'offscreen hero stays idle')
      if (!home) {
        assert.deepEqual(await page.evaluate(() => window.emptyTiles), [], 'new sphere links have artwork before their contents mount')
        assert.equal(requests.filter(url => url === '/api/creations').length, 1)
        const posters = requests.filter(url => url.startsWith('/assets/gallery/') && url.endsWith('.webp'))
        assert(posters.every(url => url.startsWith('/assets/gallery/tiles/')))
        assert(posters.includes('/assets/gallery/tiles/vibe-dark.webp'))
        assert(!posters.includes('/assets/gallery/tiles/vibe.webp'))
        assert(posters.includes('/assets/gallery/tiles/optix-dark.webp'))
        assert(!posters.includes('/assets/gallery/tiles/optix.webp'), 'do not download light posters before hydration')
        // Hit the middle of the poster, where the React card covers the native link.
        const tile = page.locator('.sg-surface a[href="/gallery/vibe"][data-nearest="true"]')
        await tile.click()
        const dialog = page.locator('dialog[open][data-project="vibe"]')
        await dialog.getByRole('button', { name: 'Close preview' }).click()
        await dialog.waitFor({ state: 'hidden' })
        assert.equal(new URL(page.url()).pathname, '/gallery')
        assert(await tile.evaluate(link => link === document.activeElement))
      }
      assert.deepEqual(errors, [])
      await page.close()
      console.log(`${path} passed with ${previews.length} visible previews`)
    }
    const page = await browser.newPage({
      colorScheme: 'dark', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    })
    const clips = []
    page.on('request', request => {
      if (new URL(request.url()).pathname.endsWith('.mp4')) clips.push(request.url())
    })
    await page.route('**/api/creations', route => route.fulfill({ json: { creations: [] } }))
    await page.goto(base + '/gallery')
    const center = page.locator('.sg-surface [data-nearest="true"] .sg-media')
    await center.locator('img').evaluate(image => image.decode())
    // Match focus restoration after the homepage transition. Wait past the
    // thumbnail's hover debounce to catch unintended automatic playback.
    await page.locator('.sg-heading h1').evaluate(heading => { heading.tabIndex = -1; heading.focus() })
    await page.waitForTimeout(400)
    assert.deepEqual(clips, [], 'the centered preview stays idle until interaction')
    await center.locator('img').hover()
    await center.locator('video').waitFor({ state: 'attached' })
    await page.waitForFunction(() => document.querySelector('.sg-surface [data-nearest="true"] video')?.currentTime > 0)
    assert(clips.length > 0, 'browsing starts the nearest clip')
    await page.close()
    console.log(`${name} touch preview waits for input and then plays`)
  } finally { await browser.close() }
}

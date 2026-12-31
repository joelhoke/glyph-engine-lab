// Run against a local preview. Exercises real wheel input and decoded video frames.
const assert = require('node:assert/strict')
const { chromium, webkit } = require('playwright-core')
const base = process.env.GALLERY_PREVIEW_URL || 'http://127.0.0.1:3100'

async function center(page) {
  await page.locator('.home-gallery-heading').evaluate(el => {
    window.dispatchEvent(new WheelEvent('wheel'))
    window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 40)
  })
}
async function settled(page) {
  await page.waitForFunction(() => {
    const track = document.querySelector('.home-gallery-track')
    const step = track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
    const count = track.querySelectorAll('li:not([aria-hidden])').length
    const now = performance.now(), x = track.scrollLeft
    if (!window.carouselRest || Math.abs(window.carouselRest.x - x) > .1) window.carouselRest = { x, at: now }
    return now - window.carouselRest.at > 300 && x >= step * count * 2 - 1 && x < step * count * 3
  })
}
async function wheel(page, deltas, x = 400) {
  const box = await page.locator('.home-gallery-track').boundingBox()
  await page.mouse.move(x, box.y + 100)
  await page.evaluate(() => {
    const track = document.querySelector('.home-gallery-track')
    window.carouselSamples = [track.scrollLeft]
    window.carouselSample = () => window.carouselSamples.push(track.scrollLeft)
    track.addEventListener('scroll', window.carouselSample)
  })
  for (const delta of deltas) {
    await page.mouse.wheel(delta, 0)
    await page.waitForTimeout(25)
  }
  await page.waitForTimeout(40)
  const { samples, period } = await page.evaluate(() => {
    const track = document.querySelector('.home-gallery-track')
    track.removeEventListener('scroll', window.carouselSample)
    const step = track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
    return { samples: window.carouselSamples, period: step * track.querySelectorAll('li:not([aria-hidden])').length }
  })
  // A rebase between identical loop copies is not visible reverse movement.
  return samples.slice(1).map((x, i) => {
    const delta = x - samples[i]
    return delta - Math.round(delta / period) * period
  })
}
async function playing(card) {
  await card.locator('video').waitFor({ state: 'attached' })
  await card.page().waitForFunction(el => {
    const video = el.querySelector('video')
    return video && !video.paused && video.readyState >= 2 && video.currentTime > .1
  }, await card.elementHandle())
  const before = await card.locator('video').evaluate(v => v.currentTime)
  await card.page().waitForFunction(({ el, before }) => {
    const video = el.querySelector('video')
    return video && !video.paused && video.currentTime !== before
  }, { el: await card.elementHandle(), before }, { timeout: 5000 })
}

async function verifyDecades(page, card) {
  await card.press('Enter')
  const logos = page.frameLocator('dialog iframe')
  await logos.getByRole('button', { name: 'Lockups', exact: true }).click()
  const tiles = logos.locator('#grid button')
  assert.equal(await tiles.count(), 14, 'All thirteen decades plus the original logo')
  for (const [year, variant] of [['1970s', 'Soft square'], ['1990s', 'Rough cut']]) {
    await tiles.filter({ hasText: year }).click()
    const detail = logos.getByRole('dialog')
    const selected = detail.getByRole('button', { name: variant, exact: true })
    assert.equal(await selected.getAttribute('aria-pressed'), 'true', `${year} opens with ${variant}`)
    await detail.getByText('Save SVG', { exact: true }).click()
    const [file] = await Promise.all([
      page.waitForEvent('download'),
      detail.getByRole('link', { name: /Animated/ }).click(),
    ])
    assert.equal(file.suggestedFilename(), `JH-${year}-lockup-reveal.svg`)
    assert.equal(await file.failure(), null)
    await detail.getByRole('button', { name: 'Close', exact: true }).click()
  }
  await page.getByRole('button', { name: 'Close preview', exact: true }).click()
  assert(await card.evaluate(el => {
    const box = el.getBoundingClientRect()
    return el === document.activeElement && box.right > 0 && box.left < innerWidth
  }), 'Logo gallery returns focus to the visible card')
}

async function main() {
  for (const [name, type] of [['Chromium', chromium], ['WebKit', webkit]]) {
    const browser = await type.launch({ headless: true })
    try {
      const page = await browser.newPage({ viewport: { width: 1470, height: 1000 }, colorScheme: 'dark' })
      const errors = []
      await page.addInitScript(() => {
        const original = HTMLMediaElement.prototype.play
        HTMLMediaElement.prototype.play = function () {
          if (window.rejectPreview && this.src.includes('particle-flow')) {
            const reason = window.rejectPreview
            window.rejectPreview = null
            return Promise.reject(new DOMException('Temporary diagnostic rejection', reason))
          }
          return original.call(this)
        }
      })
      page.on('pageerror', error => {
        if (error.message !== 'ResizeObserver loop completed with undelivered notifications.') errors.push(error.stack || error.message)
      })
      await page.goto(base)
      await page.evaluate(() => document.fonts.ready)
      assert.equal(await page.locator('.home-gallery-slide[aria-hidden]').count(), 0, 'offscreen buffers stay unmounted')
      await center(page)
      await settled(page)
      const buffers = page.locator('.home-gallery-slide[aria-hidden="true"]')
      await buffers.locator('a').first().waitFor({ state: 'attached' })
      assert(await buffers.locator('a').count() < await buffers.count(), 'only nearby copies have cards')
      assert.equal(await buffers.locator('a:not([tabindex="-1"])').count(), 0, 'buffer links never enter the tab order')
      for (const direction of [-1, 1]) {
        const deltas = await wheel(page, Array(20).fill(direction * 40))
        assert(deltas.length > 5, 'real wheel input moves the carousel')
        assert(deltas.every(delta => delta * direction >= -1), `${name}: gesture must not reverse: ${deltas}`)
        assert(Math.abs(deltas.reduce((a, b) => a + b, 0)) > 700, 'small deltas must accumulate')
        await settled(page)
        const correction = await page.evaluate(() => {
          const track = document.querySelector('.home-gallery-track')
          const step = track.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
          const period = step * track.querySelectorAll('li:not([aria-hidden])').length
          const delta = track.scrollLeft - window.carouselSamples.at(-1)
          return delta - Math.round(delta / period) * period
        })
        assert(Math.abs(correction) <= 1, 'release must preserve the fractional position without snapping')
      }
      // Reverse an in-progress gesture, then let its diminishing tail finish.
      await wheel(page, [100, 100, -60, -60, -40, -20, -8, -2])
      await settled(page)
      // New input must interrupt a smooth arrow animation. Finish over the
      // preceding copy so a hovered first card can't intentionally pin it.
      await page.getByRole('button', { name: 'Next projects', exact: true }).click()
      const interrupted = await wheel(page, Array(12).fill(-60), 50)
      assert(interrupted.some(delta => delta < 0), 'wheel input takes over from the arrow')
      await settled(page)
      // A partially exposed first card must keep its preview under the
      // pointer across the settle timer, even just outside the middle range.
      const first = page.locator('.home-gallery-slide:not([aria-hidden]) a').first()
      const track = page.locator('.home-gallery-track')
      await page.mouse.move(400, (await track.boundingBox()).y + 100)
      const seam = await track.evaluate(el => {
        const step = el.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap)
        el.scrollLeft = 2 * step * el.querySelectorAll('li:not([aria-hidden])').length - 120
        return el.scrollLeft
      })
      await first.hover()
      await playing(first)
      await page.waitForTimeout(350)
      assert.equal(await track.evaluate(el => el.scrollLeft), seam, 'hover keeps the first preview in place')
      await page.mouse.move(20, 20)
      // Both loop seams, including the physical edges of the buffered track.
      for (const side of ['start', 'end']) {
        await page.locator('.home-gallery-track').evaluate((track, side) => {
          track.scrollLeft = side === 'start' ? 0 : track.scrollWidth
        }, side)
        await settled(page)
      }
      console.log(`${name}: backward/forward trackpad input, momentum tail, reversal, interrupted arrow scrolling and loop edges passed.`)

      const card = title => page.locator('.home-gallery-slide:not([aria-hidden]) .home-project').filter({ hasText: title })
      for (const title of ['Vibe', 'Inkblot', 'Fruitly', 'Treely', 'JH through the decades', 'Particle Flow', 'November, by design.', 'October, by design.', 'PettyShetty']) {
        console.log(`${name}: checking ${title}`)
        const link = card(title)
        await link.hover()
        if (title === 'JH through the decades') await page.waitForTimeout(350)
        await playing(link)
        await page.mouse.move(20, 20)
        await page.waitForFunction(el => !el.querySelector('video') || el.querySelector('video').paused, await link.elementHandle())
        await link.focus()
        if (title === 'JH through the decades') {
          // The first card can straddle two copies. Give the loop time to settle.
          await link.evaluate(el => el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }))
          await page.waitForTimeout(350)
          await playing(link)
          await verifyDecades(page, link)
        }
        await playing(link)
        await link.evaluate(el => el.blur())
      }
      const game = card('PettyShetty')
      await game.click()
      await page.getByRole('dialog').waitFor()
      await page.getByRole('button', { name: 'Close preview', exact: true }).click()
      assert(await game.evaluate(el => el === document.activeElement), 'dialog returns focus to its card')
      await game.evaluate(el => el.blur())
      const particle = card('Particle Flow')
      for (const reason of ['AbortError', 'NotAllowedError']) {
        await page.mouse.move(20, 20)
        await page.evaluate(reason => { window.rejectPreview = reason }, reason)
        await particle.hover()
        await page.waitForFunction(() => window.rejectPreview === null)
        await page.mouse.move(20, 20)
        await particle.hover()
        await playing(particle)
      }
      await page.emulateMedia({ colorScheme: 'light' })
      await playing(particle)
      assert((await particle.locator('video').getAttribute('src')).includes('/particle-flow.mp4'), 'theme selects the matching clip')
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.waitForFunction(el => !el.querySelector('video'), await particle.elementHandle())
      await page.getByRole('button', { name: 'Next projects', exact: true }).click()
      await settled(page)
      await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'dark' })
      await particle.hover()
      await playing(particle)
      await page.evaluate(() => {
        Object.defineProperty(document, 'hidden', { configurable: true, value: true })
        document.dispatchEvent(new Event('visibilitychange'))
      })
      await page.waitForFunction(el => !el.querySelector('video') || el.querySelector('video').paused, await particle.elementHandle())
      await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')) })
      await playing(particle)
      // Leave the viewport with focus retained, then return and decode again.
      await particle.focus()
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.waitForFunction(el => !el.querySelector('video'), await particle.elementHandle())
      await center(page)
      await playing(particle)
      await particle.evaluate(el => el.blur())
      await page.setViewportSize({ width: 390, height: 844 })
      await center(page)
      await settled(page)
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no mobile page overflow')
      console.log(`${name}: recap/PettyShetty playback, hover/focus, retry, theme, visibility, reduced motion and mobile resize passed.`)

      // A genuinely unavailable clip keeps its poster instead of retrying forever.
      await page.route('**/previews/particle-flow*.mp4*', route => route.fulfill({ status: 404, body: '' }))
      await page.reload()
      await center(page)
      await particle.hover()
      await page.waitForFunction(el => !el.querySelector('video') && el.querySelector('img')?.naturalWidth > 0 && el.querySelector('[class*="drift"]'), await particle.elementHandle())
      console.log(`${name}: unavailable-media poster fallback passed.`)
      assert.deepEqual(errors, [], 'no runtime errors during motion, visibility or theme changes')
    } finally { await browser.close() }
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })

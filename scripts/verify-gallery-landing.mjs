import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium, webkit } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'
const baseline = process.argv.includes('--baseline')
for (const [name, type] of Object.entries(baseline ? { chromium } : { chromium, webkit })) {
  const browser = await type.launch({ headless: true })
  try {
    for (const scenario of baseline ? ['delayed'] : ['delayed', 'slow', 'failed']) {
      const page = await browser.newPage({ viewport: { width: 1470, height: 827 }, colorScheme: 'dark' })
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      await page.route('**/api/creations', async route => {
        await new Promise(resolve => setTimeout(resolve, scenario === 'slow' ? 800 : 140))
        await route.fulfill({ status: scenario === 'failed' ? 503 : 200, contentType: 'application/json', body: JSON.stringify({ creations: [0, 1].map(i => ({
          id: `landing-${i}`, kind: 'image', capturedAt: 1796400000 + i,
          thumbUrl: '/assets/gallery/previews/cars-dark.webp', mediaUrl: null,
        })) }) })
      })
      await page.goto(`${base}/#home/gallery`)
      await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
      await page.waitForTimeout(2200)
      await page.evaluate(() => {
        window.landingFrames = []; window.sampleLanding = true
        window.novemberPosition = () => {
          const tiles = [...document.querySelectorAll('.sg-placement .sg-tile')]
            .filter(e => e.getAttribute('aria-label')?.startsWith('November'))
            .map(e => ({ key: e.dataset.tileKey, rect: e.parentElement.getBoundingClientRect() }))
          const nearest = tiles.sort((a, b) => Math.abs(a.rect.x + a.rect.width / 2 - innerWidth / 2) - Math.abs(b.rect.x + b.rect.width / 2 - innerWidth / 2))[0]
          return nearest ? { x: nearest.rect.x, y: nearest.rect.y, key: nearest.key } : null
        }
        const frame = () => {
          if (document.documentElement.dataset.galleryMorphPhase === 'animate') window.landingFrames.push(window.novemberPosition())
          if (window.sampleLanding) requestAnimationFrame(frame)
        }; frame()
      })
      await page.locator('.home-gallery-action a').click()
      await page.waitForURL(url => url.pathname === '/gallery')
      await page.waitForFunction(() => !document.querySelector('.gallery-morph-content').inert)
      await page.waitForTimeout(950)
      const result = await page.evaluate(() => { window.sampleLanding = false; return { frames: window.landingFrames.filter(Boolean), final: window.novemberPosition() } })
      if (scenario === 'slow') assert.equal(result.frames.length, 0, 'slow catalog uses bounded normal navigation')
      else {
        assert(result.frames.length > 0, 'ready catalog uses the morph')
        const end = result.frames.at(-1)
        assert(result.final)
        assert(Math.abs(end.x - result.final.x) < 1 && Math.abs(end.y - result.final.y) < 1,
          `November must stay at its landing position: ${JSON.stringify(end)} -> ${JSON.stringify(result.final)}`)
      }
      assert.equal(await page.locator('.gallery-morph-tile').count(), 0)
      assert.equal(await page.locator('.sg-gallery').evaluate(e => e.inert), false)
      await page.getByRole('button', { name: 'Grid view', exact: true }).click()
      assert.equal(await page.locator('.sg-grid .sg-tile[aria-label*="Community creation"]').count(), scenario === 'failed' ? 0 : 2)
      assert.deepEqual(errors, [])
      await page.close()
      console.log(`${name} ${scenario}: stable November landing, catalog visibility, and unlocked controls passed`)
    }
  } finally { await browser.close() }
}

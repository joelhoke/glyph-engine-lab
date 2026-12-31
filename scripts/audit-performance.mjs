// Run against a production export served by wrangler pages dev out --port 8788.
// Each sample uses a fresh browser context. Timings are lab observations,
// so only missing content, runtime errors and unwanted requests fail the run.
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8788'
const runs = Number(process.argv[2] ?? 3)
assert(Number.isInteger(runs) && runs > 0, 'Expected a positive run count')
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
const rows = []
try {
  for (let run = 1; run <= runs; run++) {
    for (const [route, mobile] of [['/', true], ['/gallery', true], ['/#home/gallery', false], ['/', false]]) {
      const page = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
        deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, colorScheme: 'dark',
      })
      const errors = [], videos = [], earlyPosters = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('request', request => {
        const path = new URL(request.url()).pathname
        if (path.endsWith('.mp4')) videos.push(path)
        if (route === '/' && path.startsWith('/assets/gallery/') && path.endsWith('.webp')) earlyPosters.push(path)
      })
      if (mobile) {
        const client = await page.context().newCDPSession(page)
        await client.send('Network.enable')
        await client.send('Emulation.setCPUThrottlingRate', { rate: 3 })
        await client.send('Network.emulateNetworkConditions', {
          offline: false, latency: 60, downloadThroughput: 1_500_000, uploadThroughput: 500_000, connectionType: 'cellular4g',
        })
      }
      await page.addInitScript(() => {
        const metrics = window.loadMetrics = { lcpMs: 0, cls: 0, longTasks: 0 }
        let start = 0, last = 0, score = 0
        for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
          new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (type === 'largest-contentful-paint') metrics.lcpMs = Math.round(entry.startTime)
              if (type === 'longtask') metrics.longTasks++
              if (type !== 'layout-shift' || entry.hadRecentInput) continue
              if (!score || entry.startTime - last >= 1000 || entry.startTime - start >= 5000) {
                score = 0
                start = entry.startTime
              }
              last = entry.startTime
              score += entry.value
              metrics.cls = Math.max(metrics.cls, score)
            }
          }).observe({ type, buffered: true })
        }
      })
      const response = await page.goto(base + route, { waitUntil: 'commit' })
      assert(response.ok(), `${route} returned ${response.status()}`)
      await page.waitForTimeout(mobile ? 10_000 : 6500)
      // Include every model in the byte count even with software WebGL.
      if (route === '/') {
        assert.equal(await page.locator('.home-gallery-slide[aria-hidden]').count(), 0)
        assert.equal(await page.locator('.home-hero-three--vibe, .home-section--vibe, .vibe-experience').count(), 0)
        assert.equal(await page.locator('.home-hero [data-load-state]').count(), 4)
        // Software WebGL can take longer than Playwright's normal action
        // timeout. Report that time and fail immediately on missing models.
        await page.waitForFunction(() => {
          const states = [...document.querySelectorAll('.home-hero [data-load-state]')].map(el => el.dataset.loadState)
          if (states.includes('unavailable')) throw new Error('Hero model unavailable')
          return states.length === 4 && states.every(state => state === 'ready')
        }, undefined, { timeout: 90_000 })
      } else if (route === '/gallery') {
        await page.locator('.sg-surface .sg-media img').first().waitFor({ state: 'attached' })
      } else {
        await page.waitForFunction(() => document.querySelector('.home-gallery-track')?.scrollLeft > 0)
      }
      const metrics = await page.evaluate(() => {
        const resources = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
        const frames = performance.getEntriesByType('mark').filter(e => /^home:hero:.*:first-frame$/.test(e.name))
        return {
          ...window.loadMetrics,
          bodyBytes: resources.reduce((total, e) => total + e.encodedBodySize, 0),
          decodedJsBytes: resources.filter(e => new URL(e.name).pathname.endsWith('.js')).reduce((sum, e) => sum + e.decodedBodySize, 0),
          elements: document.querySelectorAll('*').length,
          heroReadyMs: frames.length === 4 ? Math.round(frames.at(-1).startTime) : null,
        }
      })
      rows.push({ run, route, mobile, ...metrics })
      assert.deepEqual(videos, [], 'idle visits should not start clips')
      assert.deepEqual(earlyPosters, [], 'offscreen gallery posters should wait until the carousel is nearby')
      assert.deepEqual(errors, [])
      await page.close()
    }
  }
} finally {
  console.table(rows)
  await browser.close()
}

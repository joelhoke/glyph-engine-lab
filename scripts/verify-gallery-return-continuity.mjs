import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
const { chromium, webkit } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'
const output = new URL('../tmp-verify-gallery-transition/', import.meta.url).pathname
await mkdir(output, { recursive: true })

for (const [name, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch({ headless: true })
  try {
    for (const width of [810, 1470]) {
      const page = await browser.newPage({ viewport: { width, height: 827 }, colorScheme: 'dark' })
      const errors = []
      page.on('pageerror', error => errors.push(error.message))
      await page.goto(`${base}/#home/gallery`)
      await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
      await page.waitForTimeout(2200)
      for (const method of ['header', 'back']) {
        await page.locator('.home-gallery-action a').click()
        await page.waitForURL(url => url.pathname === '/gallery')
        await page.waitForFunction(() => !document.querySelector('.gallery-morph-content').inert)
        await page.evaluate(() => {
          window.continuity = { initial: 0, removed: [], phases: new Set() }
          const initial = new Set()
          const layer = document.querySelector('.gallery-morph-layer')
          window.continuityObserver = new MutationObserver(records => {
            const active = !!document.documentElement.dataset.galleryMorph
            for (const record of records) {
              for (const node of record.addedNodes) {
                if (node instanceof HTMLElement && node.matches('.gallery-morph-tile')) {
                  initial.add(node)
                  window.continuity.initial++
                }
              }
              for (const node of record.removedNodes) {
                if (active && initial.has(node)) window.continuity.removed.push(node.dataset.project)
              }
            }
            window.continuity.phases.add(document.documentElement.dataset.galleryMorphPhase)
          })
          window.continuityObserver.observe(layer, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] })
        })
        if (method === 'header') await page.locator('.site-header-home').click()
        else await page.goBack()
        await page.waitForURL(url => url.pathname === '/')
        await page.waitForFunction(() => !document.querySelector('.gallery-morph-content').inert)
        const result = await page.evaluate(() => {
          window.continuityObserver.disconnect()
          return { ...window.continuity, phases: [...window.continuity.phases] }
        })
        assert(result.initial > 0, 'return must use the visible gallery images')
        assert(result.phases.includes('animate'), 'return must exercise the morph')
        assert.deepEqual(result.removed, [], 'painted image nodes must survive until the return finishes')
        assert.equal(await page.locator('.gallery-morph-tile').count(), 0, 'overlay cleans up')
        assert.equal(await page.locator('[data-morph-hidden]').count(), 0, 'real images are revealed')
        assert.equal(await page.locator('[data-gallery-morph-header]').count(), 0, 'header hold cleans up')
        assert.deepEqual(errors, [])
      }
      await page.screenshot({ path: `${output}/${name}-${width}-returned-home.png` })
      await page.close()
      console.log(`${name} ${width}px: image continuity through header Home and browser Back passed`)
    }
  } finally { await browser.close() }
}

import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium, webkit } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'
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
      if (slug === 'jh-through-the-decades') await dialog.frameLocator('iframe').locator('#slot13 svg').waitFor()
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
    await card.scrollIntoViewIfNeeded()
    await card.click()
    await page.locator('dialog[open]').waitFor()
    assert.equal(new URL(page.url()).pathname, '/', 'homepage cards retain their dialogs')
    await page.getByRole('button', { name: 'Close preview', exact: true }).click()
    assert.deepEqual(errors, [])
    console.log(`${name}: current project dialogs, embedded player, reel control, deep links, and homepage dialogs passed`)
  } finally { await browser.close() }
}

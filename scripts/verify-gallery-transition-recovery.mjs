import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'
const browser = await chromium.launch({ headless: true })
try {
  for (const scenario of ['resize', 'interrupted', 'hidden-tab', 'slow', 'failed-images', 'keyboard', 'direct']) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
    const page = await context.newPage(), errors = []
    page.on('pageerror', e => errors.push(e.message))
    if (scenario === 'slow') await page.route(/\/gallery\.txt/, async route => { await new Promise(r => setTimeout(r, 900)); await route.continue() })
    if (scenario === 'failed-images') await page.route(/\/assets\/gallery\/(?:tiles\/)?previews\/.*\.webp/, route => route.abort())
    await page.goto(`${base}/${scenario === 'direct' ? 'gallery' : '#home/gallery'}`)
    if (scenario === 'direct') {
      await page.locator('.sg-surface').waitFor()
      assert.equal(await page.locator('.gallery-morph-tile').count(), 0)
      await page.locator('.site-header-home').click()
      await page.waitForURL(url => url.pathname === '/')
      assert.equal(await page.evaluate(() => history.state?.jhGalleryMorph ?? null), null)
    } else {
      await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
      await page.waitForTimeout(2200)
      if (scenario === 'slow') {
        // Defeat the early prefetch in this scenario by waiting on every gallery
        // payload, including the previously initiated request.
        await page.reload(); await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
      }
      if (scenario === 'keyboard') {
        const preserved = await page.locator('.home-gallery-action a').evaluate(a => {
          let native = false
          const observe = e => { native = !e.defaultPrevented; e.preventDefault() }
          a.addEventListener('click', observe, {once:true})
          a.dispatchEvent(new MouseEvent('click', {bubbles:true,cancelable:true,metaKey:true}))
          return native
        })
        assert(preserved, 'modified clicks keep native semantics')
        await page.locator('.home-gallery-action a').focus(); await page.keyboard.press('Enter')
      } else await page.locator('.home-gallery-action a').click()
      if (scenario === 'resize') {
        await page.waitForFunction(() => document.documentElement.dataset.galleryMorphPhase === 'animate')
        await page.setViewportSize({width:1100,height:800})
      }
      if (scenario === 'interrupted') {
        await page.waitForFunction(() => document.documentElement.dataset.galleryMorphPhase === 'animate')
        await page.goBack()
        await page.waitForURL(url => url.pathname === '/')
        await page.waitForFunction(() => !document.querySelector('.gallery-morph-content').inert)
        assert.equal(await page.locator('[data-morph-hidden]').count(), 0)
        assert.equal(await page.locator('.gallery-morph-tile').count(), 0)
        assert.deepEqual(errors, [])
        await context.close(); console.log('interrupted: passed'); continue
      }
      if (scenario === 'hidden-tab') {
        await page.waitForFunction(() => document.documentElement.dataset.galleryMorphPhase === 'animate')
        await page.evaluate(() => { Object.defineProperty(document, 'hidden', {configurable:true,value:true}); document.dispatchEvent(new Event('visibilitychange')) })
        await page.waitForTimeout(150)
        await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')) })
      }
      await page.waitForURL(url => url.pathname === '/gallery')
      await page.waitForFunction(() => !document.documentElement.dataset.galleryMorph && !document.querySelector('.gallery-morph-content').inert)
      await page.waitForFunction(() => !document.querySelector('.sg-gallery')?.inert)
      assert.equal(await page.locator('[data-morph-hidden]').count(), 0)
      assert.equal(await page.locator('.gallery-morph-tile').count(), 0)
      await page.locator('.sg-surface').focus(); const x = await page.locator('.sg-surface').getAttribute('data-x')
      await page.keyboard.press('ArrowRight')
      await page.waitForFunction(old => document.querySelector('.sg-surface').dataset.x !== old, x)
      await page.locator('.site-header-home').click()
      await page.waitForURL(url => url.pathname === '/')
      await page.waitForFunction(() => !document.querySelector('.gallery-morph-content').inert)
    }
    assert.deepEqual(errors, [])
    console.log(`${scenario}: passed`)
    await context.close()
  }
} finally { await browser.close() }

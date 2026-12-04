import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
const require = createRequire(import.meta.url)
const { chromium, webkit, firefox } = require('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'
const output = new URL('../tmp-verify-gallery-transition/', import.meta.url).pathname
await mkdir(output, { recursive: true })

for (const [name, browserType] of Object.entries({ chromium, webkit, firefox })) {
  const browser = await browserType.launch({ headless: true })
  try {
    for (const mobile of [false, true]) {
      const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 1000 },
        colorScheme: mobile ? 'dark' : 'light', hasTouch: mobile })
      const page = await context.newPage(), errors = []
      page.on('pageerror', e => errors.push(e.message))
      const home = async () => {
        await page.goto(`${base}/#home/gallery`)
        await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
        await page.waitForFunction(() => [...document.querySelectorAll('.home-project-image img')].some(i => i.complete && i.naturalWidth))
        await page.waitForTimeout(2200)
      }
      const settled = async (path) => {
        await page.waitForURL(url => url.pathname === path)
        await page.waitForFunction(() => !document.documentElement.dataset.galleryMorph && !document.querySelector('.gallery-morph-content').inert)
        await page.waitForTimeout(80)
      }
      await home()
      // Exercise a fractional offset and partially visible images, away from the initial copy.
      await page.locator('.home-gallery-track').evaluate(track => {
        track.style.scrollSnapType = 'none'; track.scrollLeft += 137.25
      })
      await page.waitForTimeout(250)
      const before = await page.evaluate(() => ({ y: scrollY, x: document.querySelector('.home-gallery-track').scrollLeft,
        header: document.querySelector('.site-header-home').getBoundingClientRect().x }))
      // Sample every frame, rather than relying on a fixed timeout under browser load.
      await page.evaluate(() => {
        window.morphSamples = []
        window.sampleMorph = true
        const sample = () => {
          window.morphSamples.push({ phase: document.documentElement.dataset.galleryMorphPhase,
            count: document.querySelectorAll('.gallery-morph-tile').length,
            ids: [...document.querySelectorAll('.gallery-morph-tile')].map(e => e.dataset.project),
            header: document.querySelector('.site-header-home')?.getBoundingClientRect().x })
          if (window.sampleMorph) requestAnimationFrame(sample)
        }; sample()
      })
      await page.locator('.home-gallery-action a').click()
      await page.waitForFunction(() => document.documentElement.dataset.galleryMorphPhase === 'animate')
      await page.waitForTimeout(180)
      await page.screenshot({ path: `${output}/${name}-${mobile ? 'mobile' : 'desktop'}-mid.png` })
      await settled('/gallery')
      assert.equal(await page.locator('.sg-gallery').getAttribute('data-view'), 'sphere')
      assert.equal(await page.evaluate(() => document.activeElement?.tagName), 'H1')
      const samples = await page.evaluate(() => { window.sampleMorph = false; return window.morphSamples })
      assert(samples.some(s => s.phase === 'animate' && s.count > 0), 'visible images must actually morph')
      assert(samples.every(s => new Set(s.ids).size === s.ids.length), 'a project has only one moving copy')
      const galleryHeader = await page.locator('.site-header-home').evaluate(e => e.getBoundingClientRect().x)
      assert(galleryHeader < before.header - 1, 'gallery uses its own smaller gutter')
      assert(samples.every(s => s.header === undefined || (s.header >= galleryHeader - 1 && s.header <= before.header + 1)), 'header eases between margins without overshoot')
      assert(samples.some(s => s.header < before.header - 1 && s.header > galleryHeader + 1), 'header has intermediate positions')
      await page.locator('.sg-surface').focus(); await page.keyboard.press('ArrowRight')
      await page.waitForTimeout(300)
      await page.locator('.site-header-home').click()
      await page.waitForFunction(() => document.documentElement.dataset.galleryMorphPhase === 'animate')
      await settled('/')
      const after = await page.evaluate(() => ({y: scrollY,x:document.querySelector('.home-gallery-track').scrollLeft,focus:document.activeElement?.textContent}))
      assert(Math.abs(after.y-before.y) < 2, `vertical position: ${after.y} vs ${before.y}`)
      assert(Math.abs(after.x-before.x) < 2, `carousel offset: ${after.x} vs ${before.x}`)
      assert.equal(after.focus, 'Browse the gallery')
      assert(Math.abs(await page.locator('.site-header-home').evaluate(e => e.getBoundingClientRect().x) - before.header) < 1, 'home gutter restores')
      await page.goForward(); await settled('/gallery')
      await page.goBack(); await settled('/')
      assert(Math.abs(await page.evaluate(() => scrollY)-before.y) < 2)
      // Rapid activation cannot create a second history entry or leave a lock.
      await page.locator('.home-gallery-action a').evaluate(a => { a.click(); a.click() })
      await settled('/gallery'); await page.goBack(); await settled('/')
      // A flat-grid preference is respected, with an opacity-only entrance.
      await page.evaluate(() => sessionStorage.setItem('jh-gallery-view-v1', JSON.stringify({view:'grid',x:0,y:0})))
      await page.locator('.home-gallery-action a').click(); await settled('/gallery')
      assert.equal(await page.locator('.sg-gallery').getAttribute('data-view'),'grid')
      await page.locator('.site-header-home').click(); await settled('/')
      await page.emulateMedia({reducedMotion:'reduce'})
      await page.locator('.home-gallery-action a').click(); await settled('/gallery')
      assert.equal(await page.locator('.gallery-morph-tile').count(),0)
      await page.locator('.site-header-home').click(); await settled('/')
      assert.equal(await page.locator('[data-morph-hidden]').count(),0)
      assert.deepEqual(errors,[])
      await context.close()
      console.log(`${name} ${mobile ? 'mobile dark' : 'desktop light'}: morph, reverse, history, offset, header, grid and reduced motion passed`)
    }
  } finally { await browser.close() }
}

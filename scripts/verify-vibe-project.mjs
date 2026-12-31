// Run against the exported site with the same PREVIEW_URL as audit:performance.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium, webkit } from 'playwright-core'

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:8788'
const output = 'tmp-verify-vibe-project'
await mkdir(output, { recursive: true })
const button = (root, name) => root.getByRole('button', { name, exact: true })

async function edit(root, page) {
  await root.locator('.vibe-card-beam .vibe-cta').click()
  const text = button(root, 'Text Effects')
  const field = root.getByLabel('Glyph text')
  await text.click()
  const initial = await field.inputValue()
  await field.fill('RIPPLE')
  await field.blur()
  await button(root, 'Undo').click()
  await text.click()
  assert.equal(await field.inputValue(), initial)
  await field.fill('ECHO')
  await field.blur()
  await button(root, 'Reset to the default vibe').click()
  await text.click()
  assert.equal(await field.inputValue(), initial)
  await field.fill('SWIRL')
  await field.blur()
  await button(root, 'Undo').waitFor()
  await field.press('Escape')
  await field.waitFor({ state: 'hidden' })
  assert(await text.isVisible(), 'Escape dismisses just the tool panel')
  await page.waitForFunction(() =>
    JSON.parse(sessionStorage.getItem('jh-vibe-session-v1'))?.memento?.config.glyphText === 'SWIRL')
  return page.evaluate(() => JSON.parse(sessionStorage.getItem('jh-vibe-session-v1')).memento)
}

for (const [name, type] of Object.entries({ chromium, webkit })) {
  const browser = await type.launch()
  try {
    const errors = []
    for (const home of [true, false]) {
      const page = await browser.newPage({
        viewport: { width: 1440, height: 900 }, colorScheme: home ? 'dark' : 'light',
      })
      page.setDefaultTimeout(15000)
      page.on('pageerror', error => errors.push(error.message))
      await page.route('**/api/creations', r => r.fulfill({ json: { creations: [] } }))
      await page.goto(base + (home ? '/#home/gallery' : '/gallery'))
      const tile = page.locator(home
        ? '.home-gallery-slide:not([aria-hidden]) a[href="/gallery/vibe"]'
        : '.sg-surface a[href="/gallery/vibe"][data-nearest="true"]')
      if (home) {
        await page.waitForFunction(() => document.querySelector('.home-gallery-track')?.scrollLeft > 0)
        assert.equal(await page.locator('[data-slot="vibe"], [id="home/vibe"], .vibe-experience, #site-menu a[href*="vibe"]').count(), 0)
      }
      await tile.locator('img').evaluate(img => img.decode())
      await page.screenshot({ path: `${output}/${name}-${home ? 'carousel' : 'gallery'}.png` })
      await tile.hover()
      await page.waitForFunction(el => el.querySelector('video')?.currentTime > 0.1, await tile.elementHandle())
      assert.match(await tile.locator('video').getAttribute('src'), home ? /vibe-dark\.mp4/ : /vibe\.mp4/)
      await tile.click()
      const dialog = page.locator('dialog[open][data-project="vibe"]')
      const frame = dialog.frameLocator('iframe')
      await frame.locator('[data-embedded="true"]').waitFor()
      assert.equal(await frame.locator('.site-header, .home-page').count(), 0)
      await edit(frame, page)
      await page.screenshot({ path: `${output}/${name}-${home ? 'home' : 'sphere'}-editor.png` })
      await button(frame, 'Text Effects').press('Escape')
      await dialog.waitFor({ state: 'hidden' })
      await page.waitForFunction(el => el === document.activeElement, await tile.elementHandle())
      await page.close()
      console.log(name, home ? 'carousel' : 'sphere', 'preview, edit, undo, reset, Escape and focus passed')
    }

    const phone = await browser.newPage({
      viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true,
    })
    phone.setDefaultTimeout(15000)
    phone.on('pageerror', error => errors.push(error.message))
    await phone.route('**/api/creations', r => r.fulfill({ json: { creations: [] } }))
    await phone.goto(base + '/gallery')
    const project = phone.locator('.sg-surface a[href="/gallery/vibe"][data-nearest="true"]')
    await project.tap()
    const preview = phone.locator('dialog[open][data-project="vibe"]')
    const studio = preview.frameLocator('iframe')
    await studio.locator('[data-embedded="true"]').waitFor()
    await phone.screenshot({ path: `${output}/${name}-phone-invitation.png` })
    await studio.locator('.vibe-card-beam .vibe-cta').tap()
    await button(studio, 'Text Effects').tap()
    await studio.getByLabel('Glyph text').waitFor()
    await phone.screenshot({ path: `${output}/${name}-phone-tools.png` })
    await button(preview, 'Close preview').tap()
    await preview.waitFor({ state: 'hidden' })
    await phone.close()
    console.log(name, 'compact phone dialog and touch controls passed')

    const page = await browser.newPage({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
      colorScheme: 'dark', reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(15000)
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(base + '/gallery/vibe')
    await page.locator('.vibe-card-beam .vibe-cta').waitFor()
    assert.equal(await page.locator('.home-page').count(), 0)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await page.screenshot({ path: `${output}/${name}-mobile.png` })
    const memento = await edit(page, page)
    await page.screenshot({ path: `${output}/${name}-mobile-editor.png` })
    await page.route('**/api/creations/example', r => r.fulfill({ json: { state: memento } }))
    await page.evaluate(() => sessionStorage.removeItem('jh-vibe-session-v1'))
    await page.goto(base + '/?memento=example#vibe')
    await page.waitForURL(base + '/gallery/vibe?memento=example')
    await button(page, 'Text Effects').click()
    assert.equal(await page.getByLabel('Glyph text').inputValue(), 'SWIRL')
    await page.goto(base + '/#home/vibe')
    await page.waitForURL(base + '/gallery/vibe')
    await page.locator('.vibe-card-beam .vibe-cta').waitFor()
    await button(page, 'Menu').click()
    assert.equal(await page.locator('#site-menu a[href*="vibe"]').count(), 0)
    await page.locator('#site-menu a[href="/#work"]').click()
    await page.locator('.work-experience').waitFor()
    assert.deepEqual(errors, [])
    console.log(name, 'mobile editing, old bookmarks, saved composition and navigation passed')
  } finally {
    await browser.close()
  }
}

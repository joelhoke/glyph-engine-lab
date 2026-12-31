import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
const { chromium, webkit } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'

// Include the lazy thumbnails well below the fold in the catalog checks.
async function decodePlates(plates) {
  await plates.evaluateAll(images => Promise.all(images.map(async image => {
    image.loading = 'eager'
    try { await image.decode() } catch { throw Error(`Could not decode ${image.src}`) }
  })))
}

async function checkMobileTreely(page) {
  const url = `${base}/gallery/treely?species=nephelium-lappaceum`
  const pixels = () => page.locator('#tree').evaluate(canvas => ({
    scale: canvas.width / canvas.clientWidth,
    area: canvas.width * canvas.height,
  }))

  // Resume mid-drop so this measures active playback, not a still frame.
  await page.goto(`${url}&t=1&flight=0.736`)
  await page.getByRole('slider', { name: 'Dispersal stage' }).waitFor()
  const start = Number(await page.locator('#growth').inputValue())
  await page.locator('#play').tap()
  await page.waitForFunction(start => Number(document.querySelector('#growth').value) > start, start)
  const falling = await pixels()
  assert(falling.scale > 1.3 && falling.area <= 1_500_000, 'high-density fruit playback stays within budget')

  // Even with an animated breeze the paused seedling should regain detail.
  await page.goto(`${url}&t=0.16`)
  await page.getByRole('button', { name: 'Play growth' }).waitFor()
  await page.waitForFunction(() => {
    const canvas = document.querySelector('#tree')
    return canvas.width > canvas.clientWidth * 2
  })
  const paused = await pixels()
  assert(paused.area <= 1_500_000, 'paused seedling respects the same pixel budget')
}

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
  // The full Chromium build can use the GPU for Treely's WebGL 2 scenes.
  const browser = await type.launch({ headless: true, channel: type === chromium ? 'chromium' : undefined })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', colorScheme: 'light' })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(`${base}/gallery`)
    for (const slug of ['optix', 'inkblot', 'fruitly', 'treely', 'jh-through-the-decades', 'neon-sign', 'particle-flow', 'pettyshetty']) {
      const tile = page.locator(`.sg-tile[data-tile-key][href="/gallery/${slug}"]`)
      await tile.click()
      const dialog = page.locator('dialog[open]')
      await dialog.waitFor()
      assert.equal(new URL(page.url()).pathname, '/gallery', 'ordinary clicks retain the gallery')
      const src = await dialog.locator('iframe').first().getAttribute('src')
      assert(src.includes(slug === 'pettyshetty' ? '/play/pettyshetty/' : `/gallery/${slug}`))
      if (slug === 'fruitly') {
        const studio = dialog.frameLocator('iframe')
        await studio.getByRole('heading', { name: 'Royal Gala' }).waitFor()
        assert(await studio.locator('#fullscreen').isHidden())
        assert.equal(await studio.locator('#back').count(), 0)
        await studio.locator('#section').click()
        await studio.getByRole('button', { name: 'Lengthwise' }).click()
        await studio.locator('#long[aria-pressed="true"]').waitFor()
        await page.emulateMedia({ colorScheme: 'dark' })
        await studio.locator('#app[data-theme="dark"] #long[aria-pressed="true"]').waitFor()
        await page.keyboard.press('Escape')
        await studio.locator('#section[aria-expanded="false"]').waitFor()
        assert(await dialog.isVisible(), 'Escape closes the section tools before the preview')
        await page.emulateMedia({ colorScheme: 'light' })
        await studio.locator('#atlas').click()
        const specimens = studio.locator('#cards img')
        assert.equal(await specimens.count(), 495)
        await decodePlates(specimens)
        await studio.locator('#librarySearch').fill('Valencia')
        await studio.locator('[data-variety="valencia"]').click()
        await studio.getByRole('heading', { name: 'Valencia' }).waitFor()
        await studio.locator('#atlas').click()
        await studio.locator('#librarySearch').fill('Chandler')
        await studio.locator('[data-variety="juglansRegia-chandler"]').click()
        await studio.getByRole('heading', { name: 'Chandler' }).waitFor()
        await studio.locator('#notes').click()
        await studio.locator('#seedLabel svg').waitFor()
        await page.keyboard.press('Escape')
        await studio.locator('#darkMode').click()
        await studio.getByRole('button', { name: 'View on tree' }).click()
        await studio.locator('#app[data-theme="dark"] #treeVariety').waitFor()
        assert.equal(await studio.locator('#treeVariety').inputValue(), 'juglansRegia-chandler')
        assert.equal(await studio.locator('.gallery-back').count(), 0, 'the tree stays embedded in the gallery')
        assert(await studio.locator('#fullscreen').isHidden())
        // The studio should use the current tree theme, even if the transfer URL was dark.
        await studio.locator('#lightMode').click()
        await studio.locator('#fruitly-open').click()
        await studio.locator('dialog[open] #app[data-theme="light"] #name').filter({ hasText: 'Chandler' }).waitFor()
        await page.keyboard.press('Escape')
      }
      if (slug === 'treely') {
        const atlas = dialog.frameLocator('iframe')
        await atlas.getByRole('heading', { name: 'Stone pine' }).waitFor()
        await atlas.locator('#app[data-theme="light"] #lightMode[aria-pressed="true"]').waitFor()
        await atlas.getByRole('button', { name: 'Play lifecycle' }).click()
        await atlas.getByRole('button', { name: 'Pause growth' }).click()
        await atlas.getByRole('slider', { name: 'Growth stage' }).fill('750')
        await atlas.getByText('75%', { exact: true }).waitFor()
        await page.emulateMedia({ colorScheme: 'dark' })
        await atlas.locator('#app[data-theme="dark"] #darkMode[aria-pressed="true"]').waitFor()
        assert.equal(await atlas.locator('#growth').inputValue(), '750', 'system theme changes preserve the stage')
        await page.emulateMedia({ colorScheme: 'light' })
        await atlas.locator('#app[data-theme="light"]').waitFor()
        await atlas.getByRole('button', { name: 'Species', exact: true }).click()
        const plates = atlas.locator('#cards img')
        assert.equal(await plates.count(), 408)
        assert.equal(await atlas.locator('#resultCount').textContent(), '505 entries · 408 species · 97 varieties')
        await decodePlates(plates)
        await atlas.getByRole('button', { name: 'Flowers & fruit' }).click()
        assert.equal(await atlas.locator('#cards img:visible').count(), 341)
        await decodePlates(plates)
        await atlas.getByRole('button', { name: 'All species' }).click()
        await atlas.getByRole('button', { name: 'American sycamore', exact: true }).click()
        await atlas.getByRole('heading', { name: 'American sycamore' }).waitFor()
        await atlas.locator('#inspect').click()
        await atlas.locator('[data-focus="fruit"]').click()
        await atlas.locator('#fruit-section').click()
        await atlas.locator('#fruit-section[aria-pressed="true"][aria-busy="false"]').waitFor()
        await atlas.locator('#fruitly-open').click()
        const studio = atlas.locator('dialog[open][aria-label="Fruitly specimen studio"]')
        await studio.locator('#section[aria-pressed="true"][aria-expanded="true"]').waitFor()
        await page.keyboard.press('Escape')
        await studio.locator('#section[aria-expanded="false"]').waitFor()
        await page.keyboard.press('Escape')
        await studio.waitFor({ state: 'hidden' })
        assert(await atlas.locator('#panel').isVisible(), 'Escape returns to the tree inspector')
        assert(await dialog.isVisible(), 'leaving Fruitly preserves the gallery preview')
        await atlas.getByRole('button', { name: 'Species', exact: true }).click()
        await atlas.getByRole('button', { name: 'Black locust', exact: true }).click()
        // Compare both starting points at the same position on the growth timeline.
        for (const [name, stage] of [['Root lifecycle', /^Root sucker$/], ['Seed lifecycle', /^Seed$/]]) {
          await atlas.getByRole('button', { name }).click()
          await atlas.getByRole('button', { name: 'Pause growth' }).click()
          await atlas.getByRole('slider', { name: 'Growth stage' }).fill('34')
          await atlas.locator('#stage').filter({ hasText: stage }).waitFor()
          await atlas.getByRole('button', { name: 'Choose another lifecycle' }).click()
        }
        await atlas.getByRole('button', { name: 'Species', exact: true }).click()
        await atlas.getByRole('button', { name: 'Globe', exact: true }).click()
        await atlas.locator('#globe canvas[data-relief="ready"]').waitFor()
        const trees = atlas.locator('#globe .open-tree')
        assert.equal(await trees.count(), 408)
        await decodePlates(trees.locator('img'))
        await atlas.getByRole('button', { name: 'Houseplants' }).click()
        await atlas.getByRole('searchbox', { name: 'Search species' }).fill('Ficus lyrata')
        assert.equal(await trees.count(), 1)
        await atlas.getByRole('button', { name: 'View Fiddle-leaf fig', exact: true }).click()
        await atlas.getByRole('heading', { name: 'Fiddle-leaf fig' }).waitFor()
        await atlas.getByRole('button', { name: 'Species', exact: true }).click()
        await page.keyboard.press('Escape')
        await atlas.locator('#panel').waitFor({ state: 'hidden' })
        assert(await dialog.isVisible(), 'Escape closes the atlas panel before the preview')
        await checkFullscreen(page)
      }
      if (slug === 'jh-through-the-decades') {
        await dialog.frameLocator('iframe').locator('#slot13 svg').waitFor()
        await checkFullscreen(page)
      }
      if (slug === 'pettyshetty') assert(await dialog.getByRole('button', { name: 'Watch reel', exact: true }).isVisible())
      await dialog.getByRole('button', { name: 'Close preview', exact: true }).click()
      await page.waitForFunction(() => !document.querySelector('.sg-gallery').inert)
      // React restores focus in the dialog cleanup after the gallery becomes interactive.
      await tile.and(page.locator(':focus')).waitFor({ timeout: 5000 })
      assert(await tile.evaluate(el => el === document.activeElement), `${slug} regains keyboard focus`)
    }
    await page.goto(`${base}/gallery?project=pettyshetty`)
    await page.locator('dialog[open] iframe[src*="/play/pettyshetty/"]').waitFor()
    await page.getByRole('button', { name: 'Close preview', exact: true }).click()
    await page.waitForFunction(() => !document.querySelector('.sg-gallery').inert)
    await page.goto(`${base}/#home/gallery`)
    const card = page.locator('.home-gallery-slide:not([aria-hidden]) a[href="/gallery/fruitly"]')
    await page.waitForFunction(() => document.querySelector('.home-gallery-track')?.scrollLeft > 0)
    await card.scrollIntoViewIfNeeded()
    await card.click()
    const fruitly = page.frameLocator('dialog[open] iframe[title="Fruitly"]')
    await fruitly.getByRole('heading', { name: 'Royal Gala' }).waitFor()
    assert.equal(new URL(page.url()).pathname, '/', 'homepage cards retain their dialogs')
    await page.setViewportSize({ width: 844, height: 390 })
    assert((await page.locator('dialog[open] iframe').boundingBox()).height > 300, 'landscape preview leaves room for the specimen')
    await fruitly.getByRole('button', { name: 'Play lifecycle' }).click()
    await fruitly.getByRole('button', { name: 'Pause development' }).click()
    await page.keyboard.press('Escape')
    await card.and(page.locator(':focus')).waitFor({ timeout: 5000 })
    assert.deepEqual(errors, [])
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 })
    await mobile.goto(`${base}/gallery/fruitly?variety=navel&theme=dark`)
    await mobile.getByRole('heading', { name: 'Washington Navel' }).waitFor()
    await mobile.locator('#app[data-theme="dark"] #section').tap()
    await mobile.getByRole('button', { name: 'Across', exact: true }).tap()
    await mobile.locator('#slice[aria-busy="false"] #across[aria-pressed="true"]').waitFor()
    await mobile.getByRole('link', { name: 'Back to gallery' }).tap()
    await mobile.waitForURL(`${base}/gallery`)
    // Hand off an automatic theme without pinning the current system preference.
    await mobile.emulateMedia({ colorScheme: 'light' })
    await mobile.goto(`${base}/gallery/fruitly?variety=juglansRegia-chandler`)
    await mobile.getByRole('button', { name: 'View on tree' }).tap()
    await mobile.locator('#app[data-theme="light"] #treeVariety').waitFor({ state: 'attached' })
    assert.equal(new URL(mobile.url()).pathname, '/gallery/treely')
    await mobile.emulateMedia({ colorScheme: 'dark' })
    await mobile.locator('#app[data-theme="dark"] #darkMode[aria-pressed="true"]').waitFor({ state: 'attached' })
    await mobile.goto(`${base}/gallery?project=jh-through-the-decades`)
    await mobile.frameLocator('dialog[open] iframe').locator('#slot13 svg').waitFor()
    await checkFullscreen(mobile, true)
    await mobile.goto(`${base}/gallery/treely?view=globe`)
    await mobile.locator('#globe canvas[data-relief="ready"]').waitFor()
    assert(await mobile.locator('#panel').evaluate(panel => panel.scrollHeight <= panel.clientHeight + 1),
      'the globe and its attribution fit below the filters')
    await mobile.getByRole('searchbox', { name: 'Search species' }).fill('Rapa Nui')
    await mobile.getByRole('button', { name: 'View Toromiro', exact: true }).tap()
    await mobile.getByRole('heading', { name: 'Toromiro' }).waitFor()
    await checkMobileTreely(mobile)
    await mobile.emulateMedia({ colorScheme: 'light' })
    await mobile.goto(`${base}/gallery/treely?species=acer-saccharum&season=0.656&theme=dark`)
    await mobile.getByRole('heading', { name: 'Sugar maple' }).waitFor()
    assert.equal(await mobile.locator('#app').getAttribute('data-theme'), 'dark', 'shared links override the system')
    await mobile.getByRole('button', { name: 'Light mode' }).tap()
    assert.equal(new URL(mobile.url()).searchParams.get('theme'), 'light')
    await mobile.emulateMedia({ colorScheme: 'dark' })
    await mobile.getByRole('button', { name: 'Habitat' }).tap()
    assert.equal(new URL(mobile.url()).searchParams.get('setting'), 'habitat')
    assert(await mobile.locator('#appearance').isHidden())
    await mobile.getByRole('button', { name: 'Terrarium', exact: true }).tap()
    assert.equal(await mobile.locator('#app').getAttribute('data-theme'), 'light', 'manual mode survives system and habitat changes')
    await mobile.getByRole('link', { name: 'Back to gallery' }).tap()
    await mobile.waitForURL(`${base}/gallery`)
    console.log(`${name}: project dialogs, fullscreen controls, touch, player, reel, deep links, and homepage dialogs passed`)
  } finally { await browser.close() }
}

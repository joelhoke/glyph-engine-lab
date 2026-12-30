// Run against a fresh Pages export with Chrome installed.
import assert from 'node:assert/strict'
import { readFile, mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isDeepStrictEqual } from 'node:util'
import { chromium } from 'playwright-core'
import { palettes, previewUrl, studies } from '../components/gallery/kaleidoscope/studio.ts'

const bloom = JSON.parse(await readFile('components/gallery/kaleidoscope/amber-bloom.kaleidoscope.json', 'utf8'))
assert(bloom.study.tracks.camera.some(key => key.value.pitch === -80), 'Card source still has the original camera move')
const front = { pitch: 0, yaw: 0, zoom: 1 }
const liveBloom = structuredClone(bloom)
liveBloom.version = 2
liveBloom.study.composition = { layout: 'single', columns: 1, rows: 1, gap: 0, background: '#000000', frames: [{}] }
liveBloom.study.values.camera = front
delete liveBloom.study.tracks.camera
const titles = ['Amber Bloom', 'Mint Halo', 'Cyan Tide', 'Event Horizon']
const base = process.argv[2] || 'http://127.0.0.1:8788'
const path = '/gallery/kaleidoscope'
const qa = await mkdtemp(join(tmpdir(), 'kaleidoscope-qa-'))
const browser = await chromium.launch({ channel: 'chrome' })
const desktop = { width: 1440, height: 980 }
const context = await browser.newContext({ viewport: desktop, colorScheme: 'light', reducedMotion: 'reduce' })
const errors = []
context.on('page', p => {
  p.on('pageerror', e => errors.push(e.message))
  p.on('console', m => { if (m.type() === 'error' && /shader|WebGL|hydration/i.test(m.text())) errors.push(m.text()) })
})
const page = await context.newPage()
page.setDefaultTimeout(12000)
const button = (root, name) => root.getByRole('button', { name, exact: true })
const palette = root => root.getByRole('combobox', { name: 'Palette', exact: true })
const paletteList = root => root.getByRole('listbox', { name: 'Palette', exact: true })
const background = root => root.getByLabel('Background', { exact: true })
const canvas = root => root.locator('[data-render-state="ready"] canvas')
const rotation = root => root.getByRole('slider', { name: 'Barrel rotation' })
const frame = root => canvas(root).evaluate(async el => {
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  return el.toDataURL('image/webp', .5)
})
const shot = name => page.screenshot({ path: join(qa, name + '.png') })
const projectCard = route => route === '/gallery'
  ? page.getByRole('list', { name: 'All gallery works' }).locator(`a[href="${path}"]`)
  : page.getByRole('region', { name: 'Gallery projects' }).locator(`li:not([aria-hidden="true"]) a[href="${path}"]`)

async function checkOrientations(root) {
  const group = root.getByRole('group', { name: 'Orientation', exact: true })
  assert.deepEqual(await group.getByRole('button').allTextContents(), ['Single', 'Side by side', 'Stacked'])
  assert.equal(await button(group, 'Single').getAttribute('aria-pressed'), 'true')
  const single = await frame(root)
  await button(group, 'Side by side').click()
  const side = await frame(root)
  await button(group, 'Stacked').click()
  assert.equal(new Set([single, side, await frame(root)]).size, 3, 'All layouts render while paused')
  await button(root, 'Undo').click()
  assert(side === await frame(root))
  await button(root, 'Undo').click()
  assert(single === await frame(root))
}

async function checkPalettes(root) {
  const field = palette(root), list = paletteList(root)
  const original = await frame(root)
  await field.click()
  const options = list.getByRole('option')
  assert.deepEqual(await options.allTextContents(), palettes.map(p => p.name))
  const gradients = await options.locator('span').evaluateAll(swatches =>
    swatches.map(s => getComputedStyle(s).backgroundImage))
  assert.equal(new Set(gradients).size, palettes.length)
  assert(gradients.every(s => s.startsWith('linear-gradient(')))
  await field.press('End')
  await field.press('Escape')
  await list.waitFor({ state: 'hidden' })
  assert.equal(await field.getAttribute('aria-expanded'), 'false')
  assert(original === await frame(root), 'Browsing palettes and pressing Escape leaves the artwork alone')
  await field.click()
  await list.getByRole('option', { name: 'Supernova' }).click()
  assert.equal(await field.locator('span').first().evaluate(s => getComputedStyle(s).backgroundImage), gradients[1])
  assert(original !== await frame(root), 'Choosing a palette updates the glass')
  await button(root, 'Undo').click()
  assert(original === await frame(root), 'Undo restores the palette')
}

async function checkBackground() {
  // Only sample the middle of the frame so a colored border cannot pass.
  const peachFraction = art => art.evaluate(async canvas => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const sample = document.createElement('canvas')
    sample.width = sample.height = 128
    const ctx = sample.getContext('2d')
    const { width, height } = canvas
    ctx.drawImage(canvas, width / 4, height / 4, width / 2, height / 2, 0, 0, 128, 128)
    const pixels = ctx.getImageData(0, 0, 128, 128).data
    let count = 0
    for (let i = 0; i < pixels.length; i += 4) {
      if (Math.max(255 - pixels[i], Math.abs(197 - pixels[i + 1]), Math.abs(171 - pixels[i + 2])) <= 24) count++
    }
    return count / (128 * 128)
  })
  const original = await frame(page)
  const color = '#ffc5ab'
  await background(page).fill(color)
  const preview = await peachFraction(canvas(page))
  assert(preview > .1 && preview < .9, 'Background appears between pieces of glass in the preview')
  const link = page.getByRole('link', { name: 'Open full studio' })
  const [editor] = await Promise.all([page.waitForEvent('popup'), link.click()])
  try {
    await editor.locator('#composition-tab').click()
    assert.equal(await editor.inputValue('#frame-gap'), '0')
    assert.equal(await editor.inputValue('#background-hex'), color)
    const studio = await peachFraction(editor.locator('#art'))
    assert(studio > .1 && studio < .9, 'Studio renders the background at zero spacing')
    assert.equal((await downloadProject(editor)).study.composition.background, color)
  } finally { await editor.close() }
  await button(page, 'Undo').click()
  assert.equal(await background(page).inputValue(), '#000000')
  assert(original === await frame(page), 'Undo restores the original glass and black background')
}

async function checkCamera() {
  const locked = await page.evaluate(async ({ previewUrl, settings, camera, front }) => {
    const canvas = document.createElement('canvas')
    const preview = (await import(previewUrl)).createPreview(canvas)
    function image(study, time, track) {
      preview.update(study, track)
      preview.draw(384, 216, time)
      return canvas.toDataURL()
    }
    try {
      return settings.every(study => camera.slice(1).every(({ time }) => {
        const actual = image(study, time)
        return actual === image(study, time, [{ time: 0, value: front }]) && actual !== image(study, time, camera)
      }))
    } finally { preview.dispose() }
  }, { previewUrl, settings: studies.filter(s => ['bloom', 'mint'].includes(s.study)), camera: bloom.study.tracks.camera, front })
  assert(locked, 'The live renderer stays face-on at both camera extremes in the card animation')
}

async function turn(root) {
  const art = canvas(root)
  await art.scrollIntoViewIfNeeded()
  const box = await art.boundingBox()
  const start = box.x + box.width * .3, y = box.y + box.height * .5
  const before = await frame(root)
  const initial = Number(await rotation(root).inputValue())
  await page.mouse.move(start, y)
  await page.mouse.down()
  await page.mouse.move(start + 70, y, { steps: 8 })
  await page.mouse.up()
  assert(Math.abs(Number(await rotation(root).inputValue()) - initial - 15.4) < .3, 'Drag turns the barrel')
  assert(before !== await frame(root), 'The glass moves while paused')
}

async function downloadProject(editor) {
  await editor.locator('#export').click()
  await editor.locator('#json-tab').click()
  const [download] = await Promise.all([editor.waitForEvent('download'), editor.locator('#begin-export').click()])
  return JSON.parse(await readFile(await download.path(), 'utf8'))
}

async function checkDefault() {
  const link = page.getByRole('link', { name: 'Open full studio' })
  const [editor] = await Promise.all([page.waitForEvent('popup'), link.click()])
  try {
    assert(isDeepStrictEqual(await downloadProject(editor), liveBloom), 'Only the camera animation is removed from Amber Bloom')
    await editor.locator('#create-study').click()
    assert.deepEqual(await editor.locator('.template span').allTextContents(), titles)
  } finally { await editor.close() }
}

async function checkVariations() {
  const launch = async () => {
    const [editor] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link', { name: 'Open full studio' }).click()])
    await editor.locator('#art').waitFor()
    return editor
  }
  const older = await launch()
  await page.bringToFront()
  await page.locator('summary').click()
  const scale = page.getByRole('slider', { name: 'Glass scale' })
  await scale.press('ArrowRight')
  const factor = Number(await scale.inputValue()) / 100
  const newer = await launch()
  const { study } = await downloadProject(newer)
  assert.equal(study.tracks.camera, undefined)
  assert.deepEqual(study.values.camera, front)
  assert.deepEqual(study.tracks.spacing, bloom.study.tracks.spacing)
  assert.deepEqual(study.tracks.size, bloom.study.tracks.size.map(key => ({ ...key, value: key.value * factor })))
  await newer.close()
  await older.close()
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('kaleidoscope.library.3')).entries)
  assert(saved.some(e => e.edit.name === study.name), 'Closing the older tab preserves the new variation')
  await button(page, 'Undo').click()
  await page.locator('summary').click()
}

async function checkStudio(root) {
  const link = root.getByRole('link', { name: 'Open full studio' })
  const params = new URLSearchParams(new URL(await link.getAttribute('href'), base).hash.slice(1))
  const [editor] = await Promise.all([page.waitForEvent('popup'), link.click()])
  try {
    await editor.locator('#art').waitFor()
    assert.equal(await editor.getByRole('link', { name: 'Joel Hoke home' }).getAttribute('href'), '/')
    assert(await editor.locator('#render-error').isHidden())
    const layout = params.get('layout')
    await editor.locator('#composition-tab').click()
    assert.equal(await editor.locator('#layout-' + layout).getAttribute('aria-pressed'), 'true')
    await editor.locator('#optics-tab').click()
    await editor.locator('#open-editor').click()
    await editor.locator('#add-piece').click()
    await editor.getByText('+ Bead', { exact: true }).click()
    await editor.locator('#done-editor').click()
    const { study, playhead, version } = await downloadProject(editor)
    assert.equal(version, 2)
    assert.equal(study.composition.layout, layout)
    assert.equal(study.composition.background, params.get('background'))
    assert.equal(study.composition.columns, layout === 'side' ? 2 : 1)
    assert.equal(study.composition.rows, layout === 'stacked' ? 2 : 1)
    assert.equal(study.motion, 'outward')
    assert.equal(study.tracks.camera, undefined)
    assert.deepEqual(study.values.camera, front)
    if (params.get('study') === 'tide') {
      assert.equal(study.seed, 24816)
      assert.deepEqual(study.tracks.rotation, [
        { time: 0, value: Number(params.get('rotation')) },
        { time: 377 / 60, value: Number(params.get('rotation')) + 11 },
      ], 'Barrel edits move both keys together')
    } else {
      assert.equal(study.seed, 70338)
      assert.equal(study.values.symmetry, 10)
      assert.equal(study.values.phase, 225)
    }
    assert.equal(study.pieces.at(-1).form, 0, 'Added a glass bead')
    for (const key of ['mirrors', 'triangle', 'rotation', 'palette', 'glow']) {
      assert.equal(study[key] ?? study.values[key], Number(params.get(key)), 'Studio preserves ' + key)
    }
    assert(Math.abs(playhead - Number(params.get('time'))) < .02, 'Keeps the paused frame')
    await editor.screenshot({ path: join(qa, 'studio.png') })
    await editor.locator('#customize-palette').click()
    await editor.getByLabel('Glass base hex').fill('#23a177')
    await editor.getByLabel('Glass base hex').press('Enter')
    const custom = await downloadProject(editor)
    assert.equal(custom.study.values.palette[1], '23a177')
    assert.deepEqual(custom.study.composition, study.composition)
  } finally { await editor.close() }
}

try {
  console.log('Screenshots in', qa)
  await page.goto(base + path)
  await canvas(page).waitFor()
  await button(page, 'Play').waitFor()
  const start = await frame(page)
  const originalRotation = await rotation(page).inputValue()
  assert(start.length > 10000 && start === await frame(page), 'Reduced motion holds a rendered frame')
  await checkCamera()
  await checkOrientations(page)
  await checkDefault()
  await checkBackground()
  console.log('PASS: color between glass pieces at zero spacing, studio handoff, export and Undo')
  await checkVariations()
  console.log('PASS: fixed-camera Amber Bloom, scaled keyframes, two-tab library saves')
  await turn(page)
  await page.keyboard.press('Control+z')
  assert.equal(await rotation(page).inputValue(), originalRotation)
  assert(start === await frame(page), 'One undo reverses a complete drag')
  await button(page, 'Event Horizon').click()
  assert(start !== await frame(page), 'Selecting a study changes the image')
  await button(page, 'Mint Halo').click()
  assert.equal(await palette(page).textContent(), 'Aurora')
  const mint = await frame(page)
  await button(page, 'Cyan Tide').click()
  assert.equal(await button(page, 'Three mirrors').getAttribute('aria-pressed'), 'true')
  assert.equal(await button(page, '60°').getAttribute('aria-pressed'), 'true')
  assert.equal(await palette(page).textContent(), 'Amber & Cyan')
  assert(mint !== await frame(page), 'The two movie studies are distinct')
  await turn(page)
  await button(page, 'Undo').click()
  await button(page, '45°').click()
  await checkPalettes(page)
  await palette(page).press('Enter')
  await palette(page).press('ArrowDown')
  await palette(page).press('ArrowDown')
  await palette(page).press('Enter')
  await page.emulateMedia({ colorScheme: 'dark' })
  assert.equal(await palette(page).textContent(), 'Glacier')
  await page.locator('summary').click()
  await page.getByRole('slider', { name: 'Glow' }).press('ArrowLeft')
  await button(page, 'Undo').click()
  assert.equal(await page.getByRole('slider', { name: 'Glow' }).inputValue(), '52')
  await checkStudio(page)
  await button(page, 'Reset').click()
  await canvas(page).waitFor()
  assert(await button(page, 'Undo').isDisabled())
  assert.equal(await button(page, 'Amber Bloom').getAttribute('aria-pressed'), 'true')
  assert(start === await frame(page), 'Reset returns to the supplied Amber Bloom frame')
  await checkDefault()
  await turn(page)
  await button(page, 'Play').click()
  await button(page, 'Pause').waitFor()
  const playing = await frame(page)
  await page.waitForTimeout(200)
  assert(playing !== await frame(page), 'Play animates')
  await button(page, 'Pause').click()
  assert(await frame(page) === await frame(page), 'Pause stops playback')
  console.log('PASS: studies, mirrors, drag, motion, Undo, Reset, theme, studio edits and JSON export')

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(base + path)
  await canvas(page).waitFor()
  await checkOrientations(page)
  await turn(page)
  await page.locator('summary').click()
  await page.getByRole('slider', { name: 'Glow' }).press('ArrowRight')
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  const art = await canvas(page).boundingBox()
  assert(art.y >= 0 && art.y + art.height < 844, 'Canvas stays visible while adjusting the phone controls')
  await shot('phone')
  await page.setViewportSize(desktop)
  for (const route of ['/gallery', '/']) {
    await page.goto(base + route)
    // Reduced motion opens directly in the list.
    const card = projectCard(route)
    await card.scrollIntoViewIfNeeded()
    await card.locator('img').first().evaluate(img => img.decode())
    assert(await card.locator('video').evaluateAll(clips => clips.every(v => v.paused)), 'No autoplay with reduced motion')
    await shot(route === '/' ? 'carousel' : 'grid')
    await card.click()
    const dialog = page.getByRole('dialog', { name: 'Kaleidoscope', exact: true })
    const embed = dialog.locator('iframe').contentFrame()
    await canvas(embed).waitFor()
    assert.equal(await button(embed, 'Amber Bloom').getAttribute('aria-pressed'), 'true')
    const options = embed.getByRole('group', { name: 'Study', exact: true }).getByRole('button')
    assert.deepEqual((await options.allTextContents()).map(s => s.replace(/\s+/g, ' ')), titles)
    const orientation = route === '/' ? 'Stacked' : 'Side by side'
    await background(embed).fill('#192c52')
    await button(embed, orientation).click()
    await button(embed, route === '/' ? 'Cyan Tide' : 'Mint Halo').click()
    assert.equal(await background(embed).inputValue(), '#192c52')
    assert.equal(await button(embed, orientation).getAttribute('aria-pressed'), 'true')
    if (route === '/gallery') {
      await button(dialog.locator('header'), 'Enter fullscreen').click()
      assert.equal(await dialog.getAttribute('data-expanded'), 'true')
      await page.keyboard.press('Escape')
      await button(dialog.locator('header'), 'Enter fullscreen').waitFor()
      assert.equal(await button(embed, orientation).getAttribute('aria-pressed'), 'true')
    }
    await checkPalettes(embed)
    await turn(embed)
    await checkStudio(embed)
    await shot(route === '/' ? 'home-dialog' : 'gallery-dialog')
    await button(dialog, 'Close preview').click()
    await dialog.waitFor({ state: 'hidden' })
    assert(await card.evaluate(el => document.activeElement === el), 'Focus returned to card on ' + route)
  }
  console.log('PASS: phone layout, fullscreen, palette previews, orientations, studio custom colors and focus return')

  for (const route of ['/gallery', '/']) {
    await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'light' })
    await page.goto(base + route)
    if (route === '/gallery') {
      const grid = button(page, 'Grid view')
      await grid.or(button(page, 'Explore')).first().waitFor()
      if (await grid.isVisible()) await grid.click()
    }
    const card = projectCard(route)
    for (const colorScheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme })
      const name = colorScheme === 'light' ? 'kaleidoscope' : 'kaleidoscope-dark'
      if (colorScheme === 'light') await card.hover()
      else await card.focus()
      await page.waitForFunction(({ el, name, route }) => {
        const image = el.querySelector('img'), video = el.querySelector('video')
        return image?.naturalWidth && new URL(image.currentSrc).pathname === `/assets/gallery/${route === '/' ? '' : 'tiles/'}${name}.webp` &&
          video && !video.paused && video.currentTime > .15 && Number(getComputedStyle(video).opacity) > .9 &&
          new URL(video.currentSrc).pathname === '/assets/gallery/previews/' + name + '.mp4' && video.duration === 8
      }, { el: await card.elementHandle(), name, route })
      await page.mouse.move(0, 0)
    }
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.waitForFunction(el => !el.querySelector('video') || el.querySelector('video').paused, await card.elementHandle())
    console.log('PASS: light and dark posters, hover, focus and reduced motion on ' + route)
  }
  assert.deepEqual(errors, [])
} catch (error) {
  await shot('failure').catch(() => {})
  console.error(errors)
  throw error
} finally {
  await browser.close()
}

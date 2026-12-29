// Open the real gallery dialogs and check the resulting editable projects.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { GALLERY_PLAYGROUNDS } from '../content/galleryPlaygrounds.ts'

const base = process.argv[2] || 'http://127.0.0.1:8788'
const filter = process.argv.slice(3)
const button = (root, name) => root.getByRole('button', { name, exact: true })
const label = (root, name) => root.getByLabel(name, { exact: true })
const slider = (root, name) => root.getByRole('slider', { name, exact: true })
const colors = root => root.locator('input[type=color]')
const color = '#ee2266'

async function drag(page, canvas) {
  await canvas.scrollIntoViewIfNeeded()
  const { x, y, width, height } = await canvas.boundingBox()
  await page.mouse.move(x + width * .35, y + height * .45)
  await page.mouse.down()
  await page.mouse.move(x + width * .65, y + height * .52, { steps: 12 })
  await page.mouse.up()
}

async function download(editor, action) {
  const [file] = await Promise.all([editor.waitForEvent('download'), action.click()])
  return JSON.parse(await readFile(await file.path(), 'utf8'))
}

const cases = {
  async 'neon-trip'(preview, open, page) {
    const draft = JSON.stringify({ textMode: 1, text: 'OLDER' })
    await page.evaluate(value => localStorage.setItem('neon-session', value), draft)
    await button(preview, 'Text').click()
    await label(preview, 'Your text').fill('A+B & C')
    await button(preview, 'Flowing').click()
    await slider(preview, 'Speed').fill('1.35')
    await colors(preview).first().fill(color)
    const editor = await open()
    assert.equal(await editor.locator('#artwork-text').inputValue(), 'A+B & C')
    assert.equal(await label(editor, 'Palette color 1').inputValue(), color)
    assert.equal(await slider(editor, 'Animation speed').inputValue(), '1.35')
    await button(editor, 'Play animation').waitFor()
    assert.equal(await editor.evaluate(() => localStorage.getItem('neon-session')), draft)
    await editor.close()
    await button(preview, 'Reset').click()
    const reopened = await open()
    assert.equal(await reopened.locator('#artwork-text').inputValue(), 'OLDER')
  },
  async loonz(preview, open) {
    await colors(preview).first().fill(color)
    await button(preview, 'Add star balloon').click()
    await slider(preview, 'Float amount').fill('0.32')
    await colors(preview).last().fill('#123456')
    const editor = await open()
    // The studio disables export while drawing.
    assert.match(await button(editor, 'Draw a balloon').getAttribute('class'), /active/)
    await button(editor, 'Select and move').click()
    await button(editor, 'Export').click()
    const scene = await download(editor, button(editor.locator('.export-popover'), 'Save editable scene'))
    assert.equal(scene.balloons.length, 5)
    assert.equal(scene.balloons.at(-1).color, color)
    assert.equal(scene.physics.drift, .32)
    assert.equal(scene.background, '#123456')
  },
  async darkwater(preview, open) {
    await button(preview, 'Pyramid').click()
    await button(preview, 'Add shape').click()
    await button(preview, 'Overhead').click()
    await colors(preview).first().fill(color)
    await preview.locator('summary').click()
    await slider(preview, 'Wave strength').fill('1.33')
    const editor = await open()
    await editor.waitForFunction(() => !!window.darkWater)
    const scene = await editor.evaluate(() => window.darkWater.snapshot())
    assert.equal(scene.settings.camera, 'overhead')
    assert.equal(scene.settings.waveStrength, 1.33)
    assert.equal(scene.settings.paused, true)
    assert.equal(scene.lights[0].color, color)
    assert.equal(scene.shapes.length, 4)
    assert.equal(scene.shapes.at(-1).kind, 'pyramid')
  },
  async 'gradient-bands'(preview, open, page) {
    await button(preview, 'Neon').click()
    await slider(preview, 'Width').fill('177')
    await colors(preview).first().fill(color)
    await drag(page, label(preview, 'Interactive luminous gradient ribbons'))
    await button(preview, 'Select & move').click()
    const editor = await open()
    assert.equal(await label(editor, 'Band width').inputValue(), '177')
    assert.equal(await label(editor, 'Gradient color 1').inputValue(), color)
    await editor.close()

    await button(preview, 'Draw a band').click()
    await slider(preview, 'Width').fill('133')
    const drawing = await open()
    await drawing.getByText('Drawing brush', { exact: true }).waitFor()
    assert.equal(await label(drawing, 'Band width').inputValue(), '133')
    await drag(drawing, label(drawing, 'Drawing canvas'))
    assert.equal(await label(drawing, 'Band width').inputValue(), '133')
    await button(drawing, 'Ribbon 1').click()
    assert.equal(await label(drawing, 'Band width').inputValue(), '177')
  },
  async 'particle-flow'(preview, open) {
    await button(preview, 'Ladder').click()
    await button(preview, 'Repel').click()
    await button(preview, 'Radial').click()
    await colors(preview).first().fill(color)
    const editor = await open()
    await button(editor.locator('header'), 'Export').click()
    await editor.getByText('Website embed & settings', { exact: true }).click()
    const config = await download(editor, editor.locator('#download-json'))
    assert.equal(config.pointer, 'repel')
    assert.equal(config.backgroundMode, 'radial')
    assert.equal(config.colorA, color)
  },
  async tunneltecture(preview, open) {
    await button(preview, 'Organic').click()
    await slider(preview, 'Panel count').fill('37')
    await preview.locator('#tunnel-panel-spacing').fill('1.25')
    await preview.locator('#tunnel-panel-spacing').press('Enter')
    await button(preview, 'Entrance').click()
    const editor = await open()
    assert.equal(await slider(editor, 'Total panels slider').inputValue(), '37')
    assert.equal(Number(await label(editor, 'Panel spacing').inputValue()), 1.25)
    await editor.getByText('Entrance view', { exact: true }).waitFor()
  },
  async 'three-gradient'(preview, open) {
    await button(preview, 'Radial').click()
    await button(preview, 'Whole object').click()
    await colors(preview).first().fill(color)
    await preview.getByRole('slider', { name: /Journey duration/ }).fill('21')
    await preview.locator('#flower-position').fill('0.42')
    const editor = await open()
    assert.equal(await label(editor, 'Stop 1 color').inputValue(), color)
    assert.equal(await label(editor, 'Gradient scope').inputValue(), 'object')
    assert.equal(Number(await label(editor, 'Duration').inputValue()), 42)
    assert.equal(Number(await label(editor, 'Gradient phase').inputValue()), -.49)
  },
  async blox(preview, open) {
    await slider(preview, 'Radius').fill('4')
    await button(preview, 'Wash').click()
    await slider(preview, 'Radius').fill('7')
    await slider(preview, 'Opacity').fill('44')
    const editor = await open()
    assert.equal(await editor.locator('#toolTitle').textContent(), 'Wash')
    assert.equal(await editor.locator('#radius').inputValue(), '7')
    assert.equal(await editor.locator('#opacity').inputValue(), '44')
    await button(editor, 'Brush').click()
    assert.equal(await editor.locator('#radius').inputValue(), '4')
  },
  async 'neon-sign'(preview, open) {
    await label(preview, 'Your text').fill('NIGHT')
    await button(preview, 'Turn light off').click()
    await button(preview, 'Neon preview').click()
    const editor = await open()
    await editor.getByText('Saved on this device', { exact: true }).waitFor()
    assert.equal(await label(editor, 'Sign text').inputValue(), 'NIGHT')
    await button(editor, 'Turn light on').waitFor()
  },
  async 'gradient-studio'(preview, open, page) {
    await button(preview, '3D').click()
    await label(preview, 'Preview object').selectOption('torus')
    await drag(page, label(preview, 'Interactive gradient'))
    const editor = await open()
    await editor.getByText('Saved on this device', { exact: true }).waitFor()
    assert.equal(await label(editor, 'Preview object').inputValue(), 'torus')
    const canvas = label(editor, 'Interactive gradient canvas')
    const orbited = await canvas.screenshot()
    await button(editor, 'Reset object view').click()
    assert(!orbited.equals(await canvas.screenshot()), 'The studio opened with a rotated camera')
  },
  async optix(preview, open) {
    await button(preview, 'Swim').click()
    await button(preview, 'Show shape').click()
    const editor = await open()
    assert.equal(await label(editor, 'Project name').inputValue(), 'Swim')
    await editor.getByText('Hide guides', { exact: true }).waitFor()
  },
  async inkblot(preview, open) {
    await preview.locator('[data-render-state=ready] > canvas[aria-busy=false]').waitFor()
    await preview.getByRole('group', { name: 'Ink wells' }).getByRole('button').nth(2).click()
    const editor = await open()
    assert.equal(await editor.locator('#wells [aria-pressed=true]').getAttribute('data-ink'), '2')
  },
  async kaleidoscope(preview, open) {
    await label(preview, 'Background').fill(color)
    const editor = await open()
    await editor.locator('#composition-tab').click()
    assert.equal(await editor.locator('#background-hex').inputValue(), color)
  },
}

assert.deepEqual(Object.keys(cases).sort(), GALLERY_PLAYGROUNDS.map(({ id }) => id).sort())
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const id of filter.length ? filter : Object.keys(cases)) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: 'dark', reducedMotion: 'reduce' })
    page.context().setDefaultTimeout(10000)
    const errors = []
    page.context().on('weberror', e => errors.push(e.error().message))
    try {
      await page.goto(base + '/gallery?project=' + id)
      const preview = page.locator('dialog[open] iframe').contentFrame()
      await preview.locator('[data-render-state=ready]').waitFor({ timeout: 30000 })
      const link = preview.getByRole('link', { name: 'Open full studio', exact: true })
      const open = async () => {
        const [editor] = await Promise.all([page.waitForEvent('popup'), id === 'neon-trip' ? link.press('Enter') : link.click()])
        await editor.waitForLoadState('domcontentloaded')
        return editor
      }
      await cases[id](preview, open, page)
      assert(await link.isVisible(), 'Preview stays open')
      assert.deepEqual(errors, [])
      console.log('PASS', id)
    } catch (error) {
      process.exitCode = 1
      console.error('FAIL', id, errors, error.message.slice(0, 600), error.stack.match(/verify-studio-handoffs.mjs:\d+/)?.[0])
    } finally {
      await page.context().close()
    }
  }
} finally {
  await browser.close()
}

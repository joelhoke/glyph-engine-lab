// Only playgrounds with a confirmed public source should offer the second link.
import assert from 'node:assert/strict'
import { mkdtemp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import { GALLERY_PLAYGROUNDS } from '../content/galleryPlaygrounds.ts'

const base = process.argv[2] || 'http://127.0.0.1:8788'
const repos = {
  optix: 'optix', inkblot: 'inkblot-playground', blox: 'Blox', kaleidoscope: 'kaleidoscope',
  'gradient-bands': 'aurora-bands', 'particle-flow': 'particle-flow', 'neon-sign': 'neon-sign-studio',
}
const qa = await mkdtemp(join(tmpdir(), 'studio-links-'))
console.log('Screenshots in ' + qa)
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({ colorScheme: 'dark', reducedMotion: 'reduce' })
  page.setDefaultTimeout(15000)
  const studio = root => root.getByRole('link', { name: 'Open full studio', exact: true })
  const repo = root => root.getByRole('link', { name: 'Go to Github Repo', exact: true })
  async function check(root, id) {
    const link = repo(root)
    await studio(root).waitFor()
    if (!repos[id]) return assert.equal(await link.count(), 0, id)
    assert.equal(await link.getAttribute('href'), 'https://github.com/joelhoke/' + repos[id])
    assert.equal(await link.getAttribute('target'), '_blank')
    assert.equal(await link.getAttribute('rel'), 'noopener noreferrer')
    assert(await link.locator('svg[aria-hidden=true]').isVisible())
    const a = await studio(root).boundingBox(), b = await link.boundingBox()
    assert(a.y === b.y && b.x > a.x + a.width && b.height >= 44, id + ' links sit side by side')
    assert(await link.evaluate(el => {
      const box = el.getBoundingClientRect()
      return box.right <= innerWidth && el.scrollWidth <= el.clientWidth
    }), id + ' link fits')
  }
  for (const { id, href } of GALLERY_PLAYGROUNDS) {
    await page.setViewportSize({ width: 1440, height: 950 })
    await page.goto(base + href)
    await check(page, id)
    if (!repos[id]) continue
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 844 })
      await check(page, id)
      if (id === 'blox') await repo(page).locator('../..').screenshot({ path: join(qa, id + '-' + width + '.png') })
    }
    await page.setViewportSize({ width: 1190, height: 820 })
    await page.goto(base + '/gallery?project=' + id)
    const frame = page.locator('dialog[open] iframe').contentFrame()
    await check(frame, id)
    if (id === 'blox') {
      await page.screenshot({ path: join(qa, id + '-dialog.png') })
      // Check the real keyboard navigation target without loading a remote page.
      await page.context().route('https://github.com/**', route => route.fulfill({ body: 'Repository' }))
      const [popup] = await Promise.all([page.waitForEvent('popup'), repo(frame).press('Enter')])
      assert.equal(popup.url(), 'https://github.com/joelhoke/Blox')
      await popup.close()
      assert(await studio(frame).isVisible())
    }
    console.log('Verified direct and embedded links for ' + id)
  }
} finally { await browser.close() }

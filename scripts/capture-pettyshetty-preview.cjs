// Capture genuine keyboard gameplay from the local public game, without saving scores.
// Run against the local preview; update the registry hash after reviewing the output.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const { chromium } = require('playwright-core')

async function main() {
  const origin = new URL(process.env.GALLERY_PREVIEW_URL || 'http://127.0.0.1:3100')
  assert(['localhost', '127.0.0.1'].includes(origin.hostname), 'Capture the local game only.')
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'pettyshetty-preview-'))
  const browser = await chromium.launch({ headless: true })
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 },
      recordVideo: { dir: directory, size: { width: 1280, height: 800 } } })
    const page = await context.newPage()
    await page.goto(new URL('/play/pettyshetty/index.html', origin).href)
    await page.locator('#play').click()
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(2000)
    // Keep the final six seconds: two real flips and their successful catches.
    const captureStarted = performance.now()
    await page.waitForTimeout(400)
    await page.keyboard.press('Space')
    await page.waitForFunction(() => document.querySelector('#streak').textContent === '1')
    await page.waitForTimeout(1600)
    await page.keyboard.press('Space')
    await page.waitForFunction(() => document.querySelector('#streak').textContent === '2')
    await page.waitForTimeout(Math.max(0, 6000 - (performance.now() - captureStarted)))
    const video = page.video()
    await context.close()
    const input = await video.path()
    const duration = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=nw=1:nk=1', input], { encoding: 'utf8' }).trim())
    const output = path.resolve(__dirname, '../public/assets/gallery/previews/pettyshetty.mp4')
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(duration - 6), '-i', input, '-t', '6',
      '-vf', 'scale=960:600,fps=30,setsar=1', '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', output], { stdio: 'inherit' })
    console.log(`Captured two flips and catches: ${output}`)
    console.log(`URL revision: ${createHash('sha256').update(fs.readFileSync(output)).digest('hex').slice(0, 12)}`)
  } finally {
    await browser.close()
    fs.rmSync(directory, { recursive: true, force: true })
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })

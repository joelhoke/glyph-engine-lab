// Render with the packaged studio. No dev server or copy of the private Site is needed.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { openingTime, previewUrl, studies } from '../components/gallery/kaleidoscope/studio.ts'

const gallery = 'public/assets/gallery'
const work = await mkdtemp(join(tmpdir(), 'kaleidoscope-card-'))
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-webgl', '--ignore-gpu-blocklist'] })
try {
  const page = await browser.newPage()
  await page.route('http://localhost/**', route => {
    const path = new URL(route.request().url()).pathname
    return route.fulfill(path === '/' ? { body: '<canvas></canvas>', contentType: 'text/html' }
      : { path: 'public' + path, contentType: 'application/javascript' })
  })
  await page.goto('http://localhost/')
  const project = JSON.parse(await readFile('components/gallery/kaleidoscope/amber-bloom.kaleidoscope.json', 'utf8'))
  await page.evaluate(async url => {
    const canvas = document.querySelector('canvas')
    const preview = (await import(url)).createPreview(canvas)
    window.selectStudy = ({ study, camera }) => preview.update(study, camera)
    window.capture = time => {
      preview.draw(960, 720, time)
      return canvas.toDataURL().split(',')[1]
    }
  }, previewUrl)
  async function frame(time) {
    const png = await page.evaluate(t => window.capture(t), time)
    return sharp(Buffer.from(png, 'base64'))
  }

  await mkdir(gallery + '/kaleidoscope', { recursive: true })
  const thumbnailTime = { bloom: openingTime, mint: 0, tide: 3.6, horizon: 2.65 }
  for (const study of studies) {
    await page.evaluate(args => window.selectStudy(args), { study })
    const still = await frame(thumbnailTime[study.study])
    // The opening study doubles as the loading image for the live canvas.
    if (study.study !== 'bloom') still.resize(160, 120)
    await still.webp({ quality: 90 }).toFile(`${gallery}/kaleidoscope/${study.study}.webp`)
  }
  if (!process.argv.includes('--studies-only')) {
    await captureCard('mint', 'kaleidoscope')
    await captureCard('bloom', 'kaleidoscope-dark')
  }

  async function captureCard(id, name) {
    const poster = name + '.webp', video = 'previews/' + name + '.mp4'
    const study = studies.find(s => s.study === id)
    const start = thumbnailTime[id]
    // Preserve each wheel's opening pattern and put both cameras at the
    // same point in Amber Bloom's move on every frame, including the wrap.
    const { duration, playhead } = project
    const camera = project.study.tracks.camera.map(key => ({
      ...key, time: (key.time + (start - playhead) + duration) % duration,
    })).sort((a, b) => a.time - b.time)
    await page.evaluate(args => window.selectStudy(args), { study, camera })
    const fps = 30, frames = fps * 8
    for (let i = 0; i < frames; i++) {
      const still = await frame(start + duration * (i / frames))
      if (!i) await still.clone().webp({ quality: 90 }).toFile(join(gallery, poster))
      await still.resize(720, 540).png().toFile(join(work, `${i}.png`))
    }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(work, '%d.png'),
      '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '23', '-maxrate', '3200k',
      '-bufsize', '4800k', '-movflags', '+faststart', join(gallery, video)])
    const registry = 'content/projectPreviews.ts'
    let contents = await readFile(registry, 'utf8')
    for (const file of [poster, video]) {
      const revision = createHash('sha256').update(await readFile(join(gallery, file))).digest('hex').slice(0, 12)
      const path = '/assets/gallery/' + file
      const old = contents.split(path + '?v=')[1]?.split("'")[0]
      if (!old) throw Error('Missing media registration for ' + path)
      contents = contents.replace(path + '?v=' + old, path + '?v=' + revision)
    }
    await writeFile(registry, contents)
    console.log('Captured ' + study.name + ' for ' + name)
  }
} finally {
  await browser.close()
  await rm(work, { recursive: true, force: true })
}

// Render the card and subject icons from the packaged Optix engine.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { artwork, previewUrl } from '../components/gallery/optix/studio.ts'
import { openingPalette, starter } from '../components/gallery/optix/settings.ts'

const gallery = 'public/assets/gallery'
const work = await mkdtemp(join(tmpdir(), 'optix-card-'))
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-webgl', '--ignore-gpu-blocklist'] })
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 720 } })
  await page.route('http://localhost/**', route => {
    const path = new URL(route.request().url()).pathname
    return route.fulfill(path === '/' ? { body: '<style>*{margin:0}</style><canvas width="960" height="720"></canvas>', contentType: 'text/html' }
      : { path: 'public' + path, contentType: 'application/javascript' })
  })
  await page.goto('http://localhost/')
  await page.evaluate(async ({ previewUrl, starter }) => {
    const { createPreview, drawArt, aspectOf } = await import(previewUrl)
    const canvas = document.querySelector('canvas')
    const live = createPreview(canvas, { ...starter, palette: 0 })
    const result = document.createElement('canvas')
    result.width = canvas.width
    result.height = canvas.height
    const ctx = result.getContext('2d')
    window.icon = subject => {
      const icon = document.createElement('canvas')
      icon.width = 132
      icon.height = Math.round(132 / aspectOf(subject))
      drawArt(icon.getContext('2d'), subject, 0)
      return icon.toDataURL().split(',')[1]
    }
    window.capture = (palette, t) => {
      // The guide makes the still legible. Fade it out for the motion illusion
      // and back in at the seam. Slightly larger grain survives tile compression.
      const settings = { ...starter, palette, grain: 5.4, scatter: 10 }
      live.seek(t)
      live.update(settings)
      ctx.globalAlpha = 1
      ctx.drawImage(canvas, 0, 0)
      const distance = Math.min(t, starter.duration - t)
      if (distance < 1) {
        live.update({ ...settings, reveal: true })
        ctx.globalAlpha = .5 + .5 * Math.cos(Math.PI * distance)
        ctx.drawImage(canvas, 0, 0)
      }
      return result.toDataURL().split(',')[1]
    }
  }, { previewUrl, starter })
  await mkdir(join(gallery, 'optix'), { recursive: true })
  for (const { id } of artwork) {
    const png = await page.evaluate(subject => window.icon(subject), id)
    await sharp(Buffer.from(png, 'base64')).webp({ lossless: true }).toFile(join(gallery, 'optix', id + '.webp'))
  }
  for (const [theme, palette] of Object.entries(openingPalette)) {
    const name = theme === 'dark' ? 'optix-dark' : 'optix'
    const poster = name + '.webp', video = 'previews/' + name + '.mp4'
    const fps = 30
    for (let i = 0; i < fps * starter.duration; i++) {
      const png = await page.evaluate(([p, t]) => window.capture(p, t), [palette, i / fps])
      const frame = sharp(Buffer.from(png, 'base64'))
      if (!i) await frame.clone().webp({ quality: 88 }).toFile(join(gallery, poster))
      await frame.resize(640, 480).png().toFile(join(work, i + '.png'))
    }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(work, '%d.png'),
      '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '22', '-maxrate', '3200k',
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
    console.log('Captured ' + name)
  }
} finally {
  await browser.close()
  await rm(work, { recursive: true, force: true })
}

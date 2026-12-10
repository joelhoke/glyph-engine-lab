// node scripts/capture-tunneltecture.mjs <Tunneltecture checkout at the studio build revision>
import { execFileSync } from 'node:child_process'
import { copyFile, link, mkdtemp, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

if (!process.argv[2]) throw Error('Supply the Tunneltecture checkout with its locked dependencies installed.')
const source = resolve(process.argv[2])
const { build } = createRequire(join(source, 'package.json'))('esbuild')
const gallery = fileURLToPath(new URL('../public/assets/gallery/', import.meta.url))
const fps = 60
const halfFrames = 210
const width = 720, height = 540
const filename = i => `frame-${String(i).padStart(3, '0')}.png`

// Use the studio's geometry, lighting, and camera. Sample world-space travel at
// fixed times so neither mouse-wheel steps nor GPU capture latency affect playback.
const bundle = await build({
  stdin: { resolveDir: source, contents: `
    import { VSMShadowMap } from 'three'
    import { Asset } from './src/geometry'
    import { starter } from './src/model'
    import { Viewer } from './src/viewer'
    const asset = new Asset()
    asset.update(starter())
    const viewer = new Viewer(document.body, asset, () => {}, () => {})
    // The editor grid aliases into flashing horizontal lines near the horizon.
    viewer.grid.visible = false
    viewer.update()
    // The sculpture and sun stay still. Filter the thin panel shadows in light
    // space once so the camera can move through a continuous penumbra.
    viewer.renderer.shadowMap.type = VSMShadowMap
    viewer.sun.shadow.radius = 28
    viewer.sun.shadow.blurSamples = 24
    viewer.renderer.shadowMap.autoUpdate = false
    viewer.renderer.shadowMap.needsUpdate = true
    export function setTheme(theme) {
      asset.setTheme(theme)
      viewer.setTheme(theme)
    }
    export function frame(travel) {
      viewer.restore({
        eye: [-1.2 + 1.25 * travel, 2.05 + .09 * travel, 6.6 - 14.8 * travel],
        target: [.2, 2.23, -10 - 9 * travel],
      })
      viewer.renderer.render(viewer.scene, viewer.camera)
      return viewer.renderer.domElement.toDataURL('image/png').split(',')[1]
    }` },
  bundle: true, write: false, format: 'iife', globalName: 'passage',
})
const work = await mkdtemp(join(tmpdir(), 'tunneltecture-zoom-'))
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
  await page.setContent('<body style="margin:0;height:100vh;overflow:hidden"></body>')
  await page.addScriptTag({ content: bundle.outputFiles[0].text })
  for (const theme of ['light', 'dark']) {
    await page.evaluate(value => passage.setTheme(value), theme)
    const name = theme === 'dark' ? 'tunneltecture-dark' : 'tunneltecture'
    for (let i = 0; i <= halfFrames; i++) {
      const progress = (1 - Math.cos(Math.PI * i / halfFrames)) / 2
      const image = await page.evaluate(value => passage.frame(value), progress)
      await sharp(Buffer.from(image, 'base64')).resize(width, height).png().toFile(join(work, filename(i)))
    }
    // Mirror only the interior frames. Both endpoints appear once per loop.
    for (let i = 1; i < halfFrames; i++) {
      await link(join(work, filename(i)), join(work, filename(2 * halfFrames - i)))
    }
    await sharp(join(work, filename(0))).webp({ quality: 90 }).toFile(join(work, name + '.webp'))
    execFileSync('ffmpeg', ['-loglevel', 'error', '-framerate', String(fps), '-i', join(work, 'frame-%03d.png'),
      '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(work, name + '.mp4')])
    for (let i = 0; i < 2 * halfFrames; i++) await rm(join(work, filename(i)))
    console.log(`Rendered ${theme} passage at ${width}×${height}, ${fps} fps`)
  }
  for (const name of ['tunneltecture', 'tunneltecture-dark']) {
    await copyFile(join(work, name + '.webp'), join(gallery, name + '.webp'))
    await copyFile(join(work, name + '.mp4'), join(gallery, 'previews', name + '.mp4'))
  }
} finally {
  await browser.close()
  await rm(work, { recursive: true, force: true })
}

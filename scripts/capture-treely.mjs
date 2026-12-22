// node scripts/capture-treely.mjs <Treely checkout at the atlas build revision> [--fruitly]
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

if (!process.argv[2]) throw Error('Supply the Treely checkout with its locked dependencies installed.')
const root = resolve(process.argv[2])
const fruitly = process.argv.includes('--fruitly')
const require = createRequire(join(root, 'package.json'))
const { createServer } = await import(pathToFileURL(require.resolve('vite')))
const assets = fileURLToPath(new URL('../public/assets/gallery/', import.meta.url))
const fps = 30, frames = 7 * fps
const work = await mkdtemp(join(tmpdir(), 'treely-card-'))
const server = await createServer({ root, configFile: false, cacheDir: join(work, 'vite'),
  server: { host: '127.0.0.1', port: 0, watch: null, hmr: false } })
let browser
try {
  await server.listen()
  browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } })
  const url = server.resolvedUrls.local[0]
  await page.route(url, route => route.fulfill({ contentType: 'text/html', body: '<canvas width="1600" height="1200"></canvas>' }))
  for (const mode of ['light', 'dark']) await capture(page, url, mode)
} finally {
  await browser?.close()
  await server.close()
  await rm(work, { recursive: true, force: true })
}

async function capture(page, url, mode) {
  const name = (fruitly ? 'fruitly' : 'treely') + (mode === 'dark' ? '-dark' : '')
  const poster = join(assets, name + '.webp')
  const video = join(assets, 'previews', name + '.mp4')
  // Restart the simulation so the two clips have the same wind and camera path.
  await page.goto(url)
  await page.evaluate(fruitly ? setupFruitly : setupTreely, mode)
  for (let i = 0; i < frames; i++) {
    const data = await page.evaluate(p => window.frame(p), i / frames)
    // Fruitly draws the studio floor and shadow in CSS behind the transparent canvas.
    const png = fruitly ? await page.screenshot() : Buffer.from(data, 'base64')
    if (i === 0) await sharp(png).resize(1200).webp({ quality: 92 }).toFile(poster)
    const frame = await sharp(png).resize(800).png().toBuffer()
    await writeFile(join(work, i + '.png'), frame)
  }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(work, '%d.png'),
    '-an', '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', video])
  for (const path of [poster, video]) {
    const hash = createHash('sha256').update(await readFile(path)).digest('hex').slice(0, 12)
    console.log(path + '?v=' + hash)
  }
}

async function setupTreely(terrariumMode) {
  const { generateTree } = await import('/src/engine/index.ts')
  const { createTreeRenderer } = await import('/src/render/index.ts')
  const { casePose } = await import('/src/render/terrarium.ts')
  const canvas = document.querySelector('canvas')
  const species = 'acer-saccharum'
  const tree = generateTree({ species, seed: 42 })
  const renderer = createTreeRenderer(canvas, { interactive: true, preloadSpecies: species })
  await renderer.ready
  const options = { setting: 'terrarium', terrariumMode, lighting: 'studio', azimuth: -24 }
  renderer.draw(tree.sample({ maturity: 1 }), options)
  await renderer.whenReady()
  // A year in one continuous orbit. Keep the glass inside the homepage's
  // shorter 8:5 crop and start on the maple's autumn crown.
  window.frame = progress => {
    const angle = progress * 2 * Math.PI
    const season = (.656 + progress - .055 * Math.sin(angle)) % 1
    const specimen = tree.sample({ maturity: 1, season })
    const { camera, orbit } = renderer
    casePose(tree, camera, orbit.target, .18 + .44 * Math.sin(angle + .42), 0, 0)
    camera.zoom = .96
    renderer.draw(specimen, { ...options, autoFrame: false, time: 7 * progress, wind: .6 })
    return canvas.toDataURL('image/png').split(',')[1]
  }
}

async function setupFruitly(mode) {
  const { View } = await import('/Fruitly/view.ts')
  const { pane } = await import('/Fruitly/layout.ts')
  const { default: style } = await import('/Fruitly/studio.css?inline')
  const { LeafSway } = await import('/Fruitly/sway.ts')
  const { sweepCut } = await import('/Fruitly/slice.ts')
  const { latestHarvest } = await import('/Fruitly/season.ts')
  const { climate, dayForStage, develop, individual, locations, prepareWeather, sample, varieties } = await import('/src/engine/fruitly/index.ts')
  // Center the leaf and fruit together inside the shorter homepage crop.
  document.body.innerHTML = `<style>${style}
    body{margin:0;overflow:hidden} #app{height:100vh}
    .framing{inset:5% 0 -5%} .framing:before{bottom:14%}
    </style><div id="app" data-theme="${mode}"><div id="views">${pane(0)}</div></div>`
  const view = new View(document.querySelector('.pane'), new LeafSway(), () => {}, () => {})
  view.lighting('studio', mode === 'light')
  const variety = varieties.find(v => v.key === 'gala')
  await prepareWeather(variety)
  const specimen = individual(42)
  const season = latestHarvest(variety, locations(variety.kind)[0], specimen)
  const history = develop(variety, climate(variety, season), specimen)
  const frame = sample(history, dayForStage(history, 6))
  view.display({ frame, cuts: [] })
  // Sweep through a seed chamber using the studio's lengthwise preset.
  const phase = history.phase * 180 / Math.PI
  const rotation = Math.round(36 * Math.round(phase / 36) - phase)
  const target = { tilt: view.stemTilt(rotation), rotation, depth: 0 }
  const outer = { ...target, depth: view.outerDepth(target) }
  window.frame = progress => {
    const angle = (progress - .15) * 2 * Math.PI
    const yaw = -.98 * Math.cos(angle), pitch = .22 - .16 * Math.sin(angle)
    const cut = sweepCut(outer, target, Math.min((progress - .04) / .22, (.84 - progress) / .22))
    view.display({ frame, cuts: [cut] })
    view.look(view.camera.position.clone().setFromSphericalCoords(1, Math.PI / 2 - pitch, yaw), 1.055)
  }
}

// Run with Node, Playwright Chromium and ffmpeg. Use the gallery's default SVGs,
// including soft square Stereo and Rough cut, for both the poster and the loop.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { designs } from '../public/assets/gallery/jh-through-the-decades/designs.mjs'

const assets = fileURLToPath(new URL('../public/assets/gallery/', import.meta.url))
const poster = join(assets, 'jh-through-the-decades.webp')
const video = join(assets, 'previews/jh-through-the-decades.mp4')
const browser = await chromium.launch()
const temp = await mkdtemp(join(tmpdir(), 'jh-decades-'))
try {
  // The carousel crops the middle 750px. The gallery takes the bottom 900px
  // so its caption sits below the artwork, even on a small screen.
  const page = await browser.newPage({ viewport: { width: 1200, height: 1080 }, reducedMotion: 'no-preference' })
  await page.setContent(`<!doctype html><style>
    body { margin: 0; overflow: hidden; }
    svg { display: block; width: 100%; height: 100%; }
    main { position: absolute; inset: 345px 9% 295px; }
    strong { position: absolute; top: 258px; width: 100%; text-align: center;
      font: 700 52px/1 "Helvetica Neue", Arial, sans-serif; letter-spacing: -.04em; }
    section { position: absolute; inset: 235px 4% 275px; display: grid;
      grid-template-columns: repeat(5, 1fr); grid-template-rows: repeat(3, 1fr); }
    div { display: grid; place-items: center; min-width: 0; min-height: 0; }
    div svg { width: 77%; height: 75%; }
    div:last-child { grid-column: span 2; }
    div:last-child svg { width: 86%; }
  </style>`)

  // Seek each CSS animation on its own original timeline. The contact sheet
  // doubles as the opening poster and the final, staggered reveal.
  const scene = async design => page.evaluate(({ design, sheet }) => {
    document.body.style.background = design?.paper ?? '#faf8f1'
    document.body.innerHTML = design
      ? `<strong style="color:${design.colors[0]}">${design.year}</strong><main>${design.motion.lockup}</main>`
      : '<section>' + sheet.map((d, i) => `<div style="transform:scale(${d.scale})">${i === sheet.length - 1 ? d.motion.lockup : d.motion.mark}</div>`).join('') + '</section>'
    const tracks = [...document.querySelectorAll('svg')].map(svg => {
      const animations = svg.getAnimations({ subtree: true })
      if (!animations.length) throw new Error('Missing SVG reveal')
      for (const animation of animations) animation.pause()
      return { animations, duration: Number(svg.dataset.duration) }
    })
    window.seek = frame => tracks.forEach(({ animations, duration }, i) => {
      const fraction = design ? .22 + .78 * frame / 8 : (frame - i / 2) / 9
      for (const animation of animations) animation.currentTime = duration * Math.min(1, Math.max(0, fraction))
    })
  }, { design, sheet: design ? null : designs })
  const frame = async time => {
    await page.evaluate(time => window.seek(time), time)
    return page.screenshot()
  }
  let index = 0
  const append = async (image, count = 1) => {
    for (let i = 0; i < count; i++) await writeFile(join(temp, `${index++}.png`), image)
  }

  await scene()
  const still = await frame(16)
  await sharp(still).webp({ quality: 94 }).toFile(poster)
  await append(still, 5)
  for (const design of designs) {
    await scene(design)
    for (let i = 0; i < 8; i++) await append(await frame(i))
    await append(await frame(8), 7)
  }
  await scene()
  for (let i = 1; i < 16; i++) await append(await frame(i))
  await append(still, 4)

  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-framerate', '30',
    '-i', join(temp, '%d.png'), '-an', '-c:v', 'libx264', '-crf', '17', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-vf', 'scale=out_color_matrix=bt709', '-colorspace', 'bt709',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', video])
  for (const file of [poster, video]) {
    const revision = createHash('sha256').update(await readFile(file)).digest('hex').slice(0, 12)
    console.log(`${file}?v=${revision}`)
  }
} finally {
  await browser.close()
  await rm(temp, { recursive: true, force: true })
}

// Render the First Light posters and a seamless sequence of Blox Remix variations.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const gallery = 'public/assets/gallery'
const work = await mkdtemp(join(tmpdir(), 'blox-card-'))
const registry = 'content/projectPreviews.ts'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  await page.route('http://localhost/**', route => {
    const { pathname } = new URL(route.request().url())
    return route.fulfill(pathname === '/' ? { body: '<canvas></canvas>', contentType: 'text/html' }
      : { path: gallery + '/blox-studio' + pathname })
  })
  await page.goto('http://localhost/')
  await page.evaluate(async () => {
    const { starter, remix, PALETTES, hexRGB, resolve, clamp } = await import('/painting.js')
    const { Renderer } = await import('/render.js')
    const renderer = new Renderer()
    const size = 960
    const surface = () => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = size
      return canvas.getContext('2d', { willReadFrequently: true })
    }
    const art = surface(), ink = surface(), soft = surface()
    const card = document.querySelector('canvas')
    card.width = size
    card.height = size * .75
    const ctx = card.getContext('2d')
    const mix = (a, b, t) => a + (b - a) * t
    const ease = t => {
      const u = clamp(t)
      return u * u * (3 - 2 * u)
    }

    // One seed from each Remix arrangement. Use the same geometry in both
    // appearances, with separate studio palettes for the light and dark papers.
    const rolls = [
      [167, 'Pollen', 'Sea glass'],
      [58, 'Ultramarine', 'Ultramarine'],
      [104, 'Aurora', 'Nightfall'],
      [65, 'Afterglow', 'Pollen'],
      [74, 'Sea glass', 'Blue Hour'],
    ]

    // Leave enough room above and below the ink for the homepage's 8:5 crop.
    function compose(doc, darkRemix = false) {
      const grid = doc.grid + 6
      const position = v => (v * doc.grid + 3) / grid
      const ops = doc.ops.map(op => op.box
        ? { ...op, box: op.box.map(position) }
        : { ...op, pts: op.pts.map(position), radius: op.radius * doc.grid / grid })
      const paper = surface()
      renderer.render(paper.canvas, { ...doc, grid, grain: 0, ops: ops.filter(op => !op.box) }, size)
      if (darkRemix) {
        // Let a little of the palette's gradient show through the black paper.
        paper.fillStyle = 'rgba(0, 0, 0, .77)'
        paper.fillRect(0, 0, size, size)
      }
      const blocks = ops.filter(op => op.box)
      const bounds = axis => {
        const start = Math.min(...blocks.map(op => op.box[axis]))
        const end = Math.max(...blocks.map(op => op.box[axis + 2]))
        return { center: (start + end) / 2, span: end - start }
      }
      const x = bounds(0), y = bounds(1)
      const scale = size * 15 / grid / Math.max(x.span, y.span)
      const shapes = blocks.map(op => {
        const [l, t, r, b] = op.box
        return {
          x: ((l + r) / 2 - x.center) * scale, y: ((t + b) / 2 - y.center) * scale,
          w: (r - l) * scale, h: (b - t) * scale, border: op.kind === 'frame' ? scale / grid : 0,
          color: hexRGB(resolve(op.color, PALETTES[doc.palette])), opacity: op.opacity,
        }
      })
      return { doc: { ...doc, grid, ops }, paper: paper.canvas, shapes }
    }

    // Distribute the smaller set through the larger one in paint order.
    // Extra panes unfold from, or tuck into, a neighboring pane's center.
    function distribute(shapes, count) {
      return Array.from({ length: count }, (_, i) => {
        const slot = Math.round(i * (shapes.length - 1) / (count - 1))
        const shape = shapes[slot]
        if (i === Math.round(slot * (count - 1) / (shapes.length - 1))) return shape
        return { ...shape, w: 0, h: 0, border: 0, opacity: 0 }
      })
    }

    const opening = (shape, side) => shape.border ? shape[side] - 2 * shape.border : 0

    // Animate each vector rectangle before diffusion. Moving edges need
    // sub-cell precision, while the interactive editor snaps them to the grid.
    function draw(a, b, phase, lead) {
      const x = mix(a.x, b.x, ease(phase + lead))
      const y = mix(a.y, b.y, ease(phase - lead))
      const u = ease(phase)
      const w = mix(a.w, b.w, u), h = mix(a.h, b.h, u)
      if (!w || !h) return
      const rgb = a.color.map((v, i) => Math.round(mix(v, b.color[i], ease((phase - .2) / .6))))
      ink.fillStyle = 'rgb(' + rgb.join(',') + ')'
      ink.globalAlpha = mix(a.opacity, b.opacity, u)
      ink.beginPath()
      ink.rect(x - w / 2, y - h / 2, w, h)
      const holeW = mix(opening(a, 'w'), opening(b, 'w'), u)
      const holeH = mix(opening(a, 'h'), opening(b, 'h'), u)
      if (holeW && holeH) ink.rect(x - holeW / 2, y - holeH / 2, holeW, holeH)
      ink.fill('evenodd')
    }

    window.start = dark => {
      const source = starter(dark)
      const scenes = [compose(source), ...rolls.map(([seed, light, night]) => {
        const palette = PALETTES.findIndex(p => p.name === (dark ? night : light))
        if (palette < 0) throw Error('Unknown Blox palette')
        return compose(remix({ ...source, palette }, seed), dark)
      })]
      const poster = surface()
      renderer.render(poster.canvas, scenes[0].doc, size)
      const moves = scenes.map((scene, i) => {
        const next = scenes[(i + 1) % scenes.length]
        const count = Math.max(scene.shapes.length, next.shapes.length)
        return { from: distribute(scene.shapes, count), to: distribute(next.shapes, count) }
      })
      window.frame = progress => {
        const beat = progress * scenes.length
        const i = Math.floor(beat), t = beat - i
        const { from, to } = moves[i]
        const reverse = i % 2 === 1
        ink.clearRect(0, 0, size, size)
        ink.save()
        ink.translate(size / 2, size / 2)
        const zoom = 1 + .045 * Math.sin(Math.PI * t) ** 2
        ink.scale(zoom, zoom)
        for (let j = 0; j < from.length; j++) {
          const order = (reverse ? from.length - j - 1 : j) / (from.length - 1)
          draw(from[j], to[j], (t - .025 - order * .24) / .58, reverse ? -.075 : .075)
        }
        ink.restore()

        art.drawImage(scenes[i].paper, 0, 0)
        art.globalAlpha = ease((t - .08) / .69)
        art.drawImage(scenes[(i + 1) % scenes.length].paper, 0, 0)
        // Keep the broad bloom, softened edges and crisp centers of the studio.
        art.globalAlpha = source.bloom / 100
        art.filter = 'blur(27px)'
        art.drawImage(ink.canvas, 0, 0)
        art.globalAlpha = 1
        art.filter = 'none'
        soft.drawImage(art.canvas, 0, 0)
        soft.globalAlpha = art.globalAlpha = 1 - .13 * source.bloom / 100
        art.drawImage(ink.canvas, 0, 0)
        soft.filter = 'blur(7px)'
        soft.drawImage(ink.canvas, 0, 0)
        soft.filter = 'none'
        soft.globalAlpha = 1
        art.globalAlpha = .67 * Math.pow(source.softness / 100, .75)
        art.drawImage(soft.canvas, 0, 0)
        art.globalAlpha = 1
        renderer.grain(art, size, source)
        // Land precisely on the native poster at the seam.
        art.globalAlpha = 1 - ease(Math.min(beat, scenes.length - beat) / .12)
        art.drawImage(poster.canvas, 0, 0)
        art.globalAlpha = 1
        ctx.drawImage(art.canvas, 0, (card.height - card.width) / 2)
        return card.toDataURL().split(',')[1]
      }
    }
  })
  let registrations = await readFile(registry, 'utf8')
  for (const dark of [false, true]) {
    const name = dark ? 'blox-dark' : 'blox'
    const poster = name + '.webp', clip = 'previews/' + name + '.mp4'
    await page.evaluate(dark => window.start(dark), dark)
    const fps = 60, frames = fps * 7.5
    for (let frame = 0; frame < frames; frame++) {
      const png = Buffer.from(await page.evaluate(t => window.frame(t), frame / frames), 'base64')
      if (!frame) await sharp(png).webp({ quality: 93 }).toFile(join(gallery, poster))
      await writeFile(join(work, frame + '.png'), png)
    }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(work, '%d.png'),
      '-vf', 'scale=720:540:flags=lanczos', '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
      '-preset', 'slow', '-crf', '19', '-movflags', '+faststart', join(gallery, clip)])
    for (const file of [poster, clip]) {
      const revision = createHash('sha256').update(await readFile(join(gallery, file))).digest('hex').slice(0, 12)
      const url = '/assets/gallery/' + file + '?v='
      const old = registrations.split(url)[1]?.split("'")[0]
      if (!old) throw Error('Missing media registration for ' + file)
      registrations = registrations.replace(url + old, url + revision)
    }
    console.log('Captured ' + name)
  }
  await writeFile(registry, registrations)
} finally {
  await browser.close()
  await rm(work, { recursive: true, force: true })
}

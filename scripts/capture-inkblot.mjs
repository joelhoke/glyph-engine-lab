// Replay the studio studies on the two card papers. Run from the portfolio root.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { webkit } from 'playwright-core'
import sharp from 'sharp'
import { CANVAS_THEMES } from '../engine/theme.ts'
import { W, H, rgb } from '../public/assets/gallery/inkblot-studio/src/core/paper.js'
import { readStudy, sample } from '../public/assets/gallery/inkblot-studio/src/core/study.js'
import { Replay } from '../public/assets/gallery/inkblot-studio/src/core/sheet.js'
import { compose, render, sheen } from '../public/assets/gallery/inkblot-studio/src/core/render.js'

const gallery = 'public/assets/gallery'
const studio = gallery + '/inkblot-studio'
const saved = async name => readStudy(await readFile('components/gallery/inkblot/' + name + '.inkblot.json', 'utf8'))
const fromReel = async name => readStudy(await readFile('scripts/inkblot/' + name + '.inkblot', 'utf8'))
const storm = await fromReel('23 - Summer Storm')
// The two dry boundaries are the first and second prints from the reel.
const layers = storm.actions.flatMap((action, i) => action.kind === 'dry'
  ? [{ ...storm, actions: storm.actions.slice(0, i) }] : [])
const prints = {
  storm, kite: await fromReel('46 - Kite'), rook: await fromReel('56 - Rook in Cobalt'),
  daybreak: await fromReel('18 - Daybreak'), signal: await fromReel('04 - Signal'),
  blue: layers[0], rose: layers[1], paper: { ...storm, actions: [] },
}
const replay = new Replay()
const night = CANVAS_THEMES.dark
// Keep each pigment distinct on navy, including the reel's custom inks.
const nightInks = {
  '#0846ed': '#448aff', '#ff1255': '#ff538a', '#ffb000': '#ffc149',
  '#ff3604': '#ff603a', '#571be4': '#b089ff', '#10101c': night.text,
  '#0d1119': night.text, '#ff3416': '#ff552e',
  '#60caff': '#4866ed', '#074aff': '#4985ff', '#121195': night.accent, '#040c38': '#c6eeff',
}
const brighten = color => nightInks[color] ?? color

function plate(doc, dark = false) {
  if (dark) doc = {
    ...doc,
    palette: typeof doc.palette === 'number' ? doc.palette : { ...doc.palette, colors: doc.palette.colors.map(brighten) },
    actions: doc.actions.map(a => typeof a.ink === 'string' ? { ...a, ink: brighten(a.ink) } : a),
  }
  const surface = compose(replay.restore(doc), doc.palette)
  const pixels = render(surface, 1, doc.time)
  if (dark) {
    // Replace only the paper contribution under the pigment and wet glints.
    const paper = rgb(night.surface), cream = [253, 251, 244]
    const shine = sheen(surface, doc.time)
    for (let i = 0; i < pixels.length; i += 4) {
      const bare = (1 - surface.ink[i + 3] / 255) * (1 - shine[i + 3] / 255)
      for (let c = 0; c < 3; c++) pixels[i + c] += (paper[c] - cream[c]) * bare
    }
  }
  return sharp(pixels, { raw: { width: W, height: H, channels: 4 } })
}

await mkdir(gallery + '/inkblot', { recursive: true })
for (const [name, doc] of Object.entries({ wings: sample(), tide: await saved('tide'), canopy: await saved('canopy') })) {
  await plate(doc).resize(180, 120).webp({ quality: 88 }).toFile(gallery + '/inkblot/' + name + '.webp')
}

const work = await mkdtemp(join(tmpdir(), 'inkblot-cards-'))
const browser = await webkit.launch()
try {
  const page = await browser.newPage({ viewport: { width: 960, height: 720 } })
  const html = await readFile(studio + '/index.html', 'utf8')
  const mat = html.match(/<section class="mat"[^]*?<\/section>/)[0]
  await page.setContent(mat)
  await page.addStyleTag({ path: studio + '/src/style.css' })
  await page.addStyleTag({ content: `
    body { display: block; }
    .mat { grid-template-columns: 100%; perspective: 1900px; }
    #paper { width: 1080px; height: 720px; }
    #paper, #leaf, #shadow, .front::after, .back::after { transition: none; }
    .front, .back { -webkit-backface-visibility: visible; backface-visibility: visible; }
    .front::after { opacity: calc(.45 * var(--light-on-fold)); }
    .back::after { opacity: var(--light-on-fold); }
    .night { --desk: ${night.page}; --light: #28394c; }
    .night .back { background: linear-gradient(90deg, #1b2a39, ${night.surface} 7%, #172230 90%, #1d2b3a); }
    .night .back #reverse { opacity: .23; }
    .night .back::after { background: linear-gradient(90deg, #020c1580, transparent 20%, #90b9ff22 80%, transparent); }
  ` })
  for (const dark of [false, true]) {
    await page.emulateMedia({ colorScheme: dark ? 'dark' : 'light' })
    const sources = {}
    for (const [name, doc] of Object.entries(prints)) {
      sources[name] = 'data:image/png;base64,' + (await plate(doc, dark).png().toBuffer()).toString('base64')
    }
    await page.evaluate(async ({ sources, dark }) => {
      document.body.classList.toggle('night', dark)
      const images = {}
      await Promise.all(Object.entries(sources).map(async ([name, src]) => {
        const img = new Image()
        img.src = src
        await img.decode()
        images[name] = img
      }))
      const el = id => document.getElementById(id)
      const ctx = id => el(id).getContext('2d')
      const paper = el('paper')
      const front = paper.querySelector('.front')
      const back = paper.querySelector('.back')
      const art = ctx('art')
      const card = document.createElement('canvas')
      card.width = 960
      card.height = 720
      const view = card.getContext('2d')
      const ease = t => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, t)))
      // Match the reel's cuts and small pushes. Frame for both card crops.
      // First frame, print, vertical midpoint, scale in, scale out.
      const shots = [
        [0, 'storm', 403, .84, .87],
        [24, 'kite', 441, 1, 1.06],
        [50, 'rook', 412, .91, .97],
        [75, 'daybreak', 364, .82, .87],
        [99, 'signal', 385, .83, .88],
        [123, 'blue', 403, .82, .82],
        [138, 'rose', 403, .82, .82],
        [164, 'storm', 403, .82, .84],
      ]
      window.seek = frame => {
        const index = shots.findLastIndex(([start]) => frame >= start)
        const [start, name, center, from, to] = shots[index]
        const end = shots[index + 1]?.[0] ?? 194
        // Hold the camera still from first lift to contact and back to flat.
        const lift = 150, flat = 181
        const turn = Math.min(ease((frame - lift) / 13), ease((flat - frame) / 15))
        const push = start > lift ? flat : start
        const scale = from + (to - from) * ease((frame - push) / (end - push))
        art.drawImage(images.paper, 0, 0)
        art.save()
        art.translate(600, 400)
        art.scale(scale, scale)
        art.drawImage(images[name], -600, -center)
        art.restore()
        paper.classList.toggle('folding', turn > 0)
        el('leaf').style.transform = 'rotateY(' + turn * -180 + 'deg)'
        el('leaf').style.setProperty('--light-on-fold', Math.sin(Math.PI * turn))
        el('shadow').style.opacity = turn
        if (turn) {
          // WebKit snapshots can flatten both faces of a preserved 3D layer.
          front.hidden = turn >= .5
          back.hidden = turn < .5
          ctx('pageFront').drawImage(el('art'), -600, 0)
          ctx('reverse').drawImage(el('art'), 0, 0)
          return null
        }
        // Only the 3D fold needs the browser compositor.
        view.drawImage(el('art'), -60, 0, 1080, 720)
        return card.toDataURL().split(',')[1]
      }
    }, { sources, dark })

    const name = dark ? 'inkblot-dark' : 'inkblot'
    const poster = name + '.webp', video = 'previews/' + name + '.mp4'
    const fps = 30
    for (let i = 0; i < fps * 6.5; i++) {
      if (i % fps === 0) console.log(name, i / fps)
      const pixels = await page.evaluate(frame => window.seek(frame), i)
      const frame = pixels ? Buffer.from(pixels, 'base64') : await page.screenshot()
      await writeFile(join(work, i + '.png'), frame)
      if (i === 0) await sharp(frame).webp({ quality: 92 }).toFile(join(work, poster))
    }
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(work, '%d.png'),
      '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'slow', '-crf', '20', '-maxrate', '3200k',
      '-bufsize', '4800k', '-movflags', '+faststart', join(gallery, video)])
    await writeFile(join(gallery, poster), await readFile(join(work, poster)))
    const registry = 'content/projectPreviews.ts'
    let content = await readFile(registry, 'utf8')
    for (const file of [poster, video]) {
      const revision = createHash('sha256').update(await readFile(join(gallery, file))).digest('hex').slice(0, 12)
      const path = '/assets/gallery/' + file
      const old = content.split(path + '?v=')[1]?.split("'")[0]
      if (!old) throw Error('Missing registration for ' + path)
      content = content.replace(path + '?v=' + old, path + '?v=' + revision)
    }
    await writeFile(registry, content)
    console.log('Captured ' + name)
  }
} finally {
  await browser.close()
  await rm(work, { recursive: true, force: true })
}

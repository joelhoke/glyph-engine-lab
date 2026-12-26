// Copy only the browser client from the specified revision of joelhoke/inkblot-playground.
import { execFileSync } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { brandSource, finishBranding, root } from '../../../scripts/studio-branding/branding.mjs'

const revision = '4653ce9425ae61bb4e4bbc77cf47dd2707b8f244'
const cwd = process.argv[2]
if (!cwd) throw Error('Supply the Inkblot checkout.')
const output = join(root, 'public/assets/gallery/inkblot-studio')
const source = path => execFileSync('git', ['show', revision + ':' + path], { cwd, encoding: 'utf8' })
const save = (path, text) => writeFile(join(output, path), text)
await mkdir(join(output, 'src/core'), { recursive: true })
for (const name of ['core/paper', 'core/study', 'core/sheet', 'core/press', 'core/render', 'worker', 'palettes']) {
  const path = 'src/' + name + '.js'
  await save(path, source(path))
}
const app = source('src/app.js')
const startup = '\ndraw()\n'
if (!app.endsWith(startup)) throw Error('Review the Inkblot startup sequence.')

// URL fragments stay in the browser. Reuse the file reader to validate the
// gallery print and resume its clock before the first frame is requested.
await save('src/app.js', app.slice(0, -startup.length) + `
const gallery = new URLSearchParams(location.hash.slice(1))
if (gallery.has('gallery')) {
  try {
    const doc = readStudy(gallery.get('gallery'))
    const elapsed = (Date.now() - Number(gallery.get('at'))) / 1000
    if (gallery.has('at') && Number.isFinite(elapsed))
      doc.time = Math.min(1e10, doc.time + Math.max(0, elapsed))
    history.load(doc)
    preview = false
    paletteMenu.openProject(doc)
    setPalette(doc.palette)
    const well = Number(gallery.get('ink'))
    if (Number.isInteger(well) && paletteInfo(doc.palette).colors[well]) setInk(well)
  } catch {
    say('Could not open the gallery print. Showing the sample instead.', 5000)
  }
}
draw()
`)
await save('src/style.css', source('src/style.css') + `
.brand { display: flex; align-items: center; gap: inherit; text-decoration: none; }
@media (max-width: 350px) {
  .brand { font-size: 21px; gap: 4px; }
  header #exportBtn { min-width: 0; padding-inline: 7px; }
}
`)
const html = source('index.html').replace('./src/style.css', `./src/style.css?v=${revision.slice(0, 12)}`)
await save('index.html', brandSource('inkblot', html))
await finishBranding('inkblot', output)

// Generate delivery assets for the static export. Keep the full-resolution
// source artwork, glTFs, geometry and credits intact.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { join, relative } from 'node:path'
import sharp from 'sharp'

const home = 'public/assets/home'
const output = join(home, 'optimized')

// Both predev and prebuild run this script. Cache fingerprints outside the
// export, and check the output too so removed or damaged files are rebuilt.
const cache = '.next/cache/home-media.json'
const previous = await readFile(cache, 'utf8').then(JSON.parse).catch(() => ({}))
const current = {}
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const recipe = digest(await readFile(new URL(import.meta.url))) + JSON.stringify(sharp.versions)

async function webp(source, target, width, settings) {
  const input = await readFile(source)
  const key = digest(JSON.stringify([recipe, digest(input), width, settings]))
  const cached = previous[target]
  if (cached?.key === key && await readFile(target).then(digest).catch(() => null) === cached.hash) {
    current[target] = cached
    return
  }
  const data = await sharp(input).resize({ width, withoutEnlargement: true }).webp(settings).toBuffer()
  await writeFile(target, data)
  current[target] = { key, hash: digest(data) }
}

// The gallery's tiles are roughly 300 CSS pixels wide. Leave the larger
// originals available for the homepage carousel and the full project pages.
const gallery = 'public/assets/gallery'
for (const dir of ['', 'previews']) {
  const target = join(gallery, 'tiles', dir)
  await mkdir(target, { recursive: true })
  for (const file of await readdir(join(gallery, dir))) {
    if (!file.endsWith('.webp')) continue
    await webp(join(gallery, dir, file), join(target, file), 640, { quality: 84 })
  }
}

for (const style of ['pencil', 'watercolor']) {
  const dir = join('sprites', style)
  await mkdir(join(output, dir), { recursive: true })
  for (const file of await readdir(join(home, dir))) {
    if (!file.endsWith('.png')) continue
    // The portrait and hands occupy 288px and 174px respectively at full scale.
    const width = file.startsWith('hand-') ? 384 : 576
    await webp(join(home, dir, file), join(output, dir, file.replace(/\.png$/, '.webp')),
      width, { quality: 90, alphaQuality: 100 })
  }
}

await webp(join(home, 'notebook-introduction.webp'), join(output, 'notebook-introduction.webp'), 512, { quality: 92 })
await webp('public/assets/work/RealComm-Highlights-poster.jpg', join(output, 'work-poster.webp'), 1024, { quality: 88 })

// The hero renders small objects even at 2x. Keep the larger texture sets
// for the full section views, sharing the original geometry in both cases.
async function prepareModel(directory, name, size) {
  const source = join(home, 'models', name)
  const target = join(directory, 'models', name)
  await mkdir(target, { recursive: true })
  const scene = JSON.parse(await readFile(join(source, 'scene.gltf'), 'utf8'))
  for (const buffer of scene.buffers) {
    buffer.uri = relative(target, join(source, buffer.uri)).replaceAll('\\', '/')
  }
  for (const image of scene.images) {
    const file = image.uri.split('/').pop().replace(/(\.lossless)?\.\w+$/, '.webp')
    // Encode normal and metallic/roughness data losslessly after resizing.
    await webp(join(source, image.uri), join(target, file), size, { lossless: !file.includes('baseColor'), quality: 90 })
    image.uri = file
  }
  await writeFile(join(target, 'scene.gltf'), JSON.stringify(scene))
}

for (const name of ['crt', 'phone', 'notebook', 'frame']) {
  await prepareModel(join(output, 'hero'), name, 512)
}
for (const [name, size] of Object.entries({ crt: 1024, phone: 768, frame: 640 })) {
  await prepareModel(output, name, size)
}

await mkdir('.next/cache', { recursive: true })
await writeFile(cache, JSON.stringify(current))

// Generate delivery assets for the static export. Keep the full-resolution
// source artwork, glTFs, geometry and credits intact.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import sharp from 'sharp'

const home = 'public/assets/home'
const output = join(home, 'optimized')

// The gallery's tiles are roughly 300 CSS pixels wide. Leave the larger
// originals available for the homepage carousel and the full project pages.
const gallery = 'public/assets/gallery'
for (const dir of ['', 'previews']) {
  const target = join(gallery, 'tiles', dir)
  await mkdir(target, { recursive: true })
  for (const file of await readdir(join(gallery, dir))) {
    if (!file.endsWith('.webp')) continue
    await sharp(join(gallery, dir, file))
      .resize({ width: 640, withoutEnlargement: true }).webp({ quality: 84 })
      .toFile(join(target, file))
  }
}

for (const style of ['pencil', 'watercolor']) {
  const dir = join('sprites', style)
  await mkdir(join(output, dir), { recursive: true })
  for (const file of await readdir(join(home, dir))) {
    if (!file.endsWith('.png')) continue
    await sharp(join(home, dir, file)).webp({ quality: 90, alphaQuality: 100 })
      .toFile(join(output, dir, file.replace(/\.png$/, '.webp')))
  }
}

// The CRT also appears at the larger Work-section size. Keep normal and
// metallic/roughness channels independent with lossless encoding after resize.
for (const [name, size] of Object.entries({ crt: 1024, phone: 768, notebook: 768, frame: 640 })) {
  const source = join(home, 'models', name)
  const target = join(output, 'models', name)
  await mkdir(target, { recursive: true })
  const scene = JSON.parse(await readFile(join(source, 'scene.gltf'), 'utf8'))
  for (const buffer of scene.buffers) {
    buffer.uri = relative(target, join(source, buffer.uri)).replaceAll('\\', '/')
  }
  for (const image of scene.images) {
    const file = image.uri.split('/').pop().replace(/(\.lossless)?\.\w+$/, '.webp')
    await sharp(join(source, image.uri))
      .resize(size, size, { fit: 'inside', withoutEnlargement: true })
      .webp({ lossless: !file.includes('baseColor'), quality: 90 })
      .toFile(join(target, file))
    image.uri = file
  }
  await writeFile(join(target, 'scene.gltf'), JSON.stringify(scene))
}

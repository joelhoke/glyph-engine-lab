import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'
import { root, faviconSvg } from './branding.mjs'

await writeFile(join(root, 'public/favicon.svg'), faviconSvg({ adaptive: true }))
for (const [name, color, size] of [
  ['favicon-32x32.png', '#f7fbff', 32],
  ['favicon-light-32x32.png', '#101826', 32],
  ['apple-icon-180x180.png', '#101826', 180],
]) {
  await sharp(Buffer.from(faviconSvg({ color })), { density: 600 }).resize(size, size).png().toFile(join(root, 'public', name))
}
console.log('Generated transparent JH icons from the canonical vector.')

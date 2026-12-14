// node components/gallery/treely/build-atlas.mjs <Treely checkout with npm ci>
import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, readFile, realpath, rename, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const revision = '7fa447b89656a299b99dfd4a023f2b2584a3c090'
if (!process.argv[2]) throw Error('Supply the Treely checkout with its locked dependencies installed.')
const source = resolve(process.argv[2])
const base = '/assets/gallery/treely/'
const site = fileURLToPath(new URL('../../../public/', import.meta.url))
const stage = await realpath(await mkdtemp(join(tmpdir(), 'jh-treely-')))
try {
  const archive = join(stage, 'source.tar')
  execFileSync('git', ['archive', '--output', archive, revision, 'index.html', 'vite.config.ts',
    'tsconfig.json', 'package.json', 'public', 'src', 'DATA.md'], { cwd: source })
  execFileSync('tar', ['-xf', archive, '-C', stage])
  await symlink(join(source, 'node_modules'), join(stage, 'node_modules'), 'dir')

  // Vite handles the HTML and imported textures. The species picker also
  // constructs two root-relative URLs at runtime, including the bloom plates.
  const main = join(stage, 'src/main.ts')
  const app = await readFile(main, 'utf8')
  if (app.match(/\/atlas\//g)?.length !== 2) throw Error('Check Treely species image paths')
  await writeFile(main, app.replaceAll('/atlas/', base + 'atlas/'))
  await cp(join(stage, 'DATA.md'), join(stage, 'public/licenses/Model-notes.txt'))

  const entry = join(stage, 'index.html')
  const html = await readFile(entry, 'utf8')
  await writeFile(entry, html.replace('</head>', `<link rel="canonical" href="https://joelhoke.me/gallery/treely">
<meta property="og:title" content="Treely — A living atlas of trees">
<meta property="og:url" content="https://joelhoke.me/gallery/treely">
<meta property="og:image" content="https://joelhoke.me/assets/gallery/treely.webp">
</head>`).replace('</body>', '<script type="module" src="/gallery.js"></script></body>'))
  await cp(new URL('gallery.js', import.meta.url), join(stage, 'gallery.js'))
  await cp(new URL('gallery.css', import.meta.url), join(stage, 'gallery.css'))
  // Load the config in memory so Vite never writes through the dependency symlink.
  execFileSync(process.execPath, [join(stage, 'node_modules/vite/bin/vite.js'), 'build', '--configLoader', 'runner', '--base', base],
    { cwd: stage, stdio: 'inherit' })

  // Pages serves the same document at /gallery/treely and inside GalleryDialog.
  const dist = join(stage, 'dist')
  await rename(join(dist, 'index.html'), join(site, 'gallery/treely.html'))
  const assets = join(site, base)
  await rm(assets, { recursive: true, force: true })
  await cp(dist, assets, { recursive: true })
} finally {
  await rm(stage, { recursive: true, force: true })
}

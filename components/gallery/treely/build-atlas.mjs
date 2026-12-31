// node components/gallery/treely/build-atlas.mjs <Treely checkout with npm ci>
import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, readFile, realpath, rename, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const revision = '412aa96a4b55bd3568a130f87724bcf2e69d4e49'
const notices = ['LICENSE', 'EXPORT_LICENSE.md', 'THIRD_PARTY_NOTICES.md']
if (!process.argv[2]) throw Error('Supply the Treely checkout with its locked dependencies installed.')
const source = resolve(process.argv[2])
const base = '/assets/gallery/treely/'
const site = fileURLToPath(new URL('../../../public/', import.meta.url))
const stage = await realpath(await mkdtemp(join(tmpdir(), 'jh-treely-')))
try {
  const archive = join(stage, 'source.tar')
  execFileSync('git', ['archive', '--output', archive, revision, 'index.html', 'vite.config.ts',
    'tsconfig.json', 'package.json', 'public', 'src', 'Fruitly', 'DATA.md', ...notices], { cwd: source })
  execFileSync('tar', ['-xf', archive, '-C', stage])
  for (const patch of ['mobile-resolution.patch', 'system-theme.patch', 'fruitly-page.patch']) {
    execFileSync('git', ['apply', '--no-index', fileURLToPath(new URL(patch, import.meta.url))], { cwd: stage })
  }
  await symlink(join(source, 'node_modules'), join(stage, 'node_modules'), 'dir')

  // Vite handles HTML and imports. The grid and globe build their own image
  // URLs, including a concatenated bloom filename. Refresh cached plates too.
  for (const [file, count] of [['main.ts', 2], ['globe.ts', 3]]) {
    const path = join(stage, 'src', file)
    let app = await readFile(path, 'utf8')
    const images = /\.\/(?:atlas|globe)\/.*?\.webp/g
    if (app.match(images)?.length !== count) throw Error(`Check Treely image paths in ${file}`)
    app = app.replace(images, url => base + url.slice(2) + '?v=' + revision.slice(0, 12))
    if (file === 'main.ts') {
      for (const name of notices) {
        const href = `href="./${name}"`
        if (!app.includes(href)) throw Error(`Check Treely download link for ${name}`)
        app = app.replaceAll(href, `href="${base}${name}"`)
      }
    }
    await writeFile(path, app)
  }
  await cp(join(stage, 'DATA.md'), join(stage, 'public/licenses/Model-notes.txt'))

  const entry = join(stage, 'index.html')
  // Vite applies --base to public files referenced from the root.
  const html = (await readFile(entry, 'utf8')).replace('src="./tree.svg"', 'src="/tree.svg"')
  await writeFile(entry, html.replace('</head>', `<link rel="canonical" href="https://joelhoke.me/gallery/treely">
<meta property="og:title" content="Treely — A living atlas of trees">
<meta property="og:url" content="https://joelhoke.me/gallery/treely">
<meta property="og:image" content="https://joelhoke.me/assets/gallery/treely.webp">
</head>`).replace('</body>', '<script type="module" src="/gallery.js"></script></body>'))
  await cp(new URL('gallery.js', import.meta.url), join(stage, 'gallery.js'))
  await cp(new URL('gallery.css', import.meta.url), join(stage, 'gallery.css'))
  // Load the config in memory so Vite never writes through the dependency symlink.
  execFileSync(process.execPath, [join(stage, 'node_modules/vite/bin/vite.js'), 'build', '--configLoader', 'runner', '--base', base],
    { cwd: stage, stdio: 'inherit', env: { ...process.env, VITE_TREELY_URL: '/gallery/treely' } })

  // Both entry points share one set of model, weather, renderer and license files.
  const dist = join(stage, 'dist')
  await rename(join(dist, 'index.html'), join(site, 'gallery/treely.html'))
  await rename(join(dist, 'Fruitly/index.html'), join(site, 'gallery/fruitly.html'))
  const assets = join(site, base)
  await rm(assets, { recursive: true, force: true })
  await cp(dist, assets, { recursive: true })
} finally {
  await rm(stage, { recursive: true, force: true })
}

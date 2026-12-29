// Build the portfolio's full studio from the owner's pinned loonz-air-studio Sites checkout.
// npm install --prefix <isolated-deps> vite@8.0.13 @tailwindcss/postcss@4.2.1 tailwindcss@4.2.1 react@19.2.6 react-dom@19.2.6 scheduler@0.27.0 lucide-react@1.31.0 poly2tri@1.5.0 three@0.183.2
// node components/gallery/loonz/build-full-studio.mjs <source-checkout> <isolated-deps>
import { stageHandoff } from '../../../scripts/studio-handoff.mjs'
import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'
import { brandStagedSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs'

if (process.argv.length !== 4) throw new Error('Pass the original Loonz checkout and the isolated build dependency directory.')
const source = resolve(process.argv[2])
const dependencies = resolve(process.argv[3], 'node_modules')
const requireDependency = createRequire(join(dependencies, '../package.json'))
const { build } = await import(pathToFileURL(requireDependency.resolve('vite')))
const tailwind = requireDependency('@tailwindcss/postcss')
const revision = 'ab92b396bc4957fbad6a45a13595de855a3310dc'
const patch = fileURLToPath(new URL('full-studio.patch', import.meta.url))
const colors = fileURLToPath(new URL('engine/colors.ts', import.meta.url))
const output = fileURLToPath(new URL('../../../public/assets/gallery/loonz-studio/', import.meta.url))
const stage = await realpath(await mkdtemp(join(tmpdir(), 'loonz-studio-')))

try {
  // Limit the input to the browser UI. The upstream hosting configuration and server are unused.
  const archive = execFileSync('git', ['-C', source, 'archive', revision, '--', 'app/globals.css', 'app/page.tsx', 'components/loonz', 'lib/loonz', 'public/favicon.svg'])
  execFileSync('tar', ['-xf', '-', '-C', stage], { input: archive })
  execFileSync('git', ['apply', '--no-index', patch], { cwd: stage })
  await stageHandoff(stage, 'loonz')
  await brandStagedSource('loonz', stage)
  await symlink(dependencies, join(stage, 'node_modules'), 'dir')
  await writeFile(join(stage, 'tsconfig.json'), JSON.stringify({ compilerOptions: { jsx: 'react-jsx', module: 'esnext', target: 'es2022', moduleResolution: 'bundler' } }))
  await writeFile(join(stage, 'main.tsx'), `import { createRoot } from 'react-dom/client'
import Playground from './app/page'
import './app/globals.css'

createRoot(document.getElementById('root')!).render(<Playground />)
`)
  await writeFile(join(stage, 'index.html'), `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Draw a shape. Give it life. A playful studio for reflective foil balloons.">
    <title>Loonz — Imagination, inflated.</title>
    <link rel="icon" href="./favicon.svg" type="image/svg+xml">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/main.tsx"></script>
  </body>
</html>
`)
  await build({
    configFile: false,
    root: stage,
    base: './',
    resolve: { alias: { '@portfolio/loonz-colors': colors, '@': stage } },
    define: { global: 'globalThis' }, // poly2tri uses the same global in the renderer and worker.
    css: { postcss: { plugins: [tailwind({ base: stage })] } },
    worker: { format: 'es' },
    build: { license: { fileName: 'THIRD-PARTY-LICENSES.txt' } },
  })
  const dist = join(stage, 'dist')
  const noticePath = join(dist, 'THIRD-PARTY-LICENSES.txt')
  const notices = await readFile(noticePath, 'utf8')
  const cssLicense = await readFile(join(dependencies, 'tailwindcss/LICENSE'), 'utf8')
  await writeFile(noticePath, notices + '\n## tailwindcss\n\n' + cssLicense)

  const assets = new Set(await readdir(join(dist, 'assets')))
  await cp(dist, output, { recursive: true })
  await finishBranding('loonz', output)
  for (const name of await readdir(join(output, 'assets'))) {
    if (!assets.has(name) && /^(index|physics\.worker)-[\w-]+\.(js|css)$/.test(name)) {
      await rm(join(output, 'assets', name))
    }
  }
} finally {
  await rm(stage, { recursive: true, force: true })
}

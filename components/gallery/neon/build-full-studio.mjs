// node components/gallery/neon/build-full-studio.mjs <neon-shape-studio checkout> <isolated deps>
import { stageHandoff } from '../../../scripts/studio-handoff.mjs'
import { execFileSync } from 'node:child_process'
import { mkdtemp, realpath, rm, symlink, writeFile, cp, readFile, readdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { root, brandStagedSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs'

if (process.argv.length !== 4) throw Error('Pass the Neon Trip checkout and isolated dependency directory.')
const source = resolve(process.argv[2])
const dependencies = resolve(process.argv[3], 'node_modules')
const requireDependency = createRequire(resolve(process.argv[3], 'package.json'))
const { build } = await import(pathToFileURL(requireDependency.resolve('vite')))
const tailwind = requireDependency('@tailwindcss/postcss')
const output = join(root, 'public/assets/gallery/neon-trip-studio')
const revision = 'bc4365ec82ccc91c1a2e072f14c9f6e12fb2909e'
const stage = await realpath(await mkdtemp(join(tmpdir(), 'jh-neon-trip-brand-')))
try {
  const archive = execFileSync('git', ['archive', revision, '--', 'app/page.tsx', 'app/globals.css', 'app/shader.ts', 'app/text-mask.ts'], { cwd: source })
  execFileSync('tar', ['-xf', '-', '-C', stage], { input: archive })
  await stageHandoff(stage, 'neon')
  await brandStagedSource('neon-trip', stage)
  await symlink(dependencies, join(stage, 'node_modules'), 'dir')
  await writeFile(join(stage, 'tsconfig.json'), JSON.stringify({ compilerOptions: { jsx: 'react-jsx', module: 'esnext', target: 'es2022', moduleResolution: 'bundler' } }))
  await writeFile(join(stage, 'main.tsx'), `import { createRoot } from 'react-dom/client'; import Studio from './app/page'; import './app/globals.css'; createRoot(document.getElementById('root')!).render(<Studio />);`)
  await writeFile(join(stage, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="A little experiment in light. Explore luminous shapes and type, flowing colors, and endless motion."><title>Neon — Form &amp; Type Playground</title></head><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>`)
  await build({ root: stage, configFile: false, base: './', css: { postcss: { plugins: [tailwind({ base: stage })] } }, build: { license: { fileName: 'THIRD-PARTY-LICENSES.txt' } } })
  const dist = join(stage, 'dist')
  const notice = join(dist, 'THIRD-PARTY-LICENSES.txt')
  await writeFile(notice, await readFile(notice, 'utf8') + '\n## tailwindcss\n\n' + await readFile(join(dependencies, 'tailwindcss/LICENSE'), 'utf8'))
  const assets = new Set(await readdir(join(dist, 'assets')))
  await cp(dist, output, { recursive: true })
  await finishBranding('neon-trip', output)
  for (const name of await readdir(join(output, 'assets'))) {
    if (!assets.has(name) && /^index-[\w-]+\.(js|css)$/.test(name)) await rm(join(output, 'assets', name))
  }
} finally {
  await rm(stage, { recursive: true, force: true })
}

// node components/gallery/darkwater/build-full-studio.mjs <DarkWater checkout> <esbuild deps>
import { stageHandoff } from '../../../scripts/studio-handoff.mjs'
import { execFileSync } from 'node:child_process'
import { mkdtemp, rm, writeFile, readFile, cp, mkdir } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { createRequire } from 'node:module'
import { createHash } from 'node:crypto'
import { root, brandStagedSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs'

if (process.argv.length !== 4) throw Error('Pass the DarkWater checkout and esbuild dependency directory.')
const source = resolve(process.argv[2])
const { build } = createRequire(resolve(process.argv[3], 'package.json'))('esbuild')
const output = join(root, 'public/assets/gallery/darkwater-studio')
const revision = '0d207080ebb992e98d30d10369bd7b0243301ae9'
const stage = await mkdtemp(join(tmpdir(), 'jh-darkwater-brand-'))
try {
  const archive = execFileSync('git', ['archive', revision, '--', 'src', 'LICENSE', 'THIRD_PARTY_NOTICES.md'], { cwd: source })
  execFileSync('tar', ['-xf', '-', '-C', stage], { input: archive })
  execFileSync('git', ['apply', '--no-index', join(root, 'components/gallery/darkwater/full-studio.patch')], { cwd: stage })
  // The gallery's renderer and shader add theme-aware backgrounds to this revision.
  for (const file of ['renderer.js', 'shaders.js']) {
    await cp(new URL('./engine/studio/' + file, import.meta.url), join(stage, 'src/studio', file))
  }
  await stageHandoff(stage, 'darkwater')
  await brandStagedSource('darkwater', stage)
  await build({ entryPoints: [join(stage, 'src/studio/main.js')], outdir: join(stage, 'dist'), entryNames: 'studio', chunkNames: 'chunks/[name]-[hash]',
    nodePaths: [join(root, 'node_modules')], bundle: true, minify: true, splitting: true, format: 'esm', target: 'es2022', legalComments: 'eof' })
  await mkdir(output, { recursive: true })
  await cp(join(stage, 'dist'), output, { recursive: true })
  let html = await readFile(new URL('studio.html', import.meta.url), 'utf8')
  for (const name of ['studio.js', 'studio.css']) {
    const version = createHash('sha256').update(await readFile(join(output, name))).digest('hex').slice(0, 12)
    html = html.replace(`./${name}`, `./${name}?v=${version}`)
  }
  await writeFile(join(output, 'index.html'), html)
  await finishBranding('darkwater', output)
} finally {
  await rm(stage, { recursive: true, force: true })
}

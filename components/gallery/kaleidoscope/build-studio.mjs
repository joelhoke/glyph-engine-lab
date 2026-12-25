// Run with the original Kaleidoscope Studio checkout and its locked dependencies.
import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { brandStagedSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs'

const revision = '94b10561c662d2fe226dd82cf05b5d1028349dc3'
if (!process.argv[2]) throw Error('Supply the Kaleidoscope checkout with npm ci already run.')
const source = resolve(process.argv[2])
const here = dirname(fileURLToPath(import.meta.url))
const output = resolve(here, '../../../public/assets/gallery/kaleidoscope-studio')
const stage = await realpath(await mkdtemp(join(tmpdir(), 'jh-kaleidoscope-build-')))
try {
  const archive = join(stage, 'source.tar')
  execFileSync('git', ['archive', '--output', archive, revision], { cwd: source })
  execFileSync('tar', ['-xf', archive, '-C', stage])
  await symlink(join(source, 'node_modules'), join(stage, 'node_modules'), 'dir')
  await brandStagedSource('kaleidoscope', stage)
  for (const file of ['gallery.mjs', 'studio-storage.mjs', 'studio.css']) await cp(join(here, file), join(stage, 'src', file))

  // Keep the source project intact for the card capture. The live library
  // starts face-on and retains the artist's size and spacing animation.
  const studyPath = join(stage, 'src/study.ts')
  const { front, parseProject, initialLibrary: originalLibrary } = await import(pathToFileURL(studyPath).href + '?original')
  const bloom = parseProject(JSON.parse(await readFile(join(here, 'amber-bloom.kaleidoscope.json'), 'utf8')))
  // Recognize the two unchanged presets in browser libraries from the first
  // preview. Only the editor needs these values. Never discard a changed wheel.
  const { pieces, ...retired } = originalLibrary().entries.find(e => e.id === 'twin').original
  await writeFile(join(stage, 'src/previous-studies.mjs'), `import { arrange } from './chamber.ts'
export function previousStudies(bloom) {
  const twin = ${JSON.stringify(retired)}
  twin.pieces = arrange(twin.seed, twin.values.symmetry, true)
  return { bloom: { ...bloom, tracks: ${JSON.stringify(bloom.study.tracks)} }, twin }
}
`)
  bloom.study.values.camera = front
  delete bloom.study.tracks.camera
  const patch = async (path, anchor, replacement) => {
    const code = await readFile(path, 'utf8')
    if (code.split(anchor).length !== 2) throw Error(`Review ${anchor} in ${path}`)
    await writeFile(path, code.replace(anchor, () => replacement))
  }
  // Reconstruct Joel's two movie exports with the studio's own glass wheels.
  // Mint Halo uses the 11-fold seed's arrangement viewed through 10 folds.
  // Cyan Tide turns the barrel by 11 degrees over the 12-second loop.
  const sourceStudy = await readFile(studyPath, 'utf8')
  const oldPresets = sourceStudy.slice(sourceStudy.indexOf('  const third: Study'), sourceStudy.indexOf('export function randomize'))
  await patch(studyPath, oldPresets, `  const bloom: Study = ${JSON.stringify(bloom.study)}
  const mint = copy(first)
  randomize(mint, 70338)
  mint.name = 'Mint Halo'
  mint.style = 'relief'
  Object.assign(mint.values, { symmetry: 10, rotation: -127.736, size: 101, refraction: 84 })
  const tide: Study = {
    ...first, name: 'Cyan Tide', mirrors: 3,
    values: { ...first.values, rotation: 59, size: 122, refraction: 47 },
    tracks: { rotation: [{ time: 0, value: 59 }, { time: 377 / 60, value: 70 }] },
  }
  const presets = { bloom, mint, tide, horizon: second }
  return { current: 'bloom', entries: Object.entries(presets).map(([id, study]) => ({
    id, original: copy(study), edit: copy(study), time: id === 'bloom' ? ${bloom.time} : 0, playing: true,
  })) }
}
`)
  const main = join(stage, 'src/main.ts')
  await patch(join(stage, 'src/storage.ts'), 'const store=', 'export const store=')
  await patch(main, "from './storage.ts'", "from './studio-storage.mjs'")
  await patch(main, 'const current=()=>', `import './studio.css'
import { openGalleryStudy, presetCount } from './gallery.mjs'
openGalleryStudy(lib)
const current=()=>`)
  await patch(main, 'lib.entries.slice(0,3)', 'lib.entries.slice(0,presetCount)')
  await patch(main, 'i>2?tool', 'i>=presetCount?tool')
  await patch(main, 'if(i>2)on', 'if(i>=presetCount)on')

  // The gallery and editor share one hashed renderer. Only the full editor
  // imports the library UI, file formats, and video export dependencies.
  const require = createRequire(join(source, 'package.json'))
  const { build } = await import(pathToFileURL(require.resolve('vite')).href)
  await build({
    root: stage, configFile: false, publicDir: false, base: './',
    build: {
      manifest: true,
      rollupOptions: {
        preserveEntrySignatures: 'strict',
        input: { studio: join(stage, 'index.html'), preview: join(stage, 'src/gallery.mjs') },
      },
    },
  })
  const dist = join(stage, 'dist')
  const manifest = JSON.parse(await readFile(join(dist, '.vite/manifest.json'), 'utf8'))
  const previewFile = manifest['src/gallery.mjs'].file
  await finishBranding('kaleidoscope', dist)
  const notices = []
  for (const name of ['three', '@fontsource-variable/inter', 'lucide', 'fflate', 'mediabunny']) {
    const dir = join(source, 'node_modules', name)
    const { version } = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8'))
    notices.push(`${name} ${version} — https://www.npmjs.com/package/${name}/v/${version}\n\n${await readFile(join(dir, 'LICENSE'), 'utf8')}`)
  }
  await writeFile(join(dist, 'THIRD-PARTY-NOTICES.txt'), notices.join('\n\n'))
  const { initialLibrary, palettes } = await import(pathToFileURL(join(stage, 'src/study.ts')).href)
  const studies = initialLibrary().entries.map(({ id, original: s }) => {
    const { symmetry, rotation, palette, size, refraction, tumble, glow } = s.values
    const { layout, background } = s.composition
    return { study: id, name: s.name, layout, background, mirrors: s.mirrors, triangle: s.triangle, symmetry, rotation, palette, size: s.tracks.size ? 100 : size, refraction, tumble, glow }
  })
  await rm(join(dist, '.vite'), { recursive: true })
  await rm(join(output, 'assets'), { recursive: true, force: true })
  await cp(dist, output, { recursive: true })
  const rows = entries => '[\n' + entries.map(entry => '  ' + JSON.stringify(entry) + ',').join('\n') + '\n]'
  await writeFile(join(here, 'studio.ts'), `// Generated by build-studio.mjs from the original studio.
export const previewUrl = '/assets/gallery/kaleidoscope-studio/${previewFile}'
export const openingTime = ${bloom.time}
export const studies = ${rows(studies)}
export const palettes = ${rows(palettes)}
`)
} finally {
  await rm(stage, { recursive: true, force: true })
}

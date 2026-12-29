// From a clean checkout of Joel's original Three.Gradient at the revision below:
// run npm ci there, then node build-full-studio.mjs <checkout> [output-directory].
import { handoffSource } from '../../../scripts/studio-handoff.mjs'
import { execFileSync } from 'node:child_process'
import { appendFile, copyFile, mkdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { brandSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs'

const revision = 'f3f105e45564f5083cef99d7299aadf153ce5917'
const base = '/assets/gallery/three-gradient-studio/'
if (!process.argv[2]) throw Error('Supply the original Three.Gradient checkout with its locked dependencies installed.')
const source = resolve(process.argv[2])
const out = process.argv[3] ? resolve(process.argv[3]) : fileURLToPath(new URL('../../../public' + base, import.meta.url))
if (execFileSync('git', ['rev-parse', 'HEAD'], { cwd: source, encoding: 'utf8' }).trim() !== revision) {
  throw Error('Expected Three.Gradient revision ' + revision)
}
execFileSync('git', ['diff', '--quiet', revision, '--', 'src', 'index.html', 'package.json', 'package-lock.json'], { cwd: source })

const fromSource = createRequire(join(source, 'package.json'))
const { build } = await import(pathToFileURL(fromSource.resolve('vite')).href)
await build({
  root: source,
  base,
  configFile: false,
  publicDir: false,
  build: { outDir: out, emptyOutDir: false, license: { fileName: 'THIRD_PARTY_NOTICES.md' } },
  plugins: [{
    name: 'portfolio-decoder-paths',
    enforce: 'pre',
    async transform(code, id) {
      if (id === join(source, 'src/App.tsx')) return brandSource('three-gradient', await handoffSource('three-gradient', 'src/App.tsx', id))
      if (id !== join(source, 'src/assets.ts')) return
      const paths = code.match(/'\/decoders\//g)
      if (paths?.length !== 3) throw Error('Check the upstream decoder paths before packaging.')
      return code.replaceAll("'/decoders/", "'" + base + "decoders/")
    },
    transformIndexHtml() {
      return [{ tag: 'link', attrs: { rel: 'license', href: './THIRD_PARTY_NOTICES.md' }, injectTo: 'head' }]
    },
  }],
})
await finishBranding('three-gradient', out)

// Only the loaders' runtime files are needed. Encoder binaries and the
// upstream test fixture never enter the public build.
const libraries = join(source, 'node_modules/three/examples/jsm/libs')
const decoders = {
  draco: ['draco_decoder.js', 'draco_wasm_wrapper.js', 'draco_decoder.wasm', 'README.md'],
  basis: ['basis_transcoder.js', 'basis_transcoder.wasm', 'README.md'],
}
for (const [name, files] of Object.entries(decoders)) {
  const dest = join(out, 'decoders', name)
  await mkdir(dest, { recursive: true })
  for (const file of files) await copyFile(join(libraries, name, file), join(dest, file))
}

const apacheLicense = await readFile(join(source, 'node_modules/typescript/LICENSE.txt'), 'utf8')
const { version } = JSON.parse(await readFile(join(source, 'node_modules/mediabunny/package.json'), 'utf8'))
await appendFile(join(out, 'THIRD_PARTY_NOTICES.md'), `
## MediaBunny source

The unmodified MediaBunny source distributed under the MPL-2.0 is available in the [matching published source package](https://registry.npmjs.org/mediabunny/-/mediabunny-${version}.tgz), in its src directory.

## Decoder libraries

The Three.js loaders include [meshoptimizer](https://github.com/zeux/meshoptimizer) (MIT, copyright Arseny Kapoulkine), [ktx-parse](https://github.com/donmccurdy/ktx-parse), and [zstddec](https://github.com/donmccurdy/zstddec).
The [Draco](./decoders/draco/README.md) and [Basis Universal](./decoders/basis/README.md) runtime decoders use the Apache License 2.0.

${apacheLicense.trim()}
`)

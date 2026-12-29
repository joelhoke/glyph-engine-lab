// Rebuild the public Aurora editor from a source checkout and an isolated dependency directory.
// Source: https://github.com/joelhoke/aurora-bands at d82d105c92c33ffafb293cdd2261b7927002cf9d.
// npm install --prefix <deps> esbuild@0.28.0 react@19.2.6 react-dom@19.2.6 scheduler@0.27.0 lucide-react@1.31.0 @fontsource-variable/dm-sans@5.3.0 @fontsource-variable/manrope@5.3.0
// node components/gallery/gradient-bands/build-full-studio.mjs <source-checkout> <deps>
import { handoffSource } from '../../../scripts/studio-handoff.mjs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { brandSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs'

if (process.argv.length !== 4) throw new Error('Pass the Aurora source checkout and build dependency directory.')
const source = resolve(process.argv[2])
const modules = resolve(process.argv[3], 'node_modules')
const { build } = createRequire(resolve(process.argv[3], 'package.json'))('esbuild')
const output = fileURLToPath(new URL('../../../public/assets/gallery/gradient-bands-studio/', import.meta.url))
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: source, encoding: 'utf8' }).trim()
const cacheKey = bytes => createHash('sha256').update(bytes).digest('hex').slice(0, 12)

const result = await build({
  stdin: {
    contents: "import { createRoot } from 'react-dom/client'; import Studio from './page'; createRoot(document.getElementById('studio')).render(<Studio />)",
    resolveDir: join(source, 'app'),
    loader: 'tsx',
  },
  nodePaths: [modules],
  jsx: 'automatic',
  // The upstream editor's homepage is the Next app root. Point that link back to the portfolio playground.
  plugins: [{
    name: 'portfolio-home',
    setup(builder) {
      builder.onLoad({ filter: /\/app\/page\.tsx$/ }, async ({ path }) => {
        const original = await handoffSource('gradient-bands', 'app/page.tsx', path)
        const contents = original.replace('href="/" aria-label="Aurora home"', 'href="/gallery/gradient-bands" aria-label="Back to Gradient Bands"')
        if (contents === original) throw new Error('Check the Aurora home link against the new source.')
        return { contents: brandSource('gradient-bands', contents), loader: 'tsx', resolveDir: join(source, 'app') }
      })
    },
  }],
  bundle: true,
  platform: 'browser',
  format: 'esm',
  target: 'es2022',
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'eof',
  write: false,
})
const script = result.outputFiles[0].contents

const files = new Map([['studio.js', script], ['favicon.svg', await readFile(join(source, 'public/favicon.svg'))]])
const fonts = [['dm-sans', 'DM Sans', '100 1000'], ['manrope', 'Manrope', '200 800']]
const fontFaces = []
for (const [slug, family, weights] of fonts) {
  const name = slug + '-latin-wght-normal.woff2'
  const bytes = await readFile(join(modules, '@fontsource-variable', slug, 'files', name))
  files.set(name, bytes)
  fontFaces.push(`@font-face{font-family:'${family}';font-style:normal;font-weight:${weights};font-display:swap;src:url('./${name}?v=${cacheKey(bytes)}') format('woff2')}`)
}
const originalCss = await readFile(join(source, 'app/globals.css'), 'utf8')
const googleImport = /^@import url\('https:\/\/fonts\.googleapis\.com\/[^']+'\);/
if (!googleImport.test(originalCss)) throw new Error('Check the original studio fonts before building.')
const css = originalCss.replace(googleImport, fontFaces.join('\n'))
files.set('studio.css', css)

const packages = ['react', 'react-dom', 'scheduler', 'lucide-react', '@fontsource-variable/dm-sans', '@fontsource-variable/manrope']
const notices = []
for (const name of packages) {
  notices.push(name + '\n\n' + (await readFile(join(modules, name, 'LICENSE'), 'utf8')).trim())
}
files.set('THIRD_PARTY_NOTICES.txt', notices.join('\n\n---\n\n') + '\n')
files.set('index.html', `<!doctype html>
<!-- Aurora by Joel Hoke, from https://github.com/joelhoke/aurora-bands/commit/${revision} -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Aurora — Band playground</title>
  <meta name="description" content="Draw, shape, and animate luminous gradient bands in the full Aurora studio.">
  <link rel="icon" href="./favicon.svg">
  <link rel="stylesheet" href="./studio.css?v=${cacheKey(css)}">
</head>
<body>
  <div id="studio"></div>
  <script type="module" src="./studio.js?v=${cacheKey(script)}"></script>
</body>
</html>
`)
await mkdir(output, { recursive: true })
for (const [name, bytes] of files) await writeFile(join(output, name), bytes)
await finishBranding('gradient-bands', output)

import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, realpath, rename, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

if (!process.argv[2]) throw new Error('Pass the path to the controller-flip source checkout.')
const root = await realpath(process.argv[2])
const manifest = join(root, 'package.json')
const { name } = JSON.parse(await readFile(manifest, 'utf8'))
if (name !== 'controller-flip') throw new Error('Expected the PettyShetty controller-flip checkout.')

const { build } = await import(pathToFileURL(createRequire(manifest).resolve('vite')))
const output = fileURLToPath(new URL('../public/play/pettyshetty', import.meta.url))
await mkdir(dirname(output), { recursive: true })
const stage = await mkdtemp(join(dirname(output), '.pettyshetty-'))
const release = join(stage, 'release')
const previous = join(stage, 'previous')

try {
  await build({
    root,
    base: '/play/pettyshetty/',
    define: { 'import.meta.env.VITE_LEADERBOARD_PATH': JSON.stringify('/api/pettyshetty/leaderboard') },
    // The original Vite config also packages a Worker for its original host.
    configFile: false,
    envDir: false,
    build: { outDir: release, emptyOutDir: true },
  })
  if (existsSync(output)) await rename(output, previous)
  try {
    await rename(release, output)
  } catch (error) {
    if (existsSync(previous)) await rename(previous, output)
    throw error
  }
} finally {
  // Keep a recoverable copy in the staging directory if a restore failed.
  if (existsSync(output) || !existsSync(previous)) await rm(stage, { recursive: true, force: true })
}

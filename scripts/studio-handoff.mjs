import { execFileSync } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const gallery = fileURLToPath(new URL('../components/gallery/', import.meta.url))

// Apply the portfolio adapters only to the disposable copy of each editor.
export async function stageHandoff(stage, project) {
  await copyFile(join(gallery, 'playground/studioHandoff.ts'), join(stage, 'studioHandoff.ts'))
  execFileSync('git', ['apply', '--no-index', join(gallery, project, 'handoff.patch')], { cwd: stage })
}

// The Three.Gradient and Aurora builds use loader hooks instead of a staged checkout.
export async function handoffSource(project, file, sourcePath) {
  const stage = await mkdtemp(join(tmpdir(), 'jh-handoff-'))
  try {
    const path = join(stage, file)
    await mkdir(dirname(path), { recursive: true })
    await copyFile(sourcePath, path)
    await stageHandoff(stage, project)
    return (await readFile(path, 'utf8')).replace('../studioHandoff', join(gallery, 'playground/studioHandoff.ts'))
  } finally {
    await rm(stage, { recursive: true, force: true })
  }
}

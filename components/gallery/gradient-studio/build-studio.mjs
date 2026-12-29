// Rebuild the original studio in a disposable checkout with the site's approved presets.
import { stageHandoff } from '../../../scripts/studio-handoff.mjs'
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brandStagedSource, finishBranding } from '../../../scripts/studio-branding/branding.mjs';

const revision = '1536f986303d40d3b2121b3f2ed7c36bb8d2274e';
if (!process.argv[2]) throw Error('Supply the GradientBuilder checkout with its locked dependencies installed.');
const source = resolve(process.argv[2]);
const here = dirname(fileURLToPath(import.meta.url));
const target = resolve(here, '../../../public/assets/gallery/gradient-studio');
const work = await mkdtemp(join(tmpdir(), 'jh-gradient-studio-'));
try {
  const stage = join(work, 'source');
  await mkdir(stage);
  execFileSync('git', ['archive', '--output', join(work, 'source.tar'), revision], { cwd: source });
  execFileSync('tar', ['-xf', join(work, 'source.tar'), '-C', stage]);
  await mkdir(join(stage, 'node_modules'));
  for (const name of await readdir(join(source, 'node_modules'))) {
    if (['.vite', '.vite-temp', '.cache'].includes(name)) continue;
    await symlink(join(source, 'node_modules', name), join(stage, 'node_modules', name));
  }
  await cp(join(here, 'presets.ts'), join(stage, 'src/core/presets.ts'));
  await cp(join(here, 'presets'), join(stage, 'src/core/presets'), { recursive: true });
  await stageHandoff(stage, 'gradient-studio');
  await brandStagedSource('gradient-studio', stage);
  execFileSync('npm', ['run', 'build:gallery'], { cwd: stage, stdio: 'inherit' });
  // Only replace generated files after both engine and editor have built.
  await rm(join(target, 'assets'), { recursive: true, force: true });
  await cp(join(stage, 'gallery-dist'), target, { recursive: true });
  await finishBranding('gradient-studio', target);
  await cp(join(stage, 'engine-dist/gradient-engine.js'), join(target, 'gradient-engine.js'));
  await cp(join(stage, 'engine-dist/types/engine/renderer.d.ts'), join(target, 'runtime/types/engine/renderer.d.ts'));
  const hash = createHash('sha256').update(await readFile(join(target, 'gradient-engine.js'))).digest('hex').slice(0, 12);
  const runtime = join(here, 'runtime.ts');
  await writeFile(runtime, (await readFile(runtime, 'utf8')).replace(/gradient-engine\.js\?v=[a-f0-9]+/, `gradient-engine.js?v=${hash}`));
  console.log('Updated studio, renderer, and runtime revision:', hash);
} finally {
  await rm(work, { recursive: true, force: true });
}

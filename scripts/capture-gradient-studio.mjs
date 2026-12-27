// Cycle Chromatic code's flat surfaces, then showcase a different studio preset on each object.
import { chromium } from 'playwright-core';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import assert from 'node:assert/strict';
import { installThumbnailMorphs } from './gradient-thumbnail-morph.mjs';

const base = process.argv.slice(2).find(arg => !arg.startsWith('--')) || 'http://127.0.0.1:8788';
const doc = JSON.parse(await readFile('components/gallery/gradient-studio/presets/chromatic-code.gradient.json', 'utf8'));
const objectPresets = { cube: 'pixels', sphere: 'ribbed-glass', torus: 'silk' };
const runtimeUrl = (await readFile('components/gallery/gradient-studio/runtime.ts', 'utf8')).match(/'([^']+gradient-engine\.js\?v=[a-f0-9]+)'/)[1];
const directory = '/private/tmp/jh-gradient-studio-capture';
await mkdir(directory, { recursive: true });
const assets = 'public/assets/gallery';
const fps = 30, duration = 8;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const errors = [];
context.on('page', page => page.on('pageerror', e => errors.push(e.message)));
try {
  // Keep this card mounted across replacement to verify ordinary refresh/cache behavior.
  const gallery = await context.newPage();
  // Let hydration and the initial gallery layout finish replacing the static cards.
  await gallery.goto(base + '/gallery', { waitUntil: 'networkidle' });
  const card = gallery.getByRole('list', { name: 'All gallery works', exact: true }).locator('a[href="/gallery/gradient-studio"]');
  await card.scrollIntoViewIfNeeded();
  await card.locator('img').evaluate(image => image.decode());
  const oldPoster = await card.locator('img').getAttribute('src');
  await card.screenshot({ path: `${directory}/old-card.png` });
  if (!process.argv.includes('--verify-only')) {
  const page = await context.newPage();
  await page.route('**/__gradient-capture', route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><style>body{margin:0;background:black}canvas{display:block}</style>' }));
  await page.goto(base + '/__gradient-capture');
  await page.evaluate(async ({ doc, objectPresets, runtimeUrl }) => {
    const { createRenderer, fromPreset, validateDocument } = await import(runtimeUrl);
    const artwork = validateDocument(doc);
    const engines = {};
    for (const name of ['soft', 'tiles', 'organic-lines', ...Object.keys(objectPresets)]) {
      const preset = objectPresets[name];
      const view = preset ? name : '2d';
      const source = preset ? fromPreset(preset) : structuredClone(artwork);
      if (name === 'organic-lines') {
        // Use the preset's wider line spacing while keeping Chromatic code's colors and motion.
        source.layers[0].surface = fromPreset(name).layers[0].surface;
      } else if (!preset) source.layers[0].surface.kind = name;
      const canvas = document.createElement('canvas');
      const renderer = createRenderer(canvas, source);
      const height = view === '2d' ? 960 : 720;
      renderer.resize(960, height);
      renderer.setSurfacePrint(true);
      renderer.setView(view);
      renderer.render(0);
      await renderer.whenSurfaceReady();
      engines[name] = { renderer, canvas, cropY: view === '2d' ? 120 : 0 };
    }
    const output = document.createElement('canvas');
    output.width = 960; output.height = 720;
    document.body.append(output);
    window.capture = { engines, output, ctx: output.getContext('2d') };
  }, { doc, objectPresets, runtimeUrl });
  await page.evaluate(installThumbnailMorphs);
  // Both ends must match the real studio frames, avoiding a pop into or out of the morph.
  for (const [from, to] of [['soft','cube'], ['cube','sphere'], ['sphere','torus'], ['torus','soft']]) for (const progress of [0, 1]) {
    const pair = await page.evaluate(({ progress, from, to }) => {
      const { engines, output, ctx, morph } = window.capture;
      const actual = morph(4.5, progress, from, to).toDataURL('image/png').split(',')[1];
      const source = engines[progress ? to : from];
      ctx.drawImage(source.canvas, 0, source.cropY, 960, 720, 0, 0, 960, 720);
      return [actual, output.toDataURL('image/png').split(',')[1]];
    }, { progress, from, to });
    const [actual, expected] = await Promise.all(pair.map(png => sharp(Buffer.from(png, 'base64')).removeAlpha().raw().toBuffer()));
    const error = actual.reduce((sum, value, i) => sum + Math.abs(value - expected[i]), 0) / actual.length;
    assert(error < 1.5, `${from} → ${to} endpoint ${progress} must match the studio frame (mean error ${error})`);
    console.log(`PASS: ${from} → ${to} endpoint ${progress} matches the studio (mean error ${error.toFixed(3)}).`);
  }
  const timeline = [];
  for (let frame = 0; frame < fps * duration; frame++) {
    const seconds = frame / fps;
    let from = 'soft', to = 'soft', mix = 0;
    for (const [start, end, next] of [
      [1, 1.18, 'tiles'], [2.05, 2.23, 'organic-lines'], [3.1, 3.28, 'soft'],
      [3.4, 4.25, 'cube'], [4.5, 5.35, 'sphere'], [5.6, 6.45, 'torus'], [6.85, 7.85, 'soft'],
    ]) {
      if (seconds < start) break;
      to = next;
      if (seconds < end) { mix = (seconds - start) / (end - start); break; }
      from = to;
    }
    // One full authored 12-second cycle in the eight-second card preview.
    // Keep both live presets moving on the same clock throughout each morph.
    const time = doc.duration * frame / (fps * duration);
    const png = Buffer.from(await page.evaluate(({ from, to, mix, time }) => {
      const { engines, output, ctx } = window.capture;
      ctx.globalAlpha = 1;
      if (from !== to && ['cube','sphere','torus'].some(shape => shape === from || shape === to)) {
        ctx.drawImage(window.capture.morph(time, mix, from, to), 0, 0);
        return output.toDataURL('image/png').split(',')[1];
      }
      engines[from].renderer.render(time);
      ctx.drawImage(engines[from].canvas, 0, engines[from].cropY, 960, 720, 0, 0, 960, 720);
      if (from !== to) {
        engines[to].renderer.render(time);
        ctx.globalAlpha = mix * mix * (3 - 2 * mix);
        ctx.drawImage(engines[to].canvas, 0, engines[to].cropY, 960, 720, 0, 0, 960, 720);
      }
      return output.toDataURL('image/png').split(',')[1];
    }, { from, to, mix, time }), 'base64');
    await writeFile(`${directory}/${String(frame).padStart(3, '0')}.png`, png);
    if (frame === 0) await sharp(png).webp({ quality: 90 }).toFile(`${assets}/gradient-studio.webp`);
    if (frame % 15 === 0) { timeline.push({ frame, time, from, to }); console.log('Captured', frame, '/', fps * duration, from); }
  }
  const seamFrames = await Promise.all([fps*duration-1,0,1].map(frame =>
    sharp(`${directory}/${String(frame).padStart(3, '0')}.png`).removeAlpha().raw().toBuffer()));
  const difference = (a, b) => a.reduce((sum, value, i) => sum + Math.abs(value-b[i]), 0)/a.length;
  const seam = difference(seamFrames[0], seamFrames[1]);
  const step = difference(seamFrames[1], seamFrames[2]);
  assert(seam < step*1.4+.2, `Loop seam (${seam}) must be comparable to one motion step (${step})`);
  console.log(`PASS: Loop seam ${seam.toFixed(3)} matches the normal motion step ${step.toFixed(3)}.`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', `${directory}/%03d.png`,
    '-frames:v', String(fps * duration), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '19', '-movflags', '+faststart', '-an', `${assets}/previews/gradient-studio.mp4`]);
  await writeFile(`${directory}/timeline.json`, JSON.stringify({ duration, sourceDuration: doc.duration, objectPresets, timeline }, null, 2));
  const hashes = await Promise.all(['gradient-studio.webp', 'previews/gradient-studio.mp4'].map(async file =>
    createHash('sha256').update(await readFile(`${assets}/${file}`)).digest('hex').slice(0, 12)));
  const registry = 'content/projectPreviews.ts';
  const poster = `/assets/gallery/gradient-studio.webp?v=${hashes[0]}`;
  const video = `/assets/gallery/previews/gradient-studio.mp4?v=${hashes[1]}`;
  await writeFile(registry, (await readFile(registry, 'utf8')).replace(/'\/gallery\/gradient-studio': \{[^}]+\}/,
    `'/gallery/gradient-studio': { poster: '${poster}', video: '${video}' }`));
  assert.deepEqual(errors, []);
  await page.close();
  execFileSync('npm', ['run', 'build'], { stdio: 'inherit' });
  }
  const registryText = await readFile('content/projectPreviews.ts', 'utf8');
  const [, poster, video] = registryText.match(/'\/gallery\/gradient-studio': \{ poster: '([^']+)', video: '([^']+)' \}/);
  await gallery.reload({ waitUntil: 'networkidle' });
  await card.scrollIntoViewIfNeeded();
  await card.locator('img').evaluate(image => image.decode());
  assert.equal(await card.locator('img').getAttribute('src'), poster);
  console.log(poster === oldPoster ? 'Poster unchanged; checking the current video revision.' : 'Ordinary refresh picked up the new poster revision.');
  await gallery.emulateMedia({ reducedMotion: 'no-preference' });
  await card.hover();
  await gallery.waitForFunction(() => {
    const video = document.querySelector('[aria-label="All gallery works"] a[href="/gallery/gradient-studio"] video');
    return video && !video.paused && video.currentTime > .2;
  });
  assert.equal(await card.locator('video').getAttribute('src'), video);
  await card.screenshot({ path: `${directory}/new-card.png` });
  assert.deepEqual(errors, []);
  console.log('PASS: Surface sequence and continuous soft field → cube → sphere → torus → soft field morphs; revisioned poster/video load on ordinary refresh.');
} finally {
  await browser.close();
}

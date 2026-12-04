// Capture the real gallery renderer with a fixed frame clock; no production hooks.
import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const base = process.argv[2] || 'http://127.0.0.1:8788';
const fps = 30, duration = 7, assets = 'public/assets/gallery';
const source = await fs.readFile('components/gallery/neon-sign/defaultScene.ts', 'utf8');
const scene = JSON.parse(source.split('const defaultScene: NeonDocument = ')[1].split(';\n\nexport default')[0]);
const adapter = await fs.readFile('components/gallery/neon-sign/NeonPlayground.tsx', 'utf8');
const runtimeUrl = adapter.match(/'([^']+neon-engine\.js\?v=[a-f0-9]+)'/)[1];
// Split only the capture copy into independently powered letters. Keep each
// letter's inner and outer contours together, preserving the authored geometry.
const lettering = scene.nodes.find(n => n.kind === 'text');
assert.equal(lettering.text.value, 'OPEN');
const groups = [];
for (const path of [...lettering.paths].sort((a,b) => Math.min(...a.anchors.map(p=>p.x)) - Math.min(...b.anchors.map(p=>p.x)))) {
  const min = Math.min(...path.anchors.map(p=>p.x)), max = Math.max(...path.anchors.map(p=>p.x));
  const group = groups.at(-1);
  if (group && min <= group.max) { group.paths.push(path); group.max = Math.max(group.max, max); }
  else groups.push({paths: [path], max});
}
assert.equal(groups.length, 4, 'The default OPEN geometry must have four separate letters');
scene.nodes = scene.nodes.flatMap(n => n === lettering ? groups.map((g,i) => ({
  ...n, kind: 'path', text: undefined, id: `capture-letter-${i}`, name: 'OPEN'[i], paths: g.paths,
})) : [n]);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
await fs.mkdir(assets + '/previews', { recursive: true });
try {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({viewport: {width: 960, height: 720}, deviceScaleFactor: 1.6, colorScheme: theme});
    const page = await context.newPage(), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/__neon-capture', route => route.fulfill({contentType: 'text/html', body:
      '<!doctype html><style>html,body{margin:0;overflow:hidden}canvas{display:block;width:100vw;height:100vh}</style><canvas></canvas>'}));
    await page.goto(base + '/__neon-capture');
    await page.evaluate(async ({scene, theme, runtimeUrl}) => {
      const runtime = await import(runtimeUrl);
      const document = structuredClone(scene);
      document.scene.background = theme === 'light' ? '#6b626b' : '#19151f';
      const settings = {document, tool: 'orbit', selected: '', color: '#ff365c', diameter: 6};
      const canvas = window.document.querySelector('canvas');
      const engine = await runtime.createGalleryEngine(canvas, settings, () => {}, message => {throw Error(message);});
      window.capture = {engine, settings, canvas, lit: 4};
      engine.powerOn(false); engine.render(0, false);
    }, {scene, theme, runtimeUrl});
    const name = 'neon-sign' + (theme === 'dark' ? '-dark' : '');
    const directory = '/private/tmp/jh-neon-capture-' + theme;
    await fs.mkdir(directory, {recursive: true});
    const frame = async () => Buffer.from(await page.evaluate(() => window.capture.canvas.toDataURL('image/png').split(',')[1]), 'base64');
    await sharp(await frame()).resize(960,720).webp({quality:90}).toFile(`${assets}/${name}.webp`);
    await page.evaluate(() => {
      // Use the studio's randomized ignition with the same seed in both themes.
      const random = Math.random; let seed = 412;
      Math.random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
      try { window.capture.engine.powerOn(true); } finally { Math.random = random; }
    });
    let previousTravel = 0;
    const cameras = [];
    for (let i = 0; i < fps * duration; i++) {
      const seconds = i / fps;
      // 0–1s: ignition. Hold, then OPEN off at 1.5s. Relight each letter.
      const lit = seconds < 1.5 ? 4 : seconds < 2.1 ? 0 : seconds < 2.5 ? 1 : seconds < 2.9 ? 2 : seconds < 3.3 ? 3 : 4;
      if (i === 111) await page.mouse.move(480,360);
      if (i >= 111) {
        const progress = (i - 111) / (fps * duration - 1 - 111);
        const travel = Math.sin(Math.PI * progress) ** 2;
        // OrbitControls ignores wheel input during an active pan. Release
        // each small pan gesture before applying this frame's zoom increment.
        await page.mouse.down({button:'right'});
        await page.mouse.move(480 + travel * 28, 360 + travel * 10);
        await page.mouse.up({button:'right'});
        await page.mouse.wheel(0, -180 * (travel - previousTravel));
        previousTravel = travel;
      }
      await page.evaluate(({lit,delta}) => {
        const c = window.capture;
        if (lit !== c.lit) {
          c.settings = {...c.settings, document: {...c.settings.document, nodes: c.settings.document.nodes.map(n => {
            const index = n.id.startsWith('capture-letter-') ? Number(n.id.split('-').at(-1)) : -1;
            return {...n, style: {...n.style, brightness: index < 0 || index < lit ? 2 : 0}};
          })}};
          c.engine.update(c.settings); c.lit = lit;
        }
        c.engine.render(delta, true);
      }, {lit,delta:i === 0 ? 0 : 1/fps});
      await sharp(await frame()).resize(960,720).png().toFile(`${directory}/${String(i).padStart(3,'0')}.png`);
      if ([0,45,63,75,87,99,111,160,209].includes(i)) cameras.push({frame:i,lit,camera:await page.evaluate(()=>window.capture.engine.getCamera())});
    }
    assert.deepEqual(errors, []);
    await fs.writeFile(`${directory}/sequence.json`, JSON.stringify(cameras,null,2));
    const start = cameras.find(c=>c.frame===111).camera, moved = cameras.find(c=>c.frame===160).camera;
    assert.notDeepEqual(start.target, moved.target, 'The final shot pans');
    const distance = c => Math.hypot(...c.position.map((v,i)=>v-c.target[i]));
    assert(distance(moved) < distance(start) * .97, 'The final shot zooms');
    execFileSync('ffmpeg', ['-y','-loglevel','error','-framerate',String(fps),'-i',`${directory}/%03d.png`,
      '-frames:v',String(fps*duration),'-c:v','libx264','-pix_fmt','yuv420p','-crf','20','-movflags','+faststart','-an',`${assets}/previews/${name}.mp4`]);
    console.log('CAPTURED', theme, '— ignition, OPEN off, O/P/E/N relight, zoom and pan');
    await context.close();
  }
  const paths = [
    'neon-sign.webp',
    'neon-sign-dark.webp',
    'previews/neon-sign.mp4',
    'previews/neon-sign-dark.mp4',
  ];
  const urls = await Promise.all(
    paths.map(
      async (p) =>
        `/assets/gallery/${p}?v=${createHash('sha256')
          .update(await fs.readFile(`${assets}/${p}`))
          .digest('hex')
          .slice(0, 12)}`,
    ),
  );
  const file = 'content/projectPreviews.ts';
  let content = await fs.readFile(file, 'utf8');
  const entry = `  '/gallery/neon-sign': {\n    poster: '${urls[0]}', darkPoster: '${urls[1]}',\n    video: '${urls[2]}', darkVideo: '${urls[3]}',\n  },\n`;
  content = content
    .replace(/  '\/gallery\/neon-sign': \{[\s\S]*?\n  \},\n/, '')
    .replace(
      'export const PROJECT_PREVIEWS: Record<string, ProjectPreview> = {\n',
      'export const PROJECT_PREVIEWS: Record<string, ProjectPreview> = {\n' + entry,
    );
  await fs.writeFile(file, content);
  console.log('Registered revisioned gallery media.');
} finally {
  await browser.close();
}

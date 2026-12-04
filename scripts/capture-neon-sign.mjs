import { chromium } from 'playwright-core';
import fs from 'node:fs/promises';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const assets = 'public/assets/gallery';
await fs.mkdir(assets + '/previews', { recursive: true });
try {
  for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({
        viewport: { width: 1600, height: 1100 },
        colorScheme: theme,
        deviceScaleFactor: 2,
        reducedMotion: 'reduce',
      }),
      page = await context.newPage();
    await page.goto('http://127.0.0.1:8788/gallery/neon-sign');
    await page.locator('[data-render-state="ready"]').waitFor({ timeout: 45000 });
    const canvas = page.locator('[data-render-state] canvas');
    await canvas.evaluate((c) => {
      c.parentElement.style.width = '100%';
      c.parentElement.style.maxWidth = '100%';
      c.parentElement.style.height = 'auto';
      c.parentElement.style.aspectRatio = '4 / 3';
    });
    await page.waitForTimeout(300);
    await canvas.scrollIntoViewIfNeeded();
    const b = await canvas.boundingBox();
    const name = 'neon-sign' + (theme === 'dark' ? '-dark' : '');
    const directory = '/private/tmp/jh-neon-capture-' + theme;
    await fs.mkdir(directory, { recursive: true });
    await sharp(await canvas.screenshot())
      .resize(960, 720, { fit: 'cover' })
      .webp({ quality: 90 })
      .toFile(`${assets}/${name}.webp`);
    const design = page.getByRole('application', { name: 'Design canvas', exact: true });
    // Record the real editor gesture and text edits through the UI.
    for (let i = 0; i < 90; i++) {
      if (i === 10) {
        await page.getByRole('group', {name: 'Create', exact: true}).getByRole('button', {name: 'Rectangle', exact: true}).click();
        await design.scrollIntoViewIfNeeded();
      }
      if (i >= 10 && i <= 30) {
        const d = await design.boundingBox();
        if (i === 10) { await page.mouse.move(d.x + d.width * .13, d.y + d.height * .26); await page.mouse.down(); }
        const t = (i - 10) / 20;
        await page.mouse.move(d.x + d.width * (.13 + t * .73), d.y + d.height * (.26 + t * .48));
        if (i === 30) await page.mouse.up();
      }
      if ([44, 51, 58, 65].includes(i)) {
        const text = 'GLOW'.slice(0, [44,51,58,65].indexOf(i) + 1);
        await page.getByLabel('Your text', {exact: true}).fill(text);
      }
      await sharp(await canvas.screenshot()).resize(960,720,{fit:'cover'}).png().toFile(`${directory}/${String(i).padStart(3,'0')}.png`);
    }
    execFileSync('ffmpeg', [
      '-y',
      '-loglevel',
      'error',
      '-framerate',
      '15',
      '-i',
      `${directory}/%03d.png`,
      '-c:v',
      'libx264',
      '-pix_fmt',
      'yuv420p',
      '-crf',
      '21',
      '-movflags',
      '+faststart',
      '-an',
      `${assets}/previews/${name}.mp4`,
    ]);
    console.log('CAPTURED', theme);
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

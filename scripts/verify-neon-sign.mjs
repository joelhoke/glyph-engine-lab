import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
const base = process.argv[2] || 'http://127.0.0.1:8788';
const qa = '/private/tmp/jh-neon-qa';
await mkdir(qa, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
  colorScheme: 'dark',
});
const page = await context.newPage();
const errors = [];
context.on('page', p => p.on('pageerror', (e) => errors.push(`${p.url()}: ${e.stack || e.message}`)));
page.on('pageerror', (e) => errors.push(`${page.url()}: ${e.stack || e.message}`));
async function openStudio(root, text) {
  const link = root.getByRole('link', { name: 'Open full studio', exact: true });
  await link.waitFor();
  const [studio] = await Promise.all([context.waitForEvent('page'), link.click()]);
  await studio.getByText('Saved on this device', { exact: true }).waitFor();
  assert.equal(await studio.getByLabel('Sign text', { exact: true }).inputValue(), text);
  await studio.locator('input[type=file][accept=".svg,image/svg+xml"]').setInputFiles({
    name: 'gallery-star.svg', mimeType: 'image/svg+xml',
    buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 5 L65 35 L95 40 L72 62 L80 95 L50 78 L20 95 L28 62 L5 40 L35 35 Z"/></svg>'),
  });
  await studio.getByText('Imported 1 vector objects.', { exact: true }).waitFor();
  await studio.screenshot({ path: `${qa}/gallery-studio.png`, fullPage: true });
  await studio.close();
}
try {
  await page.goto(base + '/gallery/neon-sign');
  await page.locator('[data-render-state="ready"]').waitFor({ timeout: 45000 });
  await page.getByRole('link', { name: 'Open full studio', exact: true }).waitFor();
  console.log('PASS: Gallery preview loads shared engine and prepares handoff');
  const optionCount = () => page.locator('[data-node-id]').count();
  const before = await optionCount();
  await page.getByRole('group', {name: 'Create', exact: true}).getByRole('button', {name: 'Draw', exact: true}).click();
  const canvas = page.getByRole('application', { name: 'Design canvas', exact: true }),
    b = await canvas.boundingBox();
  await page.mouse.move(b.x + b.width * 0.3, b.y + b.height * 0.75);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * 0.5, b.y + b.height * 0.85, { steps: 12 });
  await page.mouse.move(b.x + b.width * 0.75, b.y + b.height * 0.75, { steps: 12 });
  await page.mouse.up();
  await page.waitForTimeout(300);
  assert.equal(await optionCount(), before + 1);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  assert.equal(await optionCount(), before);
  console.log('PASS: Quick drawing and shared undo');
  const snapshot = async () => {
    await page.waitForTimeout(350);
    const link = page.getByRole('link', {name: 'Open full studio', exact: true});
    await link.waitFor();
    const id = new URL(await link.getAttribute('href'), base).searchParams.get('handoff');
    return page.evaluate(id => new Promise((resolve,reject) => {
      const request=indexedDB.open('neon-sign',1);
      request.onsuccess=()=>{const db=request.result; const get=db.transaction('handoffs').objectStore('handoffs').get(id); get.onsuccess=()=>{resolve(get.result.document);db.close();};get.onerror=()=>reject(get.error);};
      request.onerror=()=>reject(request.error);
    }),id);
  };
  await page.getByRole('group', {name: 'Create', exact: true}).getByRole('button', {name: 'Select', exact: true}).click();
  await page.getByRole('group', {name: 'Workspace view', exact: true}).getByRole('button', {name: 'Neon preview', exact: true}).click();
  const scene = await snapshot();
  const neon = page.locator('[data-render-state] canvas');
  await neon.scrollIntoViewIfNeeded();
  const rect = await neon.boundingBox();
  const node = scene.nodes[0], firstAnchor = node.paths[0].anchors[0], t = node.transform;
  const angle = t.rotation * Math.PI/180;
  const x = firstAnchor.x*t.scaleX, y=firstAnchor.y*t.scaleY;
  const point = new Vector3(x*Math.cos(angle)-y*Math.sin(angle)+t.x-scene.width/2, scene.height/2-(x*Math.sin(angle)+y*Math.cos(angle)+t.y), node.style.depth);
  const camera3d = new PerspectiveCamera(43,rect.width/rect.height,1,10000);
  camera3d.position.fromArray(scene.camera.position); camera3d.lookAt(new Vector3().fromArray(scene.camera.target)); camera3d.updateMatrixWorld();
  point.project(camera3d);
  const screen = {x:rect.x+(point.x+1)*rect.width/2,y:rect.y+(1-point.y)*rect.height/2};
  await page.mouse.move(screen.x,screen.y); await page.mouse.down(); await page.mouse.move(screen.x+32,screen.y+16,{steps:12}); await page.mouse.up();
  const moved = await snapshot();
  assert.notDeepEqual(moved.nodes[0].transform, scene.nodes[0].transform, 'Dragging a visible tube moves that object');
  assert.deepEqual(moved.camera, scene.camera, 'Object drag does not orbit the camera');
  await page.getByRole('button', {name: 'Undo', exact:true}).click();
  assert.deepEqual((await snapshot()).nodes[0].transform, scene.nodes[0].transform);
  await neon.scrollIntoViewIfNeeded();
  const wall = await neon.boundingBox();
  await page.mouse.move(wall.x+wall.width*.08,wall.y+wall.height*.12); await page.mouse.down();
  await page.mouse.move(wall.x+wall.width*.2,wall.y+wall.height*.2,{steps:12}); await page.mouse.up();
  await page.waitForTimeout(500);
  const orbited = await snapshot();
  assert.notDeepEqual(orbited.camera, scene.camera, 'Dragging the wall orbits the camera in Select mode');
  assert.deepEqual(orbited.nodes, scene.nodes, 'Wall drag does not move geometry');
  await page.getByRole('button', {name:'Reset',exact:true}).click();
  await page.getByRole('group', {name:'Workspace view',exact:true}).getByRole('button',{name:'Split view',exact:true}).click();
  console.log('PASS: Direct 3D tube selection/movement, gesture Undo, and wall-driven camera orbit');

  const choose = name => page.getByRole('group', { name: 'Create', exact: true }).getByRole('button', { name, exact: true }).click();
  const stroke = async (from, to) => {
    const box = await canvas.boundingBox();
    await page.mouse.move(box.x + box.width * from[0], box.y + box.height * from[1]);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * to[0], box.y + box.height * to[1], { steps: 12 });
    await page.mouse.up();
  };
  for (const shape of ['Line', 'Rectangle', 'Ellipse']) {
    await choose(shape);
    await stroke([.2,.35],[.65,.6]);
    assert.equal(await optionCount(), before + 1, shape + ' adds a tube');
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    assert.equal(await optionCount(), before);
    assert.equal(await page.getByRole('group', {name: 'Create', exact: true}).getByRole('button', {name: shape, exact: true}).getAttribute('aria-pressed'), 'true');
  }
  await choose('Pen');
  const penBox = await canvas.boundingBox();
  await page.mouse.click(penBox.x + penBox.width * .2, penBox.y + penBox.height * .35);
  await stroke([.4,.5],[.5,.4]);
  await page.mouse.click(penBox.x + penBox.width * .75, penBox.y + penBox.height * .6);
  await canvas.press('Enter');
  assert.equal(await optionCount(), before + 1);
  const pen = page.locator('[data-node-id]').last();
  const penPath = pen.locator('path').last();
  const originalPath = await penPath.getAttribute('d');
  assert(originalPath.includes('C'), 'Pen drag creates Bézier handles');
  await choose('Edit points');
  const anchor = page.locator('[data-anchor-index="1"]').first();
  const anchorBox = await anchor.boundingBox();
  await page.mouse.move(anchorBox.x + anchorBox.width/2, anchorBox.y + anchorBox.height/2);
  await page.mouse.down(); await page.mouse.move(anchorBox.x + 24, anchorBox.y + 18, {steps: 8}); await page.mouse.up();
  assert.notEqual(await penPath.getAttribute('d'), originalPath);
  await canvas.press('ControlOrMeta+z');
  assert.equal(await penPath.getAttribute('d'), originalPath);
  await choose('Select');
  const handle = page.locator('[data-resize-corner="bottom-right"]');
  const handleBox = await handle.boundingBox();
  await page.mouse.move(handleBox.x + handleBox.width/2, handleBox.y + handleBox.height/2);
  await page.mouse.down(); await page.mouse.move(handleBox.x + handleBox.width/2 + 24, handleBox.y + handleBox.height/2 + 20, {steps: 8}); await page.mouse.up();
  assert.notEqual(await penPath.getAttribute('d'), originalPath);
  await canvas.press('ControlOrMeta+z');
  assert.equal(await penPath.getAttribute('d'), originalPath);
  const beforePan = await canvas.getAttribute('viewBox');
  await choose('Pan'); await stroke([.35,.55],[.55,.6]);
  assert.notEqual(await canvas.getAttribute('viewBox'), beforePan);
  assert.equal(await penPath.getAttribute('d'), originalPath, 'Pan changes only the view');
  await page.getByRole('button', {name: 'Reset', exact: true}).click();
  await choose('Pen');
  await canvas.click({position: {x: 100, y: 100}}); await canvas.press('Escape');
  assert.equal(await optionCount(), before, 'Escape cancels an unfinished path');
  await choose('Draw');
  console.log('PASS: Line, rectangle, ellipse, curved pen, point editing, selection resize, pan, cancellation, and gesture Undo');

  await page.getByRole('button', { name: 'Add text', exact: true }).click();
  await page.getByLabel('Your text', { exact: true }).fill('SECOND');
  assert(await page.getByRole('group', { name: 'Selected tube', exact: true }).getByRole('button', { name: 'OPEN', exact: true }).count());
  await page.getByLabel('Your text', { exact: true }).press('ControlOrMeta+z');
  assert.equal(await page.getByLabel('Your text', { exact: true }).inputValue(), 'NEON');
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  assert(await page.getByRole('button', { name: 'Undo', exact: true }).isDisabled());
  await page.getByLabel('Your text', { exact: true }).fill('NIGHT');
  await page.getByLabel('Your text', { exact: true }).blur();
  await openStudio(page, 'NIGHT');
  console.log('PASS: Independent text edits, keyboard undo, reset, studio handoff, and SVG import');
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  await page.locator('[data-render-state="ready"]').waitFor();
  await page.locator('summary').filter({ hasText: 'Fine-tune the glow' }).click();
  const bg = page
    .getByRole('group', { name: 'Background', exact: true })
    .locator('input[type=color]');
  const dark = await bg.inputValue();
  await page.emulateMedia({ colorScheme: 'light' });
  await page.waitForTimeout(300);
  assert.notEqual(await bg.inputValue(), dark);
  await bg.fill('#456789');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForTimeout(300);
  assert.equal(await bg.inputValue(), '#456789');
  console.log('PASS: Theme follows system until the visitor chooses a background');
  await page.getByRole('group', { name: 'Starting point', exact: true }).getByRole('button', { name: 'Blank canvas', exact: true }).click();
  await page.getByLabel('Your text', { exact: true }).fill('FRESH');
  assert.equal(await optionCount(), 1);
  await page.getByLabel('Your text', { exact: true }).press('ControlOrMeta+z');
  assert.equal(await optionCount(), 0);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/gallery/neon-sign');
  await page.locator('[data-render-state="ready"]').waitFor({ timeout: 45000 });
  await page.getByRole('link', { name: 'Open full studio', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Play animation', exact: true }).waitFor();
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({ path: `${qa}/gallery-mobile.png`, fullPage: true });
  console.log('PASS: Mobile gallery controls and reduced motion');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + '/gallery');
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${qa}/gallery-index.png` });
  if (await page.getByRole('button', { name: 'Grid view', exact: true }).count()) await page.getByRole('button', { name: 'Grid view', exact: true }).click();
  const tile = page
    .getByRole('list', { name: 'All gallery works', exact: true })
    .locator('a[href="/gallery/neon-sign"]');
  await tile.click();
  const dialog = page.getByRole('dialog', { name: 'Neon Sign', exact: true });
  const frame = dialog.locator('iframe').contentFrame();
  await frame.locator('[data-render-state="ready"]').waitFor({ timeout: 45000 });
  await frame.getByRole('link', { name: 'Open full studio', exact: true }).waitFor();
  await frame.getByLabel('Your text', { exact: true }).fill('DIALOG');
  await openStudio(frame, 'DIALOG');
  await dialog.getByRole('button', { name: 'Close preview', exact: true }).click();
  assert(await tile.evaluate((e) => e === document.activeElement));
  console.log('PASS: Gallery dialog edits and returns focus to the card');
  await page.goto(base + '/');
  const carousel = page.getByRole('region', { name: 'Gallery projects', exact: true });
  const card = carousel.locator('li:not([aria-hidden="true"]) a[href="/gallery/neon-sign"]');
  await card.scrollIntoViewIfNeeded();
  await card.click();
  const homeDialog = page.getByRole('dialog', { name: 'Neon Sign', exact: true });
  const homeFrame = homeDialog.locator('iframe').contentFrame();
  await homeFrame.locator('[data-render-state="ready"]').waitFor({ timeout: 45000 });
  await homeFrame.getByRole('group', { name: 'Create', exact: true }).getByRole('button', { name: 'Rectangle', exact: true }).click();
  await homeFrame.getByLabel('Your text', { exact: true }).fill('HOME');
  await homeDialog.getByRole('button', { name: 'Close preview', exact: true }).click();
  assert(await card.evaluate((e) => e === document.activeElement));
  console.log('PASS: Homepage carousel opens the playground and restores focus');
  await page.goto(base + '/gallery');
  if (await page.getByRole('button', { name: 'Grid view', exact: true }).count()) await page.getByRole('button', { name: 'Grid view', exact: true }).click();
  const previewCard = page.getByRole('list', { name: 'All gallery works', exact: true }).locator('a[href="/gallery/neon-sign"]');
  await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'light' });
  await previewCard.hover();
  const video = previewCard.locator('video');
  await video.waitFor();
  await page.waitForFunction(() => {
    const video = document.querySelector('[aria-label="All gallery works"] a[href="/gallery/neon-sign"] video');
    return video && video.currentTime > 0 && !video.paused;
  });
  assert((await video.getAttribute('src')).includes('/neon-sign.mp4'));
  await page.mouse.move(0, 0);
  await previewCard.focus();
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.waitForFunction(() => {
    const video = document.querySelector('[aria-label="All gallery works"] a[href="/gallery/neon-sign"] video');
    return video && video.src.includes('neon-sign-dark.mp4') && video.currentTime > 0 && !video.paused;
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // The gallery can retain the last decoded frame when motion is reduced.
  await page.waitForFunction(tile => !tile.querySelector('video') || tile.querySelector('video').paused, await previewCard.elementHandle());
  console.log('PASS: Light/dark hover and keyboard preview playback, suppressed by reduced motion');
  console.log('ERRORS', JSON.stringify(errors));
  assert.deepEqual(errors, []);
} catch (error) {
  await page.screenshot({ path: `${qa}/gallery-failure.png`, fullPage: true });
  console.error((await page.locator('body').innerText()).slice(-5000));
  throw error;
} finally {
  await browser.close();
}

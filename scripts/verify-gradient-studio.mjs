import { chromium } from 'playwright-core';
import { mkdir, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const approved = JSON.parse(await readFile('components/gallery/gradient-studio/presets/chromatic-code.gradient.json', 'utf8'));
const newPresets = {
  'Organic lines': 'organic-lines', 'Color halftone': 'halftone', 'Paper halftone': 'halftone',
  'Iris smoke': 'smoke', 'Ribbed glass': 'ribbed-glass', 'Rose silk': 'silk', 'Arcade pixels': 'pixels',
};
const base = process.argv[2] || 'http://127.0.0.1:8788';
const qa = '/private/tmp/jh-gradient-studio-qa';
await mkdir(qa, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce', colorScheme: 'dark' });
const errors = [];
context.on('page', p => p.on('pageerror', e => errors.push(`${p.url()}: ${e.message}`)));
const page = await context.newPage();
page.setDefaultTimeout(15000);
const button = (root, name) => root.getByRole('button', { name, exact: true });
const studioLink = root => root.getByRole('link', { name: 'Open full studio', exact: true });
const ready = root => root.locator('[data-render-state="ready"]').waitFor({ timeout: 45000 });
async function documentAt(root) {
  await page.waitForTimeout(400);
  await studioLink(root).waitFor();
  const id = new URL(await studioLink(root).getAttribute('href'), base).searchParams.get('handoff');
  return page.evaluate(id => new Promise((resolve, reject) => {
    const request = indexedDB.open('gradient-studio-v1', 2);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const get = db.transaction('handoffs').objectStore('handoffs').get(id);
      get.onsuccess = () => { resolve(get.result.document); db.close(); };
      get.onerror = () => { reject(get.error); db.close(); };
    };
  }), id);
}
async function stroke(root, chooseStir = true) {
  const tools = root.getByRole('group', { name: 'Canvas tool', exact: true });
  if (chooseStir && await tools.count()) await button(tools, 'Stir').click();
  const canvas = root.getByLabel('Interactive gradient', { exact: true });
  await canvas.scrollIntoViewIfNeeded();
  const art = await canvas.boundingBox(), viewport = await root.locator('[data-render-state]').boundingBox();
  const x = Math.max(art.x, viewport.x), y = Math.max(art.y, viewport.y);
  const b = { x, y, width: Math.min(art.x + art.width, viewport.x + viewport.width) - x,
    height: Math.min(art.y + art.height, viewport.y + viewport.height) - y };
  await page.mouse.move(b.x + b.width * .2, b.y + b.height * .55);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width * .45, b.y + b.height * .3, { steps: 12 });
  await page.mouse.move(b.x + b.width * .8, b.y + b.height * .6, { steps: 12 });
  await page.mouse.up();
}
async function assertAspect(root, expected) {
  await page.waitForTimeout(120);
  const size = await root.getByLabel('Interactive gradient', { exact: true }).evaluate(canvas => {
    const rect = canvas.getBoundingClientRect();
    return { width: rect.width, height: rect.height, bufferWidth: canvas.width, bufferHeight: canvas.height,
      parentWidth: canvas.parentElement.clientWidth, parentHeight: canvas.parentElement.clientHeight,
      embedded: !!canvas.closest('[data-embedded="true"]'),
      clipping: getComputedStyle(canvas.parentElement).overflow,
      centerX: rect.left + rect.width / 2 - (canvas.parentElement.getBoundingClientRect().left + canvas.parentElement.clientWidth / 2),
      centerY: rect.top + rect.height / 2 - (canvas.parentElement.getBoundingClientRect().top + canvas.parentElement.clientHeight / 2) };
  });
  assert(Math.abs(size.width / size.height - expected) < .01, '2D artwork retains its authored proportions');
  assert(Math.abs(size.bufferWidth / size.bufferHeight - size.width / size.height) < .01, 'Canvas pixels are not stretched');
  if (size.embedded) {
    assert(size.width >= size.parentWidth - 1 && size.height >= size.parentHeight - 1, 'Modal artwork fills both viewport dimensions');
    assert.equal(size.clipping, 'hidden', 'Cropped artwork stays inside the preview');
    assert(Math.abs(size.centerX) < 1 && Math.abs(size.centerY) < 1, 'Crop remains centered');
  } else {
    assert(size.width <= size.parentWidth + 1 && size.height <= size.parentHeight + 1, 'Direct page retains the whole composition');
  }
}
async function verifyObjects(root, all = false) {
  const before = await documentAt(root);
  await button(root, '3D').click();
  const picker = root.getByRole('combobox', { name: 'Preview object', exact: true });
  const objects = await picker.locator('option').evaluateAll(options => options.map(o => o.value));
  assert.equal(objects.length, 12, 'All studio primitives are available');
  const canvas = root.getByLabel('Interactive gradient', { exact: true });
  const frames = new Set();
  for (const shape of all ? objects : ['sphere', 'torus']) {
    await picker.selectOption(shape);
    await page.waitForTimeout(160);
    frames.add(await canvas.evaluate(c => c.toDataURL()));
  }
  assert.equal(frames.size, all ? 12 : 2, 'Each object produces a different rendered shape');
  await picker.selectOption('cube');
  await button(root, 'Reset object view').click();
  await page.waitForTimeout(160);
  const original = await canvas.evaluate(c => c.toDataURL());
  await stroke(root);
  await page.waitForTimeout(160);
  assert.notEqual(await canvas.evaluate(c => c.toDataURL()), original, 'Dragging orbits the object');
  assert.deepEqual((await documentAt(root)).layers, before.layers, 'Orbiting never records a 2D gesture');
  await button(root, 'Reset object view').click();
  await page.waitForTimeout(160);
  assert.equal(await canvas.evaluate(c => c.toDataURL()), original, 'Reset object view restores the camera');
  await button(root, '2D').click();
  await assertAspect(root, before.aspect);
  assert.deepEqual((await documentAt(root)).layers, before.layers, 'Switching views preserves artwork');
}
async function openStudio(root, expected) {
  const [studio] = await Promise.all([context.waitForEvent('page'), studioLink(root).click()]);
  await studio.getByText('Saved on this device', { exact: true }).waitFor();
  assert(!new URL(studio.url()).searchParams.has('handoff'), 'Handoff is consumed before further editing');
  assert.equal(await studio.getByLabel('Project name', { exact: true }).inputValue(), expected.name);
  const studioPresets = await studio.locator('.preset-card span').allTextContents();
  for (const name of Object.keys(newPresets)) assert(studioPresets.includes(name), `Missing studio preset: ${name}`);
  const saved = await studio.evaluate(() => new Promise(resolve => {
    const r = indexedDB.open('gradient-studio-v1', 2);
    r.onsuccess = () => {
      const db = r.result;
      const last = db.transaction('meta').objectStore('meta').get('last');
      last.onsuccess = () => {
        const get = db.transaction('projects').objectStore('projects').get(last.result);
        get.onsuccess = () => { resolve(get.result); db.close(); };
      };
    };
  }));
  assert.notEqual(saved.id, expected.id, 'Studio creates an independent project');
  const artwork = layers => JSON.parse(JSON.stringify(layers, (key, value) => key === 'id' ? undefined : value));
  assert.deepEqual(artwork(saved.layers), artwork(expected.layers), 'Palette, motion and recorded gesture survive handoff');
  await button(studio, '3D').click();
  await studio.getByLabel('Preview object', { exact: true }).selectOption('torus');
  assert.equal(await studio.getByLabel('Preview object', { exact: true }).inputValue(), 'torus');
  await studio.getByLabel('Interactive gradient canvas', { exact: true }).waitFor();
  await studio.screenshot({ path: `${qa}/full-studio.png` });
  await studio.close();
  console.log('PASS: Edited artwork opens in the full studio with 3D controls');
}
try {
  await page.goto(base + '/gallery/gradient-studio');
  await ready(page);
  assert(await button(page, 'Play animation').isVisible(), 'Reduced motion starts paused');
  const original = await documentAt(page);
  assert.equal(await button(page.getByRole('group', { name: 'Canvas tool', exact: true }), 'Inspect').getAttribute('aria-pressed'), 'true');
  await button(page, 'Play animation').click();
  await page.getByLabel('Interactive gradient', { exact: true }).click();
  await page.getByRole('region', { name: 'Sampled color', exact: true }).waitFor();
  assert(await button(page, 'Play animation').isVisible(), 'Inspect pauses an animated frame');
  assert.match(await page.getByLabel('Sampled HEX', { exact: true }).innerText(), /^#[A-F0-9]{6}$/);
  assert.deepEqual((await documentAt(page)).layers, original.layers, 'Inspect preserves the artwork');
  await stroke(page, false);
  assert.deepEqual((await documentAt(page)).layers, original.layers, 'Dragging with Inspect never records a gesture');
  await page.getByLabel('Interactive gradient', { exact: true }).press('ArrowRight');
  await page.getByRole('region', { name: 'Sampled color', exact: true }).waitFor();
  console.log('PASS: Inspect is the default; click/keyboard sampling pauses animation without editing the artwork');
  await stroke(page);
  const drawn = await documentAt(page);
  assert(drawn.layers[0].gesture.length > 10, 'A real drag records a reusable gesture');
  await button(page, 'Undo').click();
  assert.deepEqual((await documentAt(page)).layers, original.layers);
  await stroke(page);
  const color = page.locator('input[type=color]').first();
  await color.fill('#22aacc');
  await page.getByRole('slider', { name: 'Spin', exact: true }).fill('0.6');
  const edited = await documentAt(page);
  assert.equal(edited.layers[0].points[0].color, '#22aacc');
  assert.equal(edited.layers[0].motion.spin, .6);
  await button(page, 'Undo').press('ControlOrMeta+z');
  assert.equal((await documentAt(page)).layers[0].motion.spin, original.layers[0].motion.spin);
  await page.emulateMedia({ colorScheme: 'light' });
  assert.equal((await documentAt(page)).layers[0].points[0].color, '#22aacc', 'Theme preserves chosen colors');
  await page.screenshot({ path: `${qa}/light.png`, fullPage: true });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.screenshot({ path: `${qa}/dark.png`, fullPage: true });
  await button(page, '3D').click();
  await page.waitForTimeout(200);
  const before3DInspection = await documentAt(page);
  await page.getByLabel('Interactive gradient', { exact: true }).click();
  await page.getByRole('region', { name: 'Sampled color', exact: true }).waitFor();
  assert.deepEqual((await documentAt(page)).layers, before3DInspection.layers, '3D inspection preserves artwork');
  await page.screenshot({ path: `${qa}/inspect-3d.png`, fullPage: true });
  await button(page, '2D').click();
  await openStudio(page, await documentAt(page));
  await button(page, 'Reset').click();
  console.log('Checking reset and presets');
  await ready(page);
  console.log('PASS: Reset creates a ready preview');
  assert.deepEqual((await documentAt(page)).layers.map(l => l.gesture), original.layers.map(l => l.gesture));
  assert(await button(page, 'Undo').isDisabled());
  await stroke(page);
  assert((await documentAt(page)).layers[0].gesture.length > 10);
  const presetNames = ['Afterglow', 'Undertow', 'Orbit', 'Soft signal', 'Chromatic code', ...Object.keys(newPresets)];
  const choices = page.getByRole('group', { name: 'Starting point', exact: true });
  assert.deepEqual(await choices.getByRole('button').allTextContents(), presetNames);
  for (const name of presetNames) {
    await button(choices, name).click();
    await ready(page);
    const preset = await documentAt(page);
    assert.equal(preset.name, name);
    const layer = preset.layers[0];
    if (name in newPresets) {
      assert.equal(layer.surface.kind, newPresets[name]);
      if (layer.surface.kind === 'halftone') assert.equal(layer.surface.halftoneMode, 'bands');
      if (name === 'Paper halftone') assert.equal(preset.background, '#fff0d2');
      if (name === 'Organic lines') assert.equal(layer.points.length, 5);
      await page.locator('[data-render-state]').screenshot({ path: `${qa}/${name}.png` });
    }
    await assertAspect(page, ['Chromatic code', 'Organic lines'].includes(name) ? 1 : 4/3);
    assert(await page.locator('input[type=color]').evaluateAll(inputs => inputs.every(input => input.getBoundingClientRect().width >= 44)), 'Every color remains a usable touch target');
  }
  await page.getByRole('slider', { name: 'Pixel size' }).fill('65');
  const pixels = await documentAt(page);
  assert.equal(pixels.layers[0].surface.pixelSize, 65);
  await openStudio(page, pixels);
  await button(choices, 'Chromatic code').click();
  const chromatic = await documentAt(page);
  assert.deepEqual(chromatic.layers[0].points.map(p => p.color), approved.layers[0].points.map(p => p.color));
  const surface = page.getByRole('group', { name: 'Surface', exact: true });
  const surfaceFrames = new Set();
  for (const [name, kind] of Object.entries({
    'Soft field': 'soft', Halftone: 'halftone', Tiles: 'tiles', Dither: 'dither',
    Smoke: 'smoke', Silk: 'silk', 'Ribbed glass': 'ribbed-glass', Pixels: 'pixels',
    'Organic lines': 'organic-lines', 'Straight lines': 'straight-lines', Hatching: 'hatching',
  })) {
    await button(surface, name).click();
    const changed = await documentAt(page);
    assert.equal(changed.layers[0].surface.kind, kind);
    assert.deepEqual(changed.layers[0].points, chromatic.layers[0].points);
    assert.deepEqual(changed.layers[0].motion, chromatic.layers[0].motion);
    surfaceFrames.add(await page.getByLabel('Interactive gradient', { exact: true }).evaluate(c => c.toDataURL()));
  }
  assert.equal(surfaceFrames.size, 11, 'Surface choices visibly change the same color field');
  await button(page, 'Undo').click();
  assert.equal((await documentAt(page)).layers[0].surface.kind, 'straight-lines');
  await button(surface, 'Dither').click();
  await page.getByRole('slider', { name: 'Pixel size' }).fill('14');
  await page.getByRole('slider', { name: 'Ink amount' }).fill('0.73');
  await button(surface, 'Hatching').click();
  await page.getByRole('slider', { name: 'Line angle (°)' }).fill('45');
  const pattern = await documentAt(page);
  assert.equal(pattern.layers[0].surface.spacing, 14);
  assert.equal(pattern.layers[0].surface.ink, 0.73);
  assert.equal(pattern.layers[0].surface.lineAngle, 45);
  await openStudio(page, pattern);
  await verifyObjects(page, true);
  console.log('PASS: Presets, actual gesture recording, palette/motion edits, Undo, Reset, themes, reduced motion, and full-studio handoff/3D');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + '/gallery/gradient-studio');
  await ready(page);
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No mobile overflow');
  await stroke(page);
  assert((await documentAt(page)).layers[0].gesture.length > 10);
  await button(page.getByRole('group', { name: 'Starting point', exact: true }), 'Chromatic code').click();
  await assertAspect(page, 1);
  await verifyObjects(page);
  assert(await page.locator('input[type=color]').evaluateAll(inputs => inputs.every(input => input.getBoundingClientRect().width >= 44)), 'Chromatic colors wrap on mobile');
  await page.screenshot({ path: `${qa}/mobile.png`, fullPage: true });
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const entry of ['/gallery', '/']) {
    await page.goto(base + entry);
    if (entry === '/gallery' && await button(page, 'Grid view').count()) await button(page, 'Grid view').click();
    const card = entry === '/gallery'
      ? page.getByRole('list', { name: 'All gallery works', exact: true }).locator('a[href="/gallery/gradient-studio"]')
      : page.getByRole('region', { name: 'Gallery projects', exact: true }).locator('li:not([aria-hidden="true"]) a[href="/gallery/gradient-studio"]');
    await card.scrollIntoViewIfNeeded();
    await card.click();
    const dialog = page.getByRole('dialog', { name: 'Gradient Studio', exact: true });
    const frame = dialog.locator('iframe').contentFrame();
    await ready(frame);
    const modalChoices = frame.getByRole('group', { name: 'Starting point', exact: true });
    assert.deepEqual(await modalChoices.getByRole('button').allTextContents(), [
      'Afterglow', 'Undertow', 'Chromatic code', 'Organic lines', 'Paper halftone',
      'Iris smoke', 'Ribbed glass', 'Rose silk', 'Arcade pixels',
    ]);
    assert.equal(await button(frame.getByRole('group', { name: 'Canvas tool', exact: true }), 'Inspect').getAttribute('aria-pressed'), 'true');
    await frame.getByLabel('Interactive gradient', { exact: true }).click();
    await frame.getByRole('region', { name: 'Sampled color', exact: true }).waitFor();
    await stroke(frame);
    const doc = await documentAt(frame);
    assert(doc.layers[0].gesture.length > 10);
    await openStudio(frame, doc);
    await button(modalChoices, 'Chromatic code').click();
    await assertAspect(frame, 1);
    await dialog.screenshot({ path: `${qa}/${entry === '/' ? 'home' : 'gallery'}-chromatic.png` });
    await verifyObjects(frame);
    await button(frame, '3D').click();
    await frame.getByRole('combobox', { name: 'Preview object', exact: true }).selectOption('cube');
    await page.waitForTimeout(300);
    await dialog.screenshot({ path: `${qa}/${entry === '/' ? 'home' : 'gallery'}-3d.png` });
    if (entry === '/gallery') {
      await page.setViewportSize({ width: 760, height: 1000 });
      await page.waitForTimeout(180);
      const select = await frame.getByRole('combobox', { name: 'Preview object', exact: true }).boundingBox();
      const reset = await button(frame, 'Reset object view').boundingBox();
      assert(Math.abs(select.y + select.height - reset.y - reset.height) < 1, 'Object dropdown and reset align along their lower edge');
      await button(frame, '2D').click();
      await button(modalChoices, 'Undertow').click();
      await assertAspect(frame, 4/3);
      await button(frame.getByRole('group', { name: 'Canvas tool', exact: true }), 'Inspect').click();
      await frame.getByLabel('Interactive gradient', { exact: true }).click();
      await frame.getByRole('region', { name: 'Sampled color', exact: true }).waitFor();
      await frame.locator('[data-render-state]').scrollIntoViewIfNeeded();
      await dialog.screenshot({ path: `${qa}/filled-narrow-modal.png` });
      await page.setViewportSize({ width: 1440, height: 1000 });
    }
    await button(dialog, 'Close preview').click();
    assert(await card.evaluate(e => e === document.activeElement), 'Closing restores card focus');
  }
  console.log('PASS: Mobile interaction, gallery and homepage dialogs, studio handoff from both, focus return');
  await page.goto(base + '/gallery');
  if (await button(page, 'Grid view').count()) await button(page, 'Grid view').click();
  const card = page.getByRole('list', { name: 'All gallery works', exact: true }).locator('a[href="/gallery/gradient-studio"]');
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'no-preference' });
    await card.hover();
    await page.waitForFunction(() => {
      const v = document.querySelector('[aria-label="All gallery works"] a[href="/gallery/gradient-studio"] video');
      return v && !v.paused && v.currentTime > .12 && Number(getComputedStyle(v).opacity) > .9;
    });
    await page.mouse.move(0, 0);
    await card.focus();
    assert(await card.locator('img').evaluate(i => i.complete && i.naturalWidth > 0));
  }
  await page.screenshot({ path: `${qa}/gallery.png` });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForFunction(() => {
    const video = document.querySelector('[aria-label="All gallery works"] a[href="/gallery/gradient-studio"] video');
    return !video || video.paused;
  });
  assert.deepEqual(errors, []);
  console.log('PASS: Themed posters, hover/focus video, reduced-motion poster, no browser errors');
} catch (error) {
  console.error('Browser errors:', errors);
  console.error(error.message);
  await page.screenshot({ path: `${qa}/failure.png`, fullPage: true, timeout: 5000 }).catch(() => {});
  throw error;
} finally {
  await browser.close();
}

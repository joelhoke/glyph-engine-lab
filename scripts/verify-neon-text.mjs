import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const base = process.argv[2] || 'http://127.0.0.1:8788';
const browser = await chromium.launch({channel:'chrome',headless:true});
const context = await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce',colorScheme:'dark'});
const page = await context.newPage(), errors = [], badFonts = [];
context.on('page',p=>p.on('pageerror',e=>errors.push(e.message)));
page.on('pageerror',e=>errors.push(e.message));
context.on('response',r=>{if(r.url().endsWith('.woff') && r.status()!==200)badFonts.push(r.url());});
const input = root=>root.getByRole('textbox',{name:'Edit text on canvas',exact:true});
const button = name=>page.getByRole('button',{name,exact:true});
const sidebar = page.getByLabel('Your text',{exact:true});
async function snapshot() {
  await page.waitForTimeout(350);
  const link=page.getByRole('link',{name:'Open full studio',exact:true});await link.waitFor();
  const id=new URL(await link.getAttribute('href'),base).searchParams.get('handoff');
  return page.evaluate(id=>new Promise((resolve,reject)=>{
    const request=indexedDB.open('neon-sign',1);
    request.onsuccess=()=>{const db=request.result;const get=db.transaction('handoffs').objectStore('handoffs').get(id);get.onsuccess=()=>{resolve(get.result.document);db.close();};get.onerror=()=>reject(get.error);};
  }),id);
}
try {
  await page.goto(base+'/gallery/neon-sign');
  await page.locator('[data-render-state="ready"]').waitFor({timeout:45000});
  const original=(await snapshot()).nodes.find(n=>n.kind==='text');
  const target=page.locator(`[data-text-target="${original.id}"]`);
  await target.dblclick();assert.equal(await input(page).inputValue(),'OPEN');
  await input(page).fill('GLOW');await input(page).press('End');await input(page).press('Enter');await input(page).pressSequentially('NIGHT');
  assert.equal(await sidebar.inputValue(),'GLOW\nNIGHT');
  const live=(await snapshot()).nodes.find(n=>n.id===original.id);
  assert.equal(live.text.value,'GLOW\nNIGHT');assert.notDeepEqual(live.paths,original.paths);
  await page.evaluate(()=>document.fonts.ready);
  assert(await page.evaluate(()=>document.fonts.check('100px Neon-barlow')),'Canvas editing font loads');
  await fs.mkdir('/private/tmp/jh-neon-text-qa',{recursive:true});
  await page.screenshot({path:'/private/tmp/jh-neon-text-qa/multiline.png',fullPage:true});
  await input(page).press('Control+Enter');assert.equal(await input(page).count(),0);
  await button('Undo').click();assert.equal(await sidebar.inputValue(),'OPEN');assert(await button('Undo').isDisabled());
  await target.dblclick();await input(page).fill('CANCEL');await input(page).press('Escape');
  assert.equal(await sidebar.inputValue(),'OPEN');assert(await button('Undo').isDisabled());
  console.log('PASS: double-click editing, multiline live contours, font loading, one-step Undo, Escape without history');
  await target.click();await page.getByRole('application',{name:'Design canvas',exact:true}).press('Enter');
  await input(page).fill('AFTER HOURS');await sidebar.click();assert.equal(await input(page).count(),0);assert.equal(await sidebar.inputValue(),'AFTER HOURS');
  await button('Undo').click();assert.equal(await sidebar.inputValue(),'OPEN');
  await page.getByRole('group',{name:'Workspace view',exact:true}).getByRole('button',{name:'Neon preview',exact:true}).click();
  await button('Add text').click();assert.equal(await input(page).inputValue(),'NEON');
  assert(await input(page).evaluate(e=>e===document.activeElement));
  await input(page).pressSequentially('vdaplorh');assert.equal(await input(page).inputValue(),'vdaplorh');
  await input(page).press('Control+Enter');await button('Undo').click();assert.equal(await sidebar.inputValue(),'NEON');
  await button('Undo').click();assert.equal((await snapshot()).nodes.length,3);
  console.log('PASS: Enter edits selection, blur commits, Add text reveals/focuses canvas, shortcuts stay text, two distinct Undo steps');
  await page.locator('[data-text-target]').dblclick();await input(page).fill('');await input(page).press('Control+Enter');
  await page.locator('[data-text-target]').dblclick();assert.equal(await input(page).inputValue(),'');
  await input(page).fill('OPEN LATE');await input(page).press('Control+Enter');
  const link=page.getByRole('link',{name:'Open full studio',exact:true});await snapshot();
  const [studio]=await Promise.all([context.waitForEvent('page'),link.click()]);
  await studio.getByText('Saved on this device',{exact:true}).waitFor();
  assert.equal(await studio.getByLabel('Sign text',{exact:true}).inputValue(),'OPEN LATE');
  await studio.locator('[data-text-target]').dblclick();await input(studio).fill('STUDIO');await input(studio).press('Control+Enter');
  await studio.getByRole('button',{name:'Undo (⌘Z)',exact:true}).click();assert.equal(await studio.getByLabel('Sign text',{exact:true}).inputValue(),'OPEN LATE');
  await studio.close();console.log('PASS: empty text recovery, full studio handoff and in-canvas session Undo');
  await page.setViewportSize({width:390,height:844});await page.reload();
  await page.locator('[data-render-state="ready"]').waitFor({timeout:45000});
  await page.locator('[data-text-target]').dblclick();await input(page).fill('MOBILE');await input(page).press('Control+Enter');assert.equal(await sidebar.inputValue(),'MOBILE');
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.setViewportSize({width:1440,height:1000});
  for(const route of ['/gallery','/']) {
    await page.goto(base+route);
    if(route==='/gallery') {const grid=button('Grid view');if(await grid.count())await grid.click();}
    const card=route==='/gallery'?page.getByRole('list',{name:'All gallery works',exact:true}).locator('a[href="/gallery/neon-sign"]'):page.getByRole('region',{name:'Gallery projects',exact:true}).locator('li:not([aria-hidden="true"]) a[href="/gallery/neon-sign"]');
    await card.click();const dialog=page.getByRole('dialog',{name:'Neon Sign',exact:true}), frame=dialog.locator('iframe').contentFrame();
    await frame.locator('[data-render-state="ready"]').waitFor({timeout:45000});
    await frame.locator('[data-text-target]').dblclick();await input(frame).fill('EMBED');await input(frame).press('Control+Enter');assert.equal(await frame.getByLabel('Your text',{exact:true}).inputValue(),'EMBED');
    await dialog.getByRole('button',{name:'Close preview',exact:true}).click();assert(await card.evaluate(e=>e===document.activeElement));
  }
  assert.deepEqual(errors,[]);assert.deepEqual(badFonts,[]);
  console.log('PASS: mobile, gallery and homepage dialogs, focus return, no runtime/font errors');
} finally {await browser.close();}

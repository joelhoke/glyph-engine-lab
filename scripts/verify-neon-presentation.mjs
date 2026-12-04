import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const base = process.argv[2] || 'http://127.0.0.1:8788';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: {width: 1100,height: 950}, reducedMotion: 'no-preference' });
// Observe the public runtime through a test-only module wrapper, not production hooks.
await context.route('**/neon-engine.js*', async route => {
  const url = new URL(route.request().url());
  if (url.searchParams.has('observed')) return route.continue();
  url.searchParams.set('observed','1');
  await route.fulfill({ contentType:'application/javascript', body: `
    import * as runtime from ${JSON.stringify(url.href)};
    export const loadFonts=runtime.loadFonts, normalizeDocument=runtime.normalizeDocument, handoff=runtime.handoff, textInputSize=runtime.textInputSize;
    export async function createGalleryEngine(...args) {
      const engine=await runtime.createGalleryEngine(...args);
      window.__neon=engine; window.__settings=args[1]; window.__ignitions=[]; window.__frames=[];
      const on=engine.powerOn, render=engine.render, update=engine.update;
      const sample=document.createElement('canvas'); sample.width=64; sample.height=48; const ctx=sample.getContext('2d');
      engine.powerOn=animate=>{window.__ignitions.push(animate);window.__frames=[];on(animate);};
      engine.update=value=>{window.__settings=value;update(value);};
      engine.render=(delta,running)=>{render(delta,running);if(window.__frames.length<150){ctx.drawImage(args[0],0,0,64,48);const pixels=ctx.getImageData(0,0,64,48).data;let sum=0;for(let i=0;i<pixels.length;i+=4)sum+=pixels[i]+pixels[i+1]+pixels[i+2];window.__frames.push({delta,running,light:sum/(64*48)});}};
      return engine;
    }
  ` });
});
const page=await context.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
const button=name=>page.getByRole('button',{name,exact:true});
try {
  await page.goto(base+'/gallery/neon-sign');
  await page.locator('[data-render-state="ready"]').waitFor({timeout:45000});
  await page.locator('[data-render-state] canvas').scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>window.__frames.reduce((sum,f)=>sum+f.delta,0)>1.1);
  const startup=await page.evaluate(()=>({ignitions:window.__ignitions,frames:window.__frames}));
  assert.equal(startup.ignitions[0],true,'Landing requests the studio randomized ignition');
  const light=startup.frames.map(f=>f.light);
  assert(Math.max(...light)>Math.min(...light)*1.25,'Startup visibly changes tube and wall brightness');
  assert(startup.frames.some(f=>f.running&&f.delta>0),'Startup advances with the host animation lifecycle');
  const count=startup.ignitions.length;
  await page.getByLabel('Your text',{exact:true}).fill('NIGHT');
  assert.equal(await page.evaluate(()=>window.__ignitions.length),count,'Ordinary edits do not replay startup');
  await button('Turn light off').click();
  const off=await page.locator('[data-render-state] canvas').screenshot();
  await page.getByLabel('Your text',{exact:true}).fill('OPEN');
  assert.equal(await button('Turn light on').getAttribute('aria-pressed'),'false','Editing preserves power off');
  await button('Turn light on').click();
  assert.equal(await page.evaluate(()=>window.__ignitions.at(-1)),true);
  await page.waitForFunction(()=>window.__frames.reduce((sum,f)=>sum+f.delta,0)>1.1);
  assert(!off.equals(await page.locator('[data-render-state] canvas').screenshot()),'Power on changes the actual neon rendering');
  await button('Pause animation').click();await button('Relight').click();
  assert.equal(await page.evaluate(()=>window.__ignitions.at(-1)),false,'Paused preview turns on without flicker');
  await page.emulateMedia({reducedMotion:'reduce'});await page.reload();
  await page.locator('[data-render-state="ready"]').waitFor({timeout:45000});
  assert((await page.evaluate(()=>window.__ignitions)).every(v=>v===false),'Reduced motion skips landing flicker');
  await button('Turn light off').click();await button('Reset').click();
  await page.locator('[data-render-state="ready"]').waitFor();
  await button('Turn light off').waitFor();
  console.log('PASS: visible landing flicker, power on/off, edit persistence, reset, pause, and reduced motion');
  await mkdir('/private/tmp/jh-neon-qa',{recursive:true});
  for(const width of [320,390,806,820,1024,1200,1440]) {
    await page.setViewportSize({width,height:950});await page.reload();
    await page.locator('[data-render-state="ready"]').waitFor({timeout:45000});
    await page.locator('[data-render-state] canvas').scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    const margins=await page.evaluate(()=>{
      const canvas=document.querySelector('[data-render-state] canvas');const rect=canvas.getBoundingClientRect();const points=[];
      for(const n of window.__settings.document.nodes)for(const p of n.paths){
        const a=p.anchors;for(let i=0;i<a.length-(p.closed?0:1);i++){
          const start=a[i],end=a[(i+1)%a.length],c1=start.out||start,c2=end.in||end;
          for(let k=0;k<=20;k++){const t=k/20,u=1-t;let x=u*u*u*start.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*end.x;let y=u*u*u*start.y+3*u*u*t*c1.y+3*u*t*t*c2.y+t*t*t*end.y;
            x*=n.transform.scaleX;y*=n.transform.scaleY;const r=n.transform.rotation*Math.PI/180;
            points.push(window.__neon.screenPoint(x*Math.cos(r)-y*Math.sin(r)+n.transform.x,x*Math.sin(r)+y*Math.cos(r)+n.transform.y,n.style.depth));
          }
        }
      }
      return {left:Math.min(...points.map(p=>p.x))/rect.width,right:1-Math.max(...points.map(p=>p.x))/rect.width};
    });
    assert(margins.left>=.1 && margins.right>=.1,`${width}px: expected 10% side margins, got ${JSON.stringify(margins)}`);
    assert(Math.min(margins.left,margins.right)<=.13, `${width}px: sign should fill the available frame, not remain zoomed out`);
    await page.screenshot({path:`/private/tmp/jh-neon-qa/framing-${width}.png`,fullPage:true});
    console.log(`PASS: ${width}px opening frame — ${(margins.left*100).toFixed(1)}% left / ${(margins.right*100).toFixed(1)}% right`);
  }
  assert.deepEqual(errors,[]);
} finally { await browser.close(); }

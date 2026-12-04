import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
const { chromium, webkit } = createRequire(import.meta.url)('playwright-core')
const base = process.env.PREVIEW_URL ?? 'http://localhost:8788'
const output = new URL('../tmp-verify-gallery-transition/', import.meta.url).pathname
await mkdir(output, {recursive:true})
for (const [name, type] of Object.entries({chromium, webkit})) {
  const browser = await type.launch({headless:true})
  try {
    for (const width of [810,1470]) {
      const page = await browser.newPage({viewport:{width,height:827},colorScheme:'dark'})
      const errors=[]; page.on('pageerror', e=>errors.push(e.message))
      await page.goto(`${base}/#home/gallery`)
      await page.locator('.home-gallery-action a').scrollIntoViewIfNeeded()
      await page.waitForTimeout(2200)
      const homeHeader = await page.locator('.site-header-home').evaluate(e=>e.getBoundingClientRect().x)
      const sample = async () => page.evaluate(() => {
        window.locality=[]; window.captureLocality=true
        const frame=()=>{
          window.locality.push({
            header:document.querySelector('.site-header-home')?.getBoundingClientRect().x,
            tiles:[...document.querySelectorAll('.gallery-morph-tile')].filter(e=>Number(getComputedStyle(e).opacity)>0.1).map(e=>{
              const r=e.getBoundingClientRect();return {id:e.dataset.project,x:r.x+r.width/2,y:r.y+r.height/2}
            })
          }); if(window.captureLocality)requestAnimationFrame(frame)
        };frame()
      })
      const collect=async()=>page.evaluate(()=>{window.captureLocality=false;return window.locality})
      const verify=(samples)=>{
        const groups=new Map()
        for(const s of samples)for(const tile of s.tiles){const g=groups.get(tile.id)??[];g.push(tile);groups.set(tile.id,g)}
        assert(groups.size > 0, 'visible carousel projects participate as the catalog grows')
        for(const [id, points] of groups){
          const dx=Math.max(...points.map(p=>p.x))-Math.min(...points.map(p=>p.x))
          const dy=Math.max(...points.map(p=>p.y))-Math.min(...points.map(p=>p.y))
          assert(dx<=width*.42,`${id} travels too far horizontally: ${dx}`)
          assert(dy<=827*.47,`${id} travels too far vertically: ${dy}`)
        }
      }
      await sample(); await page.locator('.home-gallery-action a').click()
      await page.waitForFunction(()=>document.documentElement.dataset.galleryMorphPhase==='animate')
      await page.waitForTimeout(160)
      await page.screenshot({path:`${output}/${name}-${width}-local-morph.png`})
      await page.waitForFunction(()=>!document.querySelector('.gallery-morph-content').inert)
      const entry=await collect();verify(entry)
      const galleryHeader=await page.locator('.site-header-home').evaluate(e=>e.getBoundingClientRect().x)
      assert(galleryHeader<homeHeader-1)
      assert(entry.some(s=>s.header>galleryHeader+1&&s.header<homeHeader-1),'header eases rather than jumping')
      assert(entry.every(s=>s.header===undefined||(s.header>=galleryHeader-1&&s.header<=homeHeader+1)))
      await sample();await page.locator('.site-header-home').click()
      await page.waitForURL(u=>u.pathname==='/')
      await page.waitForFunction(()=>!document.querySelector('.gallery-morph-content').inert)
      verify(await collect())
      assert(Math.abs(await page.locator('.site-header-home').evaluate(e=>e.getBoundingClientRect().x)-homeHeader)<1)
      assert.equal(await page.locator('[data-gallery-morph-header]').count(),0)
      assert.deepEqual(errors,[])
      await page.close()
      console.log(`${name} ${width}px: local tile paths and eased header margins passed in both directions`)
    }
  }finally{await browser.close()}
}

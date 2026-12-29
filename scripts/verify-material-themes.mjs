import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium }=createRequire(new URL('../packages/web/package.json',import.meta.url))('playwright');
const dist=fileURLToPath(new URL('../packages/docs/dist/',import.meta.url));
const browser=await chromium.launch({channel:process.env.ASHARYU_BROWSER_CHANNEL||'msedge',headless:true});
const brands=['hanji','celadon','najeon','moonlit-ink','dancheong','maehwa','lotus'];
const signature=new Set(brands.slice(0,4));
const external=[],missing=[],errors=[],results=[];
try{
  const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:900}});
  page.setDefaultTimeout(12000);
  const origin='http://localhost';
  await page.route('**/*',async route=>{
    const u=new URL(route.request().url());
    if(u.origin!==origin){external.push(u.href);return route.abort();}
    const name=route.request().isNavigationRequest()?'index.html':decodeURIComponent(u.pathname.slice(1));
    if(!/^[\w./-]+$/.test(name)||name.includes('..'))return route.abort();
    const path=join(dist,name);
    if(!existsSync(path)){missing.push(name);return route.abort();}
    return route.fulfill({path});
  });
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(origin+'/blocks');
  await page.locator('.gallery-canvas section').waitFor();
  for(const mode of ['light','dark']){
    for(const width of [1280,390]){
      await page.setViewportSize({width,height:900});
      for(const brand of brands){
        await page.locator('.gallery-controls fieldset').first().locator('button').nth(mode==='light'?0:1).click();
        await page.locator('.material-options button').filter({has:page.locator('[data-theme-swatch="'+brand+'"]')}).click();
        await page.waitForFunction(v=>document.documentElement.dataset.appearance===v.brand&&document.documentElement.dataset.theme===v.mode,{brand,mode});
        await page.locator('.gallery-item').first().click();
        const art=page.locator('.gallery-canvas section div:has(> svg)').first();
        await art.waitFor();
        const hero=await art.evaluate(async el=>{
          const cs=getComputedStyle(el),svg=el.querySelector('svg');
          const bg=cs.backgroundImage;
          const urls=[...bg.matchAll(/url\("([^"]+)"\)/g)].map(x=>x[1]);
          const assets=await Promise.all(urls.map(src=>new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i.naturalWidth>0);i.onerror=()=>resolve(false);i.src=src;})));
          return {radius:cs.borderRadius,background:bg,svgVisibility:getComputedStyle(svg).visibility,assets};
        });
        if(mode==='light'&&width===1280&&signature.has(brand)) await page.locator('.gallery-exhibition').screenshot({path:join(process.env.TEMP||process.cwd(),'Asharyu-material-'+brand+'.png'),animations:'disabled'});
        const modeHero=brand==='celadon'||brand==='najeon'||brand==='moonlit-ink';
        assert.equal(hero.svgVisibility,modeHero?'hidden':'visible',brand+' art visibility');
        if(modeHero){assert.ok(hero.assets.length>0&&hero.assets.every(Boolean),brand+' gallery art failed to decode');}
        else assert.equal(hero.assets.length,0);
        await page.locator('.gallery-canvas .ash-btn').first().click();
        await page.locator('.gallery-item').nth(1).click();
        const plan=page.locator('.gallery-canvas article').first();
        await plan.waitFor();
        const pricing=await plan.evaluate(el=>{const cs=getComputedStyle(el),btn=el.querySelector('.ash-btn');return{radius:cs.borderRadius,background:cs.backgroundImage,controlRadius:getComputedStyle(btn).borderRadius};});
        await page.locator('.gallery-canvas button[aria-pressed]').first().click();
        await page.locator('.gallery-canvas article .ash-btn').first().click();
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),brand+' overflow '+width);
        results.push({mode,width,brand,hero,pricing});
      }
    }
  }
  const rows=results.filter(x=>x.mode==='light'&&x.width===1280&&signature.has(x.brand));
  assert.equal(new Set(rows.map(x=>x.hero.background+'|'+x.hero.svgVisibility)).size,4);
  assert.ok(rows.find(x=>x.brand==='celadon').hero.radius.includes('%'));
  assert.notEqual(rows.find(x=>x.brand==='celadon').pricing.radius, rows.find(x=>x.brand==='najeon').pricing.radius);
  assert.equal(errors.length,0,errors.join('\n'));
  assert.equal(missing.length,0,missing.join('\n'));
  console.log(JSON.stringify({passed:results.length,blockChecks:results.length*2,missing,errors,profiles:rows.map(x=>({brand:x.brand,art:x.hero.svgVisibility,radius:x.hero.radius,card:x.pricing.radius,button:x.pricing.controlRadius,decoded:x.hero.assets.length}))},null,2));
}
finally{await browser.close();}

import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const {chromium}=createRequire(new URL('../packages/web/package.json',import.meta.url))('playwright');
const dist=resolve(process.env.ASHARYU_DOCS_DIST || fileURLToPath(new URL('../packages/docs/dist/',import.meta.url)));
const browser=await chromium.launch({channel:process.env.ASHARYU_BROWSER_CHANNEL});
try{
 for(const [width,theme] of [[390,'light'],[1280,'dark']]){
  const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<400,reducedMotion:'reduce'});
  try{
   const origin='http://localhost',errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route('**/*',route=>{
     const url=new URL(route.request().url());
     if(url.origin!==origin)return route.abort();
     const file=route.request().isNavigationRequest()?'index.html':url.pathname.slice(1);
     if(!/^[\w./-]+$/.test(file)||file.includes('..'))return route.abort();
     return route.fulfill({path:join(dist,file)});
   });
   await page.goto(origin);
   await page.evaluate(theme=>{localStorage.setItem('asharyu-theme',theme);localStorage.setItem('asharyu-lang','en');},theme);
   await page.goto(origin+'/docs/command-palette');
   await page.getByRole('heading',{name:'Command Palette',exact:true}).waitFor();
   const input=page.getByRole('combobox',{name:'Find an action'});
   await input.focus(); await input.pressSequentially('draft');
   await page.getByRole('option',{name:'Open draft',exact:true}).waitFor();
   assert.ok(await input.evaluate(el=>document.activeElement===el));
   if(process.env.PRIMITIVES_CAPTURE==='1')await page.locator('.ash-command').screenshot({path:join(tmpdir(),'asharyu-docs-command-'+width+'-'+theme+'.png')});
   await input.press('Enter');
   await page.getByRole('status').filter({hasText:'Open draft'}).waitFor();
   await page.goto(origin+'/docs/data-table');
   await page.getByRole('heading',{name:'Data Table',exact:true}).waitFor();
   const table=page.getByRole('table',{name:'Studio catalogue'});
   const keys=()=>table.locator('tbody tr[data-key]').evaluateAll(rows=>rows.map(row=>row.dataset.key));
   assert.deepEqual(await keys(),['moon','fold','silk','jade']);
   const sort=table.getByRole('button',{name:'Inventory'});
   await sort.click();
   await page.waitForFunction(()=>document.querySelector('th[aria-sort="ascending"]')!==null);
   assert.deepEqual(await keys(),['silk','moon','jade','fold']);
   await sort.press('Enter');
   await page.waitForFunction(()=>document.querySelector('th[aria-sort="descending"]')!==null);
   assert.deepEqual(await keys(),['fold','jade','moon','silk']);
   const check=table.getByRole('checkbox',{name:'Moon vessel'});
   await check.click();await page.waitForFunction(()=>document.querySelector('tr[data-key="moon"] input').checked);
   const filter=page.getByRole('searchbox',{name:'Filter rows'});
   await filter.pressSequentially('silk');
   await page.waitForFunction(()=>document.querySelectorAll('tbody tr[data-key]').length===1&&document.querySelector('tbody tr[data-key]').dataset.key==='silk');
   assert.equal(await filter.inputValue(),'silk');
   assert.ok(await filter.evaluate(el=>el===document.activeElement));
   await filter.fill('unavailable');
   await page.getByRole('status').filter({hasText:'No matching records'}).waitFor();
   await filter.fill('');
   await page.waitForFunction(()=>document.querySelectorAll('tbody tr[data-key]').length===4);
   assert.ok(await check.isChecked());
   assert.equal(await page.getByRole('status').filter({hasText:'Selected: 1'}).count(),1);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   if(process.env.PRIMITIVES_CAPTURE==='1')await page.locator('.ash-data-table').screenshot({path:join(tmpdir(),'asharyu-docs-table-'+width+'-'+theme+'.png')});
   // Check the five additional real production routes after the deeper command/table interaction.
   for(const [slug,title,tag,content] of [
     ['tree-view','Tree View','ash-tree-view','[role="tree"]'],
     ['notification-list','Notification List','ash-notification-list','li'],
     ['multi-select','Multi Select','ash-multi-select','input[role="combobox"]'],
     ['data-chart','Data Chart','ash-data-chart','table'],
     ['data-heatmap','Data Heatmap','ash-data-heatmap','table'],
   ]){
     const nav = page.locator('a[href="/docs/'+slug+'"]');
     assert.ok(await nav.count()>0,'Missing docs nav: '+slug);
     await page.goto(origin+'/docs/'+slug);
     await page.getByRole('heading',{name:title,exact:true}).waitFor();
     await page.locator(tag).locator(content).first().waitFor();
     const extent=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
     assert.ok(extent.scroll<=extent.width+2,slug+' '+JSON.stringify(extent));
     assert.equal(await page.evaluate(tag=>!!customElements.get(tag),tag),true);
   }
   assert.deepEqual(errors,[]);
   console.log('Verified docs data primitives',width,theme);
  }finally{await page.close();}
 }
}finally{await browser.close();}

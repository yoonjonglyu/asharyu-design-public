import { reactVariant } from './react-variant.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const {chromium}=createRequire(new URL('../../web/package.json',import.meta.url))('playwright');
const {build}=createRequire(new URL('../../design-token/package.json',import.meta.url))('esbuild');
const path=relative=>fileURLToPath(new URL(relative,import.meta.url));
test('Compiled React DataTable consumer accepts typed filter proposals and maintains native controls',async()=>{
 const result=await build({...reactVariant(),stdin:{resolveDir:path('../../docs/'),sourcefile:'data-table-docs-consumer.tsx',loader:'tsx',contents:`
   import React,{useState} from 'react';
   import {DataTable} from 'asharyu-design-react';
   import {createRoot} from 'react-dom/client';
   import DataTableContents from './src/features/docs/DataTableContents';
   import {I18nProvider} from './src/i18n/I18nContext';
   const columns=[{key:'name',label:'Name'}], rows=[{key:'decline',cells:{name:'Kept'}}];
   function Decline(){const [proposal,setProposal]=useState('');return <><DataTable caption="Decline example" columns={columns} rows={rows} filter="" filterLabel="Declined filter" onFilterChange={setProposal}/><output id="declined-proposal">{proposal}</output></>;}
   window.__reactVersion=React.version; createRoot(document.getElementById('root')).render(<I18nProvider><DataTableContents/><Decline/></I18nProvider>);
 `},bundle:true,write:false,format:'iife',platform:'browser',target:'es2022',define:{'process.env.NODE_ENV':'"production"'}});
 const browser=await chromium.launch({channel:process.env.ASHARYU_BROWSER_CHANNEL});
 try{
  for(const [width,theme] of [[390,'light'],[1280,'dark']]){
   const page=await browser.newPage({viewport:{width,height:900},hasTouch:width<400});
   try{
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.route('http://localhost/',route=>route.fulfill({contentType:'text/html',body:'<div id="root"></div>'}));
    await page.goto('http://localhost/');
    await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
    await page.addStyleTag({path:path('../../design-token/dist/index.css')});
    await page.addStyleTag({path:path('../dist/asharyu-design-web.css')});
    await page.addScriptTag({content:result.outputFiles[0].text});
    if(process.env.ASHARYU_REACT_MAJOR)assert.equal((await page.evaluate(()=>window.__reactVersion)).split('.')[0],process.env.ASHARYU_REACT_MAJOR);
    const table=page.getByRole('table',{name:'Studio catalogue'});
    await table.waitFor();
    const keys=()=>table.locator('tbody tr[data-key]').evaluateAll(rows=>rows.map(row=>row.dataset.key));
    assert.deepEqual(await keys(),['moon','fold','silk','jade']);
    const sort=table.getByRole('button',{name:'Inventory'});
    await sort.click();await page.waitForFunction(()=>document.querySelector('th[aria-sort="ascending"]'));
    assert.deepEqual(await keys(),['silk','moon','jade','fold']);
    const check=table.getByRole('checkbox',{name:'Moon vessel'});
    await check.click();await page.waitForFunction(()=>document.querySelector('tr[data-key="moon"] input').checked);
    const filter=page.getByRole('searchbox',{name:'Filter rows'});
    await filter.pressSequentially('silk');
    await page.waitForFunction(()=>Array.from(document.querySelectorAll('table')).find(t=>t.caption?.textContent==='Studio catalogue')?.querySelectorAll('tbody tr[data-key]').length===1&&document.querySelector('tr[data-key="silk"]')!==null);
    assert.equal(await filter.inputValue(),'silk');
    assert.ok(await filter.evaluate(el=>el===document.activeElement));
    await filter.fill('unavailable');await page.getByRole('status').filter({hasText:'No matching records'}).waitFor();
    await filter.fill('');await page.waitForFunction(()=>Array.from(document.querySelectorAll('table')).find(t=>t.caption?.textContent==='Studio catalogue')?.querySelectorAll('tbody tr[data-key]').length===4);
    assert.ok(await check.isChecked());
    const contrast=await table.evaluate(el=>{
      function rgb(s){return s.match(/[\d.]+/g).slice(0,3).map(v=>Number(v)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);}
      function lum(s){const a=rgb(s);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
      function bg(e){for(let a=e;a;a=a.parentElement){const c=getComputedStyle(a).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255,255,255)';}
      return [...el.querySelectorAll('caption, th, th button, td')].filter(e=>e.textContent.trim()).map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg(e));return {text:e.textContent,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
    });
    assert.ok(contrast.every(x=>x.ratio>=4.5),JSON.stringify(contrast));
    // Composition should not replace the focused input mid-IME. This is a synthetic
    // composition regression, not a test of an OS-level Korean keyboard.
    await filter.focus();
    const original=await filter.elementHandle();
    await original.evaluate(el=>{
      el.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true,data:'한'}));
      el.value='한';el.dispatchEvent(new InputEvent('input',{bubbles:true,data:'한',isComposing:true,inputType:'insertCompositionText'}));
    });
    assert.ok(await original.evaluate(el=>el.isConnected && el===document.activeElement));
    await original.evaluate(el=>el.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'한'})));
    await filter.fill('');
    const decline=page.getByRole('searchbox',{name:'Declined filter'});
    await decline.pressSequentially('x');
    await page.waitForFunction(()=>document.querySelector('#declined-proposal').textContent==='x');
    assert.equal(await decline.inputValue(),'');
    assert.equal(await page.getByRole('table',{name:'Decline example'}).getByRole('row').count(),2);
    assert.deepEqual(errors,[]);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    if(process.env.PRIMITIVES_CAPTURE==='1')await page.locator('.ash-data-table').first().screenshot({path:join(tmpdir(),'asharyu-table-final-'+width+'-'+theme+'.png')});
   }finally{await page.close();}
  }
 }finally{await browser.close();}
});

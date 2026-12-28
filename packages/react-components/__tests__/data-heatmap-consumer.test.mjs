import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { reactVariant } from './react-variant.mjs';
const {chromium}=createRequire(new URL('../../web/package.json',import.meta.url))('playwright');
const {build}=createRequire(new URL('../../design-token/package.json',import.meta.url))('esbuild');
const path=relative=>fileURLToPath(new URL(relative,import.meta.url));
test('Compiled React DataHeatmap docs consumer exposes actual numeric matrix, legend and theme contrast',async()=>{
 const result=await build({...reactVariant(),stdin:{resolveDir:path('../../docs/'),sourcefile:'data-heatmap-docs-consumer.tsx',loader:'tsx',contents:`
   import React,{useState} from 'react';
   import {createRoot} from 'react-dom/client';
   import DataHeatmapContents from './src/features/docs/DataHeatmapContents';
   import {I18nProvider} from './src/i18n/I18nContext';
   import {DataHeatmap} from 'asharyu-design-react';
   const rows=[{key:'r',label:'Workshop'}], columns=Array.from({length:8},(_,i)=>({key:'c'+i,label:'Period '+(i+1)}));
   function Matrix(){const [values,setValues]=useState([[-3,-2,-1,0,1,2,3,null]]);return <><DataHeatmap caption="Host measurements" rows={rows} columns={columns} values={values}/><button onClick={()=>setValues([[0,0,0,0,0,0,0,null]])}>Constant zero</button><button onClick={()=>setValues([[null,null,null,null,null,null,null,null]])}>Missing matrix</button></>;}
   window.__reactVersion=React.version;
   createRoot(document.getElementById('root')).render(<I18nProvider><DataHeatmapContents/><Matrix/></I18nProvider>);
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
    const doc=page.getByRole('table',{name:/Illustrative sample/});await doc.waitFor();
    assert.equal(await doc.getByRole('row').count(),4);
    assert.ok(await page.locator('ash-data-heatmap').first().locator('.heatmap-caption').evaluate(el=>el.scrollWidth<=el.clientWidth));
    const host=page.locator('ash-data-heatmap').last(), table=host.getByRole('table',{name:'Host measurements'});
    assert.equal(await table.getByRole('columnheader').count(),9);
    assert.equal(await table.getByRole('rowheader',{name:'Workshop'}).count(),1);
    const cells=table.getByRole('cell');
    assert.deepEqual(await cells.allTextContents(),['-3','-2','-1','0','1','2','3','Missing']);
    assert.equal(await cells.last().getAttribute('data-level'),null);
    const levels=await host.locator('td[data-level]').evaluateAll(els=>els.map(e=>Number(e.dataset.level)));
    assert.deepEqual([...levels].sort((a,b)=>a-b),levels);
    assert.equal(new Set(levels).size,5);
    const legend=host.locator('.heatmap-scale [data-level]');
    assert.equal(await legend.count(),5);
    const region=host.getByRole('region',{name:'Host measurements'});
    if(width<400){assert.ok(await region.evaluate(el=>el.scrollWidth>el.clientWidth));await region.focus();assert.ok(await region.evaluate(el=>el===document.activeElement));}
    const contrast=await host.evaluate(el=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=1;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      function lum(s){ctx.clearRect(0,0,1,1);ctx.fillStyle=s;ctx.fillRect(0,0,1,1);const a=[...ctx.getImageData(0,0,1,1).data].slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
      function bg(e){for(let a=e;a;a=a.parentElement){const c=getComputedStyle(a).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255,255,255)';}
      return [...el.querySelectorAll('caption,th,td,.heatmap-caption,.heatmap-scale span,.heatmap-scale strong')].map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg(e));return {text:e.textContent,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
    });
    assert.ok(contrast.length>0&&contrast.every(x=>x.ratio>=4.5),JSON.stringify(contrast));
    assert.equal(await host.locator('td[data-level]').evaluateAll(els=>new Set(els.map(e=>getComputedStyle(e).backgroundColor)).size),5);
    if(process.env.PRIMITIVES_CAPTURE==='1')await page.locator('ash-data-heatmap').first().screenshot({path:join(tmpdir(),'asharyu-heatmap-'+width+'-'+theme+'-'+(process.env.ASHARYU_REACT_MAJOR||'default')+'.png')});
    await page.getByRole('button',{name:'Constant zero'}).click();
    await page.waitForFunction(()=>document.querySelectorAll('ash-data-heatmap')[1].querySelectorAll('.heatmap-scale [data-level]').length===1);
    assert.equal(await cells.nth(0).textContent(),'0');
    await page.getByRole('button',{name:'Missing matrix'}).click();
    await page.waitForFunction(()=>document.querySelectorAll('ash-data-heatmap')[1].querySelectorAll('td[data-level]').length===0);
    assert.equal(await legend.count(),0);
    assert.ok((await cells.allTextContents()).every(s=>s==='Missing'));
    assert.deepEqual(errors,[]);
    const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(layout.scroll<=layout.width+2,JSON.stringify(layout));
   }finally{await page.close();}
  }
 }finally{await browser.close();}
});

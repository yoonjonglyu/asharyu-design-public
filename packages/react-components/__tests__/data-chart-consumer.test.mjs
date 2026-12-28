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
test('Compiled React DataChart docs consumer renders exact signed host data and accessible table',async()=>{
 const result=await build({...reactVariant(),stdin:{resolveDir:path('../../docs/'),sourcefile:'data-chart-docs-consumer.tsx',loader:'tsx',contents:`
   import React,{useState} from 'react';
   import {createRoot} from 'react-dom/client';
   import DataChartContents from './src/features/docs/DataChartContents';
   import {I18nProvider} from './src/i18n/I18nContext';
   import {DataChart} from 'asharyu-design-react';
   function Signed(){const [value,setValue]=useState(4);return <><DataChart caption="Signed measurements" unit="units" points={[{key:'negative',label:'Negative',value:-2},{key:'positive',label:'Positive',value},{key:'zero',label:'Zero',value:0},{key:'missing',label:'Missing',value:null}]}/><button onClick={()=>setValue(8)}>Update data</button></>;}
   window.__reactVersion=React.version;
   createRoot(document.getElementById('root')).render(<I18nProvider><DataChartContents/><Signed/></I18nProvider>);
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
    const doc=page.getByRole('table',{name:'Asharyu spacing'});await doc.waitFor();
    assert.equal(await doc.getByRole('row').count(),4);
    const host=page.locator('ash-data-chart').last(), signed=host.getByRole('table',{name:'Signed measurements'});
    assert.equal(await signed.getByRole('row').count(),5);
    const row=(key)=>host.locator('.chart-row[data-key="'+key+'"]');
    const extent=key=>row(key).evaluate(el=>{const bar=el.querySelector('.chart-bar').getBoundingClientRect(),zero=el.querySelector('.chart-zero').getBoundingClientRect(),track=el.querySelector('.chart-track').getBoundingClientRect();return {left:bar.left,right:bar.right,zero:zero.left+zero.width/2,span:track.width,width:bar.width};});
    const neg=await extent('negative'),pos=await extent('positive');
    assert.ok(Math.abs(neg.right-neg.zero)<2 && neg.left<neg.zero);
    assert.ok(Math.abs(pos.left-pos.zero)<2&&pos.right>pos.zero);
    assert.ok(Math.abs(pos.width/neg.width-2)<.05);
    assert.equal(await row('zero').locator('.chart-bar').count(),0);
    assert.equal(await row('missing').locator('.chart-bar').count(),0);
    assert.match(await signed.getByRole('row',{name:/Missing/}).innerText(),/No measurement/);
    await page.getByRole('button',{name:'Update data'}).click();
    await signed.getByRole('cell',{name:'8',exact:true}).waitFor();
    const updated=await extent('positive'),updatedNeg=await extent('negative');
    assert.ok(Math.abs(updated.width/updatedNeg.width-4)<.05);
    const contrast=await host.evaluate(el=>{
      function lum(s){const a=s.match(/[\d.]+/g).slice(0,3).map(v=>Number(v)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
      function bg(e){for(let a=e;a;a=a.parentElement){const c=getComputedStyle(a).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255,255,255)';}
      return [...el.querySelectorAll('figcaption,.chart-axis span,.chart-label span,.chart-label strong,caption,th,td')].map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg(e));return {text:e.textContent,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
    });
    assert.ok(contrast.length>0&&contrast.every(x=>x.ratio>=4.5),JSON.stringify(contrast));
    assert.deepEqual(errors,[]);
    const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));assert.ok(layout.scroll<=layout.width+2,JSON.stringify(layout));
    if(process.env.PRIMITIVES_CAPTURE==='1')await host.screenshot({path:join(tmpdir(),'asharyu-chart-'+width+'-'+theme+'-'+(process.env.ASHARYU_REACT_MAJOR||'default')+'.png')});
   }finally{await page.close();}
  }
 }finally{await browser.close();}
});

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
test('Compiled React MultiSelect docs consumer searches, toggles chips and keeps input focus',async()=>{
 const result=await build({...reactVariant(),stdin:{resolveDir:path('../../docs/'),sourcefile:'multi-select-docs-consumer.tsx',loader:'tsx',contents:`
   import React from 'react';
   import {createRoot} from 'react-dom/client';
   import MultiSelectContents from './src/features/docs/MultiSelectContents';
   import {I18nProvider} from './src/i18n/I18nContext';
   window.__reactVersion=React.version;
   createRoot(document.getElementById('root')).render(<I18nProvider><MultiSelectContents/></I18nProvider>);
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
    const host=page.locator('ash-multi-select'), input=host.getByRole('combobox',{name:'Studio supplies'});
    await input.waitFor();
    const brush=host.getByRole('button',{name:/Remove.*Brush/});
    assert.equal(await brush.count(),1);
    await input.focus();
    const original=await input.elementHandle();
    await input.pressSequentially('paper');
    assert.ok(await original.evaluate(el=>el===document.activeElement));
    const list=host.getByRole('listbox');
    const rice=list.getByRole('option',{name:'Rice paper'}), bamboo=list.getByRole('option',{name:'Bamboo paper'});
    await rice.waitFor();assert.equal(await list.getByRole('option').count(),2);
    assert.equal(await list.getAttribute('aria-multiselectable'),'true');
    await input.press('Enter');
    await host.getByRole('button',{name:/Remove.*Rice paper/}).waitFor();
    assert.ok(await input.evaluate(el=>el===document.activeElement));
    assert.equal(await input.inputValue(),'paper');
    assert.equal(await rice.getAttribute('aria-selected'),'true');
    await input.press('ArrowDown');await input.press('Enter');
    await host.getByRole('button',{name:/Remove.*Bamboo paper/}).waitFor();
    assert.equal(await bamboo.getAttribute('aria-selected'),'true');
    await input.press('Escape');assert.equal(await input.getAttribute('aria-expanded'),'false');
    await brush.press('Enter'); await brush.waitFor({state:'detached'});
    const layout=await host.evaluate(el=>({w:el.getBoundingClientRect().width,scroll:el.scrollWidth,doc:document.documentElement.scrollWidth,viewport:innerWidth}));
    assert.ok(layout.scroll<=layout.w+2&&layout.doc<=layout.viewport+2,JSON.stringify(layout));
    await input.fill('');
    await input.focus();
    // Synthetic IME events are not OS-level input, but preserve focus and prevent Enter toggles mid-composition.
    const composing=await input.elementHandle();
    await composing.evaluate(el=>{
      el.dispatchEvent(new CompositionEvent('compositionstart',{bubbles:true,data:'한'}));
      el.value='한';el.dispatchEvent(new InputEvent('input',{bubbles:true,data:'한',isComposing:true,inputType:'insertCompositionText'}));
      el.dispatchEvent(new KeyboardEvent('keydown',{bubbles:true,key:'Enter',isComposing:true}));
    });
    assert.ok(await composing.evaluate(el=>el.isConnected && el===document.activeElement));
    assert.equal(await host.getByRole('button',{name:/Remove.*Rice paper/}).count(),1);
    await composing.evaluate(el=>el.dispatchEvent(new CompositionEvent('compositionend',{bubbles:true,data:'한'})));
    await input.fill('');
    await input.focus();await host.getByRole('option',{name:'Inkstone'}).waitFor();
    assert.equal(await host.getByRole('option',{name:'Inkstone'}).getAttribute('aria-disabled'),'true');
    const contrast=await host.evaluate(el=>{
      function lum(s){const a=s.match(/[\d.]+/g).slice(0,3).map(v=>Number(v)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
      function bg(e){for(let a=e;a;a=a.parentElement){const c=getComputedStyle(a).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255,255,255)';}
      return [...el.querySelectorAll('input,button,[role="option"]')].filter(e=>e.getAttribute('aria-disabled')!=='true'&&!e.disabled).map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg(e));return {text:e.textContent,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
    });
    assert.ok(contrast.length>0&&contrast.every(x=>x.ratio>=4.5),JSON.stringify(contrast));
    assert.deepEqual(errors,[]);
    if(process.env.PRIMITIVES_CAPTURE==='1')await host.screenshot({path:join(tmpdir(),'asharyu-multi-select-'+width+'-'+theme+'-'+(process.env.ASHARYU_REACT_MAJOR||'default')+'.png')});
   }finally{await page.close();}
  }
 }finally{await browser.close();}
});

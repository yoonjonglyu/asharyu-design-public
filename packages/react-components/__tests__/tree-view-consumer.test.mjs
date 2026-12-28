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

test('Compiled React TreeView documentation consumer retains host selection and keyed keyboard focus',async()=>{
 const result=await build({...reactVariant(),stdin:{resolveDir:path('../../docs/'),sourcefile:'tree-view-docs-consumer.tsx',loader:'tsx',contents:`
   import React from 'react';
   import {createRoot} from 'react-dom/client';
   import TreeViewContents from './src/features/docs/TreeViewContents';
   import {I18nProvider} from './src/i18n/I18nContext';
   window.__reactVersion=React.version; createRoot(document.getElementById('root')).render(<I18nProvider><TreeViewContents/></I18nProvider>);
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
    const tree=page.getByRole('tree',{name:'Studio materials'});await tree.waitFor();
    const paper=tree.getByRole('treeitem',{name:'Paper',exact:true}), ink=tree.getByRole('treeitem',{name:'Ink',exact:true});
    const focus=()=>tree.evaluate(el=>el.ownerDocument.activeElement?.getAttribute('aria-label'));
    assert.equal(await ink.getAttribute('aria-selected'),'true');
    await paper.focus(); await paper.press('ArrowRight');
    await page.waitForFunction(()=>document.querySelector('[aria-label="Paper"]').getAttribute('aria-expanded')==='true');
    assert.equal(await focus(),'Paper');
    await paper.press('ArrowRight');
    const child=tree.getByRole('treeitem',{name:'한지'});
    assert.equal(await focus(),'한지');
    await child.press('Enter');
    await page.waitForFunction(()=>document.querySelector('[aria-label="한지"]')?.getAttribute('aria-selected')==='true');
    await child.press('ArrowLeft');assert.equal(await focus(),'Paper');
    await paper.press('ArrowLeft');
    await page.waitForFunction(()=>document.querySelector('[aria-label="Paper"]').getAttribute('aria-expanded')==='false');
    assert.equal(await focus(),'Paper');
    assert.equal(await child.count(),0);
    assert.match(await page.getByRole('status').innerText(),/한지/);
    await paper.press('End');assert.equal(await focus(),'Ink');
    await ink.press('Space');
    await page.waitForFunction(()=>document.querySelector('[aria-label="Ink"]').getAttribute('aria-selected')==='true');
    assert.equal(await tree.locator('[role="treeitem"][tabindex="0"]').count(),1);
    assert.equal(await tree.getByRole('treeitem',{name:'Brushes'}).getAttribute('aria-disabled'),'true');
    const contrast=await tree.evaluate(el=>{
      const nodes=[...el.querySelectorAll('.ash-tree-row')].filter(e=>!e.closest('[aria-disabled="true"]'));
      function lum(s){const a=s.match(/[\d.]+/g).slice(0,3).map(v=>Number(v)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
      function bg(e){for(let a=e;a;a=a.parentElement){const c=getComputedStyle(a).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255,255,255)';}
      return nodes.map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg(e));return {text:e.textContent,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
    });
    assert.ok(contrast.length>0 && contrast.every(x=>x.ratio>=4.5),JSON.stringify(contrast));
    assert.deepEqual(errors,[]);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
    if(process.env.PRIMITIVES_CAPTURE==='1')await tree.screenshot({path:join(tmpdir(),'asharyu-tree-final-'+width+'-'+theme+'.png')});
   }finally{await page.close();}
  }
 }finally{await browser.close();}
});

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
test('Compiled React NotificationList docs consumer filters, accepts read/dismiss/action and retains focus',async()=>{
 const result=await build({...reactVariant(),stdin:{resolveDir:path('../../docs/'),sourcefile:'notification-docs-consumer.tsx',loader:'tsx',contents:`
   import React from 'react';
   import {createRoot} from 'react-dom/client';
   import NotificationListContents from './src/features/docs/NotificationListContents';
   import {I18nProvider} from './src/i18n/I18nContext';
   window.__reactVersion=React.version; createRoot(document.getElementById('root')).render(<I18nProvider><NotificationListContents/></I18nProvider>);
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
    const host=page.locator('ash-notification-list');
    const unread=host.getByRole('button',{name:'Unread',exact:true});
    const all=host.getByRole('button',{name:'All',exact:true});
    const list=host.getByRole('list',{name:'Notification List'});await list.waitFor();
    const rows=()=>list.getByRole('listitem');
    assert.equal(await rows().count(),3);
    const show=host.getByRole('button',{name:/Show note.*Print proof ready/});
    await show.press('Enter');
    await host.getByText('Check the margins on page 3.').waitFor();
    assert.ok(await show.evaluate(el=>el===document.activeElement));
    await unread.click();
    await page.waitForFunction(()=>document.querySelector('ash-notification-list').querySelectorAll('li').length===2);
    assert.equal(await unread.getAttribute('aria-pressed'),'true');
    const first=host.getByRole('button',{name:/Mark as read.*Print proof ready/});
    const next=host.getByRole('button',{name:/Mark as read.*New comment on the cover/});
    await first.press('Enter');
    await page.waitForFunction(()=>document.querySelector('ash-notification-list').querySelectorAll('li').length===1);
    assert.ok(await next.evaluate(el=>el===document.activeElement));
    await next.press('Space');
    await host.getByText('No unread notifications').waitFor();
    assert.equal(await rows().count(),0);
    assert.ok(await unread.evaluate(el=>el===document.activeElement));
    await all.click();await page.waitForFunction(()=>document.querySelector('ash-notification-list').querySelectorAll('li').length===3);
    const restore=host.getByRole('button',{name:/Mark as unread.*Print proof ready/});
    await restore.click();
    await host.getByRole('button',{name:/Mark as read.*Print proof ready/}).waitFor();
    const dismiss=host.getByRole('button',{name:/Dismiss.*Print proof ready/});
    await dismiss.click();
    await page.waitForFunction(()=>document.querySelector('ash-notification-list').querySelectorAll('li').length===2);
    assert.ok(await host.getByRole('button',{name:/Dismiss.*New comment on the cover/}).evaluate(el=>el===document.activeElement));
    const contrast=await host.evaluate(el=>{
      function lum(s){const a=s.match(/[\d.]+/g).slice(0,3).map(v=>Number(v)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];}
      function bg(e){for(let a=e;a;a=a.parentElement){const c=getComputedStyle(a).backgroundColor;if(c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}return 'rgb(255,255,255)';}
      return [...el.querySelectorAll('button, strong, li > div:first-child, li > span')].filter(e=>e.textContent.trim()).map(e=>{const a=lum(getComputedStyle(e).color),b=lum(bg(e));return {text:e.textContent,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)}});
    });
    assert.ok(contrast.length>0&&contrast.every(x=>x.ratio>=4.5),JSON.stringify(contrast));
    assert.deepEqual(errors,[]);
    const layout=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,host:document.querySelector('ash-notification-list').getBoundingClientRect().width,offenders:[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(0,8).map(e=>({tag:e.tagName,class:e.className,right:e.getBoundingClientRect().right}))}));
    assert.ok(layout.scroll<=layout.width+2,JSON.stringify(layout));
    if(process.env.PRIMITIVES_CAPTURE==='1')await host.screenshot({path:join(tmpdir(),'asharyu-notification-final-'+width+'-'+theme+'.png')});
   }finally{await page.close();}
  }
 }finally{await browser.close();}
});

import { reactVariant } from './react-variant.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const fromWeb = createRequire(new URL('../../web/package.json', import.meta.url));
const fromBuild = createRequire(new URL('../../design-token/package.json', import.meta.url));
const { chromium } = fromWeb('playwright');
const { build } = fromBuild('esbuild');
const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('React command palette integrates actual built Web SSOT, focus, callbacks and themes', async () => {
  const result = await build({...reactVariant(),
    stdin: {
      resolveDir: path('../'), sourcefile: 'command-palette-consumer.tsx', loader: 'tsx',
      contents: `
        import React,{useState} from 'react';
        import {createRoot} from 'react-dom/client';
        import {CommandPalette} from './dist/index.js';
        const items=[{value:'draft',label:'Open draft',group:'Files'},{value:'publish',label:'Publish draft',group:'Files',disabled:true},{value:'search',label:'Search library',group:'Tools'}];
        function App(){
          const [log,setLog]=useState([]),[query,setQuery]=useState(''),[options,setOptions]=useState(items);
          return <><CommandPalette options={options} label="Find action" onQueryChange={setQuery} onCommandSelect={value=>setLog(previous=>[...previous,value])}/><button onClick={()=>setOptions([{value:'new',label:'New document'}])}>Replace commands</button><output id="query">{query}</output><output id="log">{log.join(',')}</output></>;
        }
        window.__reactVersion=React.version; createRoot(document.getElementById('root')).render(<App/>);
      `,
    }, bundle: true, write: false, format: 'iife', platform: 'browser', target:'es2022', define: {'process.env.NODE_ENV':'"production"'},
  });
  const browser=await chromium.launch({channel:process.env.ASHARYU_BROWSER_CHANNEL});
  try{
    for (const [width,theme] of [[390,'light'],[1280,'dark']]){
      const page=await browser.newPage({viewport:{width,height:720},hasTouch:width<400});
      try{
        const errors=[];page.on('pageerror',e=>errors.push(e.message));
        await page.setContent('<div id="root"></div>');
        await page.evaluate(theme=>document.documentElement.setAttribute('data-theme',theme),theme);
        await page.addStyleTag({path:path('../../design-token/dist/index.css')});
        await page.addStyleTag({path:path('../dist/asharyu-design-web.css')});
        await page.addScriptTag({content:result.outputFiles[0].text});
    if(process.env.ASHARYU_REACT_MAJOR)assert.equal((await page.evaluate(()=>window.__reactVersion)).split('.')[0],process.env.ASHARYU_REACT_MAJOR);
        const input=page.getByRole('combobox',{name:'Find action'});
        await input.waitFor();
        await input.focus();
        const before=await input.elementHandle();
        await input.pressSequentially('draft');
        await page.waitForFunction(()=>document.querySelector('#query').textContent==='draft');
        assert.equal(await input.inputValue(),'draft');
        assert.ok(await before.evaluate(el=>el===document.activeElement));
        assert.equal(await page.getByRole('option').count(),2);
        const contrast=await input.evaluate(el=>{
          const root=el.closest('.ash-command'), selected=root.querySelector('[aria-selected="true"]');
          function luminance(color){const rgba=color.match(/[\d.]+/g).slice(0,3).map(v=>Number(v)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*rgba[0]+.7152*rgba[1]+.0722*rgba[2];}
          function ratio(el,bg){const fg=luminance(getComputedStyle(el).color), back=luminance(bg);return (Math.max(fg,back)+.05)/(Math.min(fg,back)+.05);}
          return [ratio(el,getComputedStyle(root).backgroundColor),ratio(selected,getComputedStyle(selected).backgroundColor)];
        });
        assert.ok(contrast.every(r=>r>=4.5),JSON.stringify(contrast));
        if(process.env.COMMAND_CAPTURE==='1') await page.locator('.ash-command').screenshot({path:join(tmpdir(),'asharyu-command-'+width+'-'+theme+'.png')});
        assert.equal(await page.getByRole('option',{name:'Publish draft'}).getAttribute('aria-disabled'),'true');
        await input.press('Enter');
        await page.waitForFunction(()=>document.querySelector('#log').textContent==='draft');
        assert.equal(await input.getAttribute('aria-expanded'),'false');
        await input.fill('search');
        await input.press('Escape');
        assert.equal(await input.getAttribute('aria-expanded'),'false');
        await input.press('ArrowDown');
        await input.press('Enter');
        await page.waitForFunction(()=>document.querySelector('#log').textContent==='draft,search');
        await page.getByRole('button',{name:'Replace commands'}).click();
        await input.fill('');
        await page.getByRole('option',{name:'New document'}).waitFor();
        await input.press('Enter');
        await page.waitForFunction(()=>document.querySelector('#log').textContent==='draft,search,new');
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        assert.deepEqual(errors,[]);
      }finally{await page.close();}
    }
  }finally{await browser.close();}
});

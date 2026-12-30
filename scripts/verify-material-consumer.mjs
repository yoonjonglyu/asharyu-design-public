import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,mkdirSync,symlinkSync,realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,basename} from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {installFreeBlocks} from './free-blocks.mjs';
// Browsers/bundlers serialize equivalent opaque sRGB colors as rgb() or
// color(srgb ...). Compare their actual eight-bit channels, not string spelling.
function colorKey(value){
 if(typeof value!=='string')return value;
 const match=value.match(/^color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)\)$/);
 if(match)return 'rgb('+match.slice(1).map(n=>Math.round(Number(n)*255)).join(', ')+')';
 return value;
}
const root=fileURLToPath(new URL('../',import.meta.url));
const work=mkdtempSync(join(tmpdir(),'asharyu-material-consumer-'));
const modules=join(work,'node_modules');mkdirSync(modules);
const standalone=process.argv.includes('--standalone');
const packed=process.env.ASHARYU_PACKED_CONSUMER;
if(standalone){
  assert.ok(packed,'Set ASHARYU_PACKED_CONSUMER to the installed registry consumer');
  for(const [name,version] of [['token','2.1.3'],['web','1.0.1'],['react','1.0.1']]){
    assert.equal(JSON.parse(readFileSync(join(packed,'node_modules','asharyu-design-'+name,'package.json'),'utf8')).version,version);
  }
}
const link=(name,path)=>symlinkSync(realpathSync(path),join(modules,name),'junction');
for(const [name,p] of [['asharyu-design-token','design-token'],['asharyu-design-react','react-components'],['asharyu-design-web','web']])link(name,packed?join(packed,"node_modules",name):join(root,'packages',p));
for(const name of ['react','react-dom'])link(name,packed?join(packed,'node_modules',name):join(root,'packages/docs/node_modules',name));
installFreeBlocks(work,['asharyu-design-token@2.1.3','asharyu-design-web@1.0.1','asharyu-design-react@1.0.1']);
const {build}=createRequire(new URL('../packages/design-token/package.json',import.meta.url))('esbuild');
const {chromium}=createRequire(new URL('../packages/web/package.json',import.meta.url))('playwright');
if(standalone){
  const {copyFileSync}=await import('node:fs');
  copyFileSync(join(root,'packages/docs/dist/themes/materials.css'),join(work,'materials.css'));
}
else if(packed)assert.deepEqual(readFileSync(join(modules,'asharyu-design-token/dist/themes.css')),readFileSync(join(root,'packages/docs/dist/themes/materials.css')));
const result=await build({stdin:{contents:"import 'asharyu-design-token/index.css'; import 'asharyu-design-react/styles.css'; import 'asharyu-design-web'; import '"+(standalone?"./materials.css":"asharyu-design-token/themes.css")+"'; import {createRoot} from 'react-dom/client'; import {StillHero} from './StillHero'; import {ClearPricing} from './ClearPricing'; createRoot(document.getElementById('root')).render(<><StillHero/><ClearPricing/></>);",loader:'tsx',resolveDir:work,sourcefile:'entry.tsx'},jsx:'automatic',bundle:true,write:false,format:'esm',outfile:join(work,'sample.js'),logLevel:'silent'});
const assets=new Map(result.outputFiles.map(f=>['/'+basename(f.path),Buffer.from(f.contents)]));
assert.ok(assets.has('/sample.css'));
assets.set('/',Buffer.from('<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="/sample.css"></head><body><main data-appearance="hanji" data-theme="light" id="scope"><ash-button>Web button</ash-button><div id="root"></div></main><script type="module" src="/sample.js"></script></body></html>'));
const browser=await chromium.launch({channel:process.env.ASHARYU_BROWSER_CHANNEL||'msedge',headless:true});
try{
  const page=await browser.newPage({viewport:{width:1100,height:800},reducedMotion:'reduce'});
  const errors=[],missing=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin!=='http://material-consumer.test')return route.abort();const b=assets.get(u.pathname);if(!b){missing.push(u.pathname);return route.abort();}return route.fulfill({body:b,contentType:u.pathname.endsWith('.js')?'text/javascript':u.pathname.endsWith('.css')?'text/css':'text/html'});});
  await page.goto('http://material-consumer.test/');
  await page.locator('#root section').first().waitFor();
  assert.equal(await page.evaluate(()=>!!customElements.get('ash-button')),true);
  // An optional report compares the installed registry files with measured
  // public gallery elements without importing gallery CSS or app components.
  if(process.env.ASHARYU_FREE_REFERENCE){
    const {results}=JSON.parse(readFileSync(process.env.ASHARYU_FREE_REFERENCE,'utf8'));
    const selected=results;
    assert.equal(selected.length,64);
    const mismatches=[];
    for(const {material,mode,key,width,public:reference} of selected){
      const actual=await page.evaluate(async({material,mode,key,width})=>{
        const scope=document.querySelector('#scope');
        if(material==='base')scope.removeAttribute('data-appearance');
        else scope.dataset.appearance=material;
        scope.dataset.theme=mode;
        const section=document.querySelectorAll('#root > section')[key==='still-hero'?0:1];
        section.style.width=width+'px';
        await document.fonts.ready;
        await new Promise(requestAnimationFrame);
        await Promise.all(document.getAnimations().filter(a=>a.effect.getTiming().iterations!==Infinity).map(a=>a.finished.catch(()=>{})));
        const data={height:Math.round(section.getBoundingClientRect().height),width:section.clientWidth,overflow:section.scrollWidth>section.clientWidth+1,text:section.innerText};
        for(const [role,selector] of Object.entries({title:'h1,h2',header:'header',button:'button',art:'div:has(>svg)',panel:'article',caption:'div:has(>svg) > span',svg:'svg'})){
          const el=section.querySelector(selector);
          if(!el)continue;
          const cs=getComputedStyle(el);
          data[role]={bg:cs.backgroundColor,color:cs.color,radius:cs.borderRadius,padding:cs.padding,font:cs.fontFamily,size:cs.fontSize,visibility:cs.visibility};
        }
        return data;
      },{material,mode,key,width});
      for(const [role,value] of Object.entries(actual)){
        if(typeof value==='object'){
          for(const [field,v] of Object.entries(value))if((['bg','color','border'].includes(field)?colorKey(v):v)!==(['bg','color','border'].includes(field)?colorKey(reference[role]?.[field]):reference[role]?.[field]))mismatches.push([material,mode,key,width,role,field,v,reference[role]?.[field]]);
        }else if(value!==reference[role])mismatches.push([material,mode,key,width,role,value,reference[role]]);
      }
    }
    if(mismatches.length)console.log(JSON.stringify([...new Map(mismatches.map(m=>[m[4]+m[5],m])).values()].slice(-9)));
    assert.equal(mismatches.length,0,'Installed block drift');
    console.log('Installed gallery comparisons:',selected.length);
  }
  const brands=['hanji','celadon','najeon','moonlit-ink','dancheong','maehwa','lotus'];
  const profiles=[];
  // Wait for all material controls and panels, not just artwork visibility:
  // lazy CSS and browser frame processing can leave a prior radius visible.
  const panelRadii={'hanji':'4px','celadon':'32px','najeon':'0px','moonlit-ink':'0px','dancheong':'4px','maehwa':'4px 32px','lotus':'32px 32px 4px 4px'};
  for(const mode of ['light','dark']){
    for(const brand of brands){
      await page.locator('#scope').evaluate((el,v)=>{el.dataset.appearance=v.brand;el.dataset.theme=v.mode;},{brand,mode});
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      await page.waitForFunction(expected=>getComputedStyle(document.querySelector("#root section div > svg")).visibility===expected,brand==="hanji"?"visible":"hidden",{timeout:3000});
      await page.waitForFunction(expected=>getComputedStyle(document.querySelector('#root article')).borderRadius===expected,panelRadii[brand],{timeout:3000});
      const data=await page.locator('#root').evaluate(async el=>{
        const art=el.querySelector('section div:has(>svg)'),svg=art.querySelector('svg');
        const btn=el.querySelector('.ash-btn'),web=el.parentElement.querySelector('ash-button .ash-btn');
        const card=el.querySelector('article');
        const bg=getComputedStyle(art).backgroundImage;
        const urls=[...bg.matchAll(/url\("([^"]+)"\)/g)].map(m=>m[1]);
        const decoded=await Promise.all(urls.map(src=>{const im=new Image();im.src=src;return im.decode().then(()=>true,()=>false);}));
        return {scope:el.parentElement.dataset.appearance,scopeVar:getComputedStyle(el.parentElement).getPropertyValue('--asharyu-material-hero-svg'),var:getComputedStyle(art).getPropertyValue('--asharyu-material-hero-svg'),artClass:art.className,svg:getComputedStyle(svg).visibility,artRadius:getComputedStyle(art).borderRadius,radius:getComputedStyle(btn).borderRadius,card:getComputedStyle(card).borderRadius,webRadius:web?getComputedStyle(web).borderRadius:null,decoded};
      });
      const usesArt=brand!=='hanji';
      assert.equal(data.svg,usesArt?'hidden':'visible',brand+' art visibility');
      assert.equal(data.decoded.length,usesArt?1:0);
      assert.ok(data.decoded.every(Boolean),brand+' artwork');
      assert.equal(data.webRadius,data.radius,brand+' React/Web radius parity');
      assert.equal(data.card,panelRadii[brand],brand+' stable panel radius');
      profiles.push({brand,mode,...data});
    }
  }
  const rows=profiles.filter(x=>x.mode==='light');
  assert.equal(rows.find(x=>x.brand==='hanji').radius,'4px');
  assert.equal(rows.find(x=>x.brand==='celadon').radius,'12px');
  assert.equal(rows.find(x=>x.brand==='najeon').radius,'0px');
  await page.getByRole('button',{name:'Monthly',exact:true}).click();
  await page.getByText('$12',{exact:true}).waitFor();
  assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);
  console.log(JSON.stringify({consumer:standalone?'Pinned registry packages + standalone CSS':packed?'Installed tarballs + registry files':'Isolated copy of registry sources + local package builds (no documentation CSS)',passed:profiles.length,blocks:2,webReactParity:true,artworkDecoded:true,profiles:rows.map(x=>({brand:x.brand,art:x.svg,radius:x.radius,card:x.card}))},null,2));
}finally{await browser.close();}

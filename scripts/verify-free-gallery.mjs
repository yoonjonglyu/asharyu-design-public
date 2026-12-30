import assert from 'node:assert/strict';
import { readFileSync, readdirSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const {chromium}=createRequire(new URL('../packages/web/package.json',import.meta.url))('playwright');
const dist=fileURLToPath(new URL('../packages/docs/dist/',import.meta.url));
import {createServer} from 'node:http';
// Chromium can bypass intercepted requests when following <a download>.
// Serve only the three public artifacts on an ephemeral loopback port.
const downloads=new Set(['/registry/still-hero.json','/registry/clear-pricing.json','/themes/materials.css']);
const server=createServer((req,res)=>{
  if(!downloads.has(req.url)){res.writeHead(404);res.end();return;}
  res.setHeader('Content-Type',req.url.endsWith('.css')?'text/css':'application/json');
  res.end(readFileSync(join(dist,req.url.slice(1))));
});
const browser=await chromium.launch({channel:process.env.ASHARYU_BROWSER_CHANNEL});
const screenshots=process.argv.includes('--screenshots')?mkdtempSync(join(tmpdir(),'asharyu-free-gallery-')):null;
try {
  await new Promise((resolve,reject)=>server.once('error',reject).listen(0,'127.0.0.1',resolve));
  const origin='http://127.0.0.1:'+server.address().port;
  assert.deepEqual(readFileSync(join(dist,'blocks/index.html')),readFileSync(join(dist,'index.html')));
  assert.deepEqual(readFileSync(join(dist,'ai-command/index.html')),readFileSync(join(dist,'index.html')));
  assert.deepEqual(readdirSync(join(dist,'registry')).sort(),['clear-pricing.json','llms.txt','registry.json','still-hero.json']);
  const context=await browser.newContext({reducedMotion:'reduce',viewport:{width:1440,height:900},permissions:['clipboard-read','clipboard-write']});
  const page=await context.newPage();page.setDefaultTimeout(15000);
  const errors=[];let external=0;page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin){external++;return route.abort();}
    if(downloads.has(url.pathname))return route.continue();
    const file=route.request().isNavigationRequest()&&!url.pathname.startsWith('/registry/')&&!url.pathname.startsWith('/themes/')?(url.pathname.startsWith('/blocks')?'blocks/index.html':url.pathname.startsWith('/ai-command')?'ai-command/index.html':'index.html'):url.pathname.slice(1);
    if(!/^[\w./-]+$/.test(file)||file.includes('..'))return route.abort();
    return route.fulfill({path:join(dist,file)});
  });
  async function checkDownload(link,file){
    const [download]=await Promise.all([page.waitForEvent('download'),link.click()]);
    const bytes=readFileSync(await download.path());
    assert.deepEqual(bytes,readFileSync(join(dist,file)),file+' download differs from production build');
    if(file.startsWith('registry/'))assert.deepEqual(bytes,readFileSync(join(dist,'../public',file)));
    await download.delete();
  }
  const palettes=['hanji','celadon','najeon','moonlit-ink','dancheong','maehwa','lotus'];
  const samples=[
    ['en','Space for what you create.','Make space for what matters.','Monthly'],
    ['ko','당신의 창작을 위한 여백.','소중한 것에 여백을.','월간'],
    ['zh-TW','為你的創作留白。','為重要的事留白。','月繳'],
    ['ja','あなたの創作に、余白を。','大切なことに、余白を。','月額'],
  ];
  let checked=0;
  for(const [lang,title,hero,monthly] of samples){
    await page.goto(origin+'/blocks/?lang='+lang);await page.locator('.free-gallery').waitFor();
    await page.waitForFunction(lang=>document.documentElement.lang===lang,lang);
    assert.equal(await page.locator('.free-gallery-hero h1').innerText(),title);
    assert.equal(await page.locator('.gallery-canvas h1').innerText(),hero);
    await page.locator('.material-select select').selectOption('base');
    assert.equal(await page.locator('html').getAttribute('data-appearance'),null);
    assert.equal(await page.locator('.gallery-canvas').getAttribute('data-palette'),'base');
    assert.equal(await page.locator('html').evaluate(el=>getComputedStyle(el).getPropertyValue('--asharyu-material-panel-radius').trim()),'');
    await page.reload();await page.locator('.gallery-canvas').waitFor();
    assert.equal(await page.locator('.material-select select').inputValue(),'base');

    for(const width of [1440,390]){
      await page.setViewportSize({width,height:900});
      for(const mode of ['light','dark']){
        await page.locator('.gallery-controls fieldset').nth(0).locator('button').nth(mode==='light'?0:1).click();
        await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);
        await page.locator('.material-select select').selectOption('lotus');
        assert.equal(await page.locator('.gallery-canvas').getAttribute('data-palette'),'lotus');
        const colors=new Set();
        for(const palette of palettes){
          await page.locator('.material-options button').filter({has:page.locator('[data-theme-swatch="'+palette+'"]')}).click();
          const canvas=page.locator('.gallery-canvas');
          assert.equal(await canvas.getAttribute('data-palette'),palette);
          assert.equal(await page.locator('html').getAttribute('data-appearance'),palette);
          assert.equal(await page.locator('.material-select select').inputValue(),palette);
          colors.add(await canvas.evaluate(el=>getComputedStyle(el.querySelector('.ash-btn')).backgroundColor));
          await page.locator('.gallery-controls fieldset').nth(2).locator('button').nth(1).click();
          assert.ok(await canvas.evaluate(el=>el.getBoundingClientRect().width<=391));
          assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),lang+' '+width+' '+mode+' '+palette);
          const contrast=await canvas.evaluate(el=>{const b=el.querySelector('.ash-btn'),s=getComputedStyle(b);const sample=document.createElement('canvas');sample.width=sample.height=1;const ctx=sample.getContext('2d');const parse=v=>{ctx.clearRect(0,0,1,1);ctx.fillStyle=v;ctx.fillRect(0,0,1,1);return Array.from(ctx.getImageData(0,0,1,1).data).slice(0,3)};const luminance=a=>a.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((x,v,i)=>x+v*[.2126,.7152,.0722][i],0);const a=luminance(parse(s.color)),c=luminance(parse(s.backgroundColor));return (Math.max(a,c)+.05)/(Math.min(a,c)+.05);});
          assert.ok(contrast>=4.5,'button contrast '+palette+' '+mode+' '+contrast);
          if(screenshots&&lang==='ko'&&width===1440&&mode==='dark')await page.screenshot({path:join(screenshots,palette+'-dark.png'),fullPage:true});
          checked++;
        }
        assert.equal(colors.size,7,'material theme colors must actually differ');
        await page.locator('.material-options button').filter({has:page.locator('[data-theme-swatch="base"]')}).click();
        assert.equal(await page.locator('html').getAttribute('data-appearance'),null);
        assert.equal(await page.locator('.material-select select').inputValue(),'base');
        assert.equal(await page.locator('.gallery-canvas').getAttribute('data-palette'),'base');
        assert.equal(await page.locator('.gallery-canvas').evaluate(el=>getComputedStyle(el).getPropertyValue('--asharyu-material-panel-radius').trim()),'');
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        // Leave material selection unchanged for existing navigation persistence checks.
        await page.locator('.material-select select').selectOption('lotus');
        await page.locator('.gallery-controls fieldset').nth(2).locator('button').nth(0).click();
      }
    }
    if(lang==='en'){
      await checkDownload(page.locator('.gallery-download a'),'registry/still-hero.json');
      await checkDownload(page.locator('.gallery-install-links a[download]'),'themes/materials.css');
    }
    await page.locator('.gallery-canvas button').click();
    assert.ok((await page.locator('.gallery-action-status').innerText()).length>0);
    await page.locator('.gallery-item').nth(1).click();
    await page.getByRole('button',{name:monthly,exact:true}).click();
    assert.equal(await page.getByRole('button',{name:monthly,exact:true}).getAttribute('aria-pressed'),'true');
    await page.locator('.gallery-canvas .ash-btn').last().click();
    assert.ok((await page.locator('.gallery-action-status').innerText()).length>0);
    assert.equal(await page.locator('.gallery-download a').getAttribute('href'),'/registry/clear-pricing.json');
    if(lang==='en')await checkDownload(page.locator('.gallery-download a'),'registry/clear-pricing.json');
    await page.locator('.material-options button:has([data-theme-swatch="celadon"])').click();
    await page.locator('.gallery-download button').click();
    const clip=await page.evaluate(()=>navigator.clipboard.readText());
    assert.ok(clip.includes('data-appearance="celadon"')&&clip.includes('themes/materials.css'));
    assert.ok(clip.includes('https://docs.ryuislabs.com/registry/clear-pricing.json'));
    if(screenshots)await page.screenshot({path:join(screenshots,lang+'-pricing-mobile.png'),fullPage:true});
  }
  await page.goto(origin+'/');await page.locator('main a[href="/blocks/"]').first().waitFor();
  assert.equal(await page.locator('html').getAttribute('data-appearance'),'celadon');
  await page.locator('.material-select select').selectOption('najeon');
  await page.goto(origin+'/docs');await page.locator('#component-catalog').waitFor();
  assert.equal(await page.locator('html').getAttribute('data-appearance'),'najeon');
  let teaserChecks=0;
  for(const lang of ['en','ko','ja','zh-TW']){
    await page.goto(origin+'/ai-command/?lang='+lang);await page.locator('.command-showcase').waitFor();await page.waitForFunction(l=>document.documentElement.lang===l,lang);
    assert.equal(await page.locator('.product-nav a[aria-current=page]').getAttribute('href'),'/ai-command/');
    assert.equal(await page.locator('.command-categories article').count(),4);
    assert.equal(await page.locator('.command-showcase button,.command-showcase input,.command-showcase a[download]').count(),0);
    assert.equal(await page.locator('.command-notice a').getAttribute('href'),'/blocks/');
    for(const width of [1440,390]){await page.setViewportSize({width,height:900});for(const mode of ['light','dark']){await page.evaluate(mode=>{localStorage.setItem('asharyu-theme',mode)},mode);await page.reload();await page.locator('.command-showcase').waitFor();await page.waitForFunction(mode=>document.documentElement.dataset.theme===mode,mode);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));teaserChecks++;}}
    if(screenshots&&lang==='ko')await page.screenshot({path:join(screenshots,'ai-command-ko-mobile.png'),fullPage:true});
  }
  console.log('AI Command public teaser:',teaserChecks,'language/mode/width combinations, no purchase/download controls.');
  assert.equal(errors.length,0,errors.join('\n'));
  assert.equal(external,0,'unexpected external dependencies');
  console.log('Free gallery production checks passed:',checked,'language/mode/palette/width combinations; source and interactions verified.',screenshots||'');
} finally { server.close();await browser.close(); }
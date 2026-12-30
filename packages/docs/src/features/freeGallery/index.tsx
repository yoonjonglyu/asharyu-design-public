import {proCopy} from '../aiCommand/copy';
import { themes, themeCopy, BrandTheme } from '../../appearance/themes';
import React, { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { galleryCopy } from './copy';
import { StillHero } from './generated/StillHero';
import { ClearPricing } from './generated/ClearPricing';
import './gallery.css';

type Mode = 'light' | 'dark';
type Block = 'still-hero'|'clear-pricing';

export function FreeGallery() {
 const {lang}=useI18n(); const c=galleryCopy[lang];
 const materialInstall = {
   en:{download:'Download material CSS',help:'Use the exact shared material CSS after the base tokens and component stylesheet. Choose a material and light/dark mode on your HTML or a containing element. Omit data-appearance to retain the original component design.'},
   ko:{download:'소재 테마 CSS 다운로드',help:'기본 토큰과 컴포넌트 CSS 다음에 소재 CSS를 불러오세요. 무료 블록을 감싼 요소에 아래 속성을 지정합니다. 기본 디자인은 소재 CSS 없이 사용할 수 있습니다.'},
   ja:{download:'素材テーマ CSS をダウンロード',help:'基本トークンとコンポーネントの CSS の後に素材 CSS を読み込み、ブロックを囲む要素に以下の属性を設定します。オリジナルでは素材 CSS は不要です。'},
   'zh-TW':{download:'下載材質主題 CSS',help:'請在基礎權杖和元件 CSS 後載入材質 CSS，並將以下屬性套用至包住區塊的元素。原始樣式不需材質 CSS。'}
 }[lang];
 const {theme,setTheme}=useOutletContext<{theme:Mode;setTheme:(mode:Mode)=>void}>();
 const blockThemes=themes.filter(t=>['base','hanji','celadon','najeon','moonlit-ink'].includes(t.id));
 const [brand,setBrand]=useState<BrandTheme>('base');
 const summary={
   en:'Choose a finish for the two free blocks. Your documentation theme stays the same.',
   ko:'무료 블록 두 개에 적용할 소재를 선택하세요. 문서 테마는 그대로 유지됩니다.',
   ja:'無料ブロック用の素材を選びます。ドキュメントのテーマは変わりません。',
   'zh-TW':'為兩個免費區塊選擇材質。文件主題將維持不變。'
 }[lang];
 const attributes=(brand==='base'?'':' data-appearance="'+brand+'"')+' data-theme="'+theme+'"';
 const example=(brand==='base'?'':'<link rel="stylesheet" href="https://docs.ryuislabs.com/themes/materials.css">\n')+'<div'+attributes+'></div>';
 const [canvas,setCanvas]=useState<'desktop'|'mobile'>('desktop');
 const [block,setBlock]=useState<Block>('still-hero');
 const [action,setAction]=useState('');
 const [copyState,setCopyState]=useState('');
 const items=[{id:'still-hero' as const,name:c.heroName,desc:c.heroDesc},{id:'clear-pricing' as const,name:c.pricingName,desc:c.pricingDesc}];
 const selected=items.find(item=>item.id===block)!;
 const url=`https://docs.ryuislabs.com/registry/${block}.json`;
 const prompt=`${c.instruction}\n${url}\nhttps://docs.ryuislabs.com/registry/llms.txt\n${example}`;
 const copyPrompt=async()=>{try{await navigator.clipboard.writeText(prompt);setCopyState(c.copied);}catch{setCopyState(c.copyError);}};
 const setSelected=(id:Block)=>{setBlock(id);setAction('');setCopyState('');};
 return <div className="free-gallery">
   <header className="free-gallery-hero"><div className="gallery-intro">
     <span className="gallery-kicker">{c.introTag}</span>
     <h1>{c.title}</h1><p>{c.intro}</p>
     <div className="gallery-intro-actions"><a className="gallery-primary" href="#live-demo">{c.live} ↓</a><Link className="gallery-secondary" to="/docs">{c.guides} ↗</Link><Link className="gallery-secondary" to="/ai-command/">AI Command · {proCopy[lang].soon} ↗</Link></div>
   </div><div className="gallery-ink-art" aria-hidden="true">
       <svg viewBox="0 0 520 300" preserveAspectRatio="xMidYMid slice">
         <defs>
           <linearGradient id="gallery-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--brand-washed)"/><stop offset="1" stopColor="var(--brand-accent)"/></linearGradient>
           <linearGradient id="gallery-ridge" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--brand-accent)"/><stop offset="1" stopColor="var(--brand-ink)"/></linearGradient>
           <radialGradient id="gallery-moon"><stop stopColor="var(--asharyu-color-raw-yang-2)"/><stop offset="1" stopColor="var(--asharyu-color-raw-earth-1)"/></radialGradient>
           <linearGradient id="gallery-mist"><stop stopColor="var(--asharyu-color-raw-yang-3)" stopOpacity="0"/><stop offset=".5" stopColor="var(--asharyu-color-raw-yang-3)" stopOpacity=".55"/><stop offset="1" stopColor="var(--asharyu-color-raw-yang-3)" stopOpacity="0"/></linearGradient>
         </defs>
         <rect width="520" height="300" fill="url(#gallery-sky)"/>
         <circle cx="390" cy="70" r="46" fill="url(#gallery-moon)" opacity=".85"/>
         <path d="M0 191 38 134 56 151 91 90 126 137 154 108 197 164 233 116 269 62 300 125 336 102 366 143 406 109 448 173 480 127 520 167V300H0Z" fill="var(--brand-ornament)" opacity=".45"/>
         <path d="M0 225 32 165 65 181 102 126 139 180 176 151 212 198 255 141 285 158 330 114 372 176 403 154 451 202 485 158 520 190V300H0Z" fill="url(#gallery-ridge)" opacity=".76"/>
         <path d="M0 210Q84 198 158 225T332 224 520 206V240Q410 226 332 246T0 238Z" fill="url(#gallery-mist)" opacity=".8"/>
         <path d="M0 270 64 217 109 243 157 202 206 256 257 229 300 266 354 224 397 255 453 203 520 254V300H0Z" fill="var(--asharyu-color-raw-water-3)"/>
         <g stroke="var(--asharyu-color-raw-water-4)" fill="none" strokeLinecap="round"><path d="M28 300Q38 232 14 181Q47 201 43 243M43 225Q62 195 96 195M40 238Q20 211 0 214" strokeWidth="4"/><path d="M8 183Q24 176 34 184M60 195Q88 184 104 195M0 213Q12 205 28 211" strokeWidth="7"/></g>
         <g fill="none" stroke="var(--asharyu-color-raw-yang-3)" strokeLinecap="round" strokeWidth="1.7"><path d="M286 71q9-8 17 0 8-8 17 0"/><path d="M310 49q6-6 12 0 6-6 12 0"/></g>
         <path d="M166 280Q288 257 434 279" stroke="var(--asharyu-color-raw-yang-3)" strokeOpacity=".3" fill="none"/>
       </svg><span>雅使流</span>
     </div></header>
   <section aria-label={c.collection} className="gallery-collection"><div className="gallery-section-heading"><h2>{c.collection}</h2><span>{c.free}</span></div>
     <div className="gallery-items">{items.map((item,index)=><button type="button" key={item.id} onClick={()=>setSelected(item.id)} aria-pressed={block===item.id} className="gallery-item"><span className="gallery-item-no">{(index<9?'0':'')+(index+1)}</span><span><strong>{item.name}</strong><small>{item.desc}</small></span><span aria-hidden="true">↗</span></button>)}</div>
   </section>
   <section className="gallery-exhibition" id="live-demo" aria-label={c.live}>
     <div className="gallery-section-heading"><h2>{selected.name}</h2><span className="gallery-live"><span aria-hidden="true">●</span> {c.live}</span></div>
     <div className="material-overview"><p>{summary}</p></div><div className="gallery-controls" aria-label={c.preview}>
       <fieldset><legend>{c.mode}</legend><button type="button" aria-pressed={theme==='light'} onClick={()=>setTheme('light')}>{c.light}</button><button type="button" aria-pressed={theme==='dark'} onClick={()=>setTheme('dark')}>{c.dark}</button></fieldset>
       <fieldset className="material-options"><legend>{themeCopy[lang].title}</legend>{blockThemes.map(item=><button type="button" key={item.id} aria-pressed={brand===item.id} onClick={()=>{setBrand(item.id);setCopyState('')}}><span className="material-swatch" data-theme-swatch={item.id} aria-hidden="true"/><span><strong>{item.name[lang]}</strong><small>{item.description[lang]}</small></span></button>)}</fieldset>
       <fieldset><legend>{c.size}</legend><button type="button" aria-pressed={canvas==='desktop'} onClick={()=>setCanvas('desktop')}>{c.desktop}</button><button type="button" aria-pressed={canvas==='mobile'} onClick={()=>setCanvas('mobile')}>{c.mobile}</button></fieldset>
     </div>
     <div className="gallery-stage"><div className={`gallery-canvas ${canvas}`} data-palette={brand} data-theme={theme} data-appearance={brand==='base'?undefined:brand} data-appearance-reset={brand==='base'?true:undefined}>
       {block==='still-hero'?<StillHero title={c.heroTitle} description={c.heroDescription} copy={c.heroCopy} onExplore={()=>setAction(c.openDemo)}/>:
        <ClearPricing locale={lang} copy={c.pricingCopy} plans={[{id:'essential',title:c.plan1,monthly:0,yearly:0,description:c.plan1desc,features:c.features1},{id:'studio',title:c.plan2,monthly:12,yearly:120,description:c.plan2desc,features:c.features2,featured:true}]} onSelect={(id,billing)=>setAction(`${c.exampleSelection}: ${id==='studio'?c.plan2:c.plan1} · ${billing==='monthly'?c.pricingCopy.monthly:c.pricingCopy.yearly}`)}/>}
     </div></div>
     <p className="gallery-action-status" role="status">{action}</p>
     <div className="gallery-download"><a className="gallery-primary" href={`/registry/${block}.json`} download>{c.download} ↓</a><button className="gallery-secondary" type="button" onClick={()=>void copyPrompt()}>{c.agent}</button><span role="status">{copyState}</span></div>
   </section>
   <section className="gallery-install"><h2>{c.install}</h2><p>{c.instruction}</p><pre tabIndex={0}>{prompt}</pre>
     <p>{materialInstall.help}</p><pre tabIndex={0}>{example}</pre><div className="gallery-install-links"><a href="/themes/materials.css" download="asharyu-material-themes.css">{materialInstall.download} ↓</a><a href="/registry/registry.json">{c.code} ↗</a><a href="/registry/llms.txt">{c.guides} ↗</a></div>
   </section>
 </div>;
}

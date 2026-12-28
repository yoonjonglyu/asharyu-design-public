import React from 'react';
import {Link} from 'react-router-dom';
import {useI18n} from '../../i18n/I18nContext';
import {DocIcon} from '../../components/common/DocIcon';
import {proCopy} from './copy';
import './showcase.css';
export function AiCommand(){
const {lang}=useI18n();const c=proCopy[lang];const icons=['surface','flow','integration','data-chart'];
return <div className="command-showcase">
<header className="command-hero">
 <div className="command-hero-type"><span className="command-kicker">{c.eyebrow}</span><div className="command-wordmark">AI <span>COMMAND</span><small>PRO</small></div><h1>{c.title}</h1><p>{c.intro}</p><span className="command-soon"><i aria-hidden="true"/>{c.soon}</span></div>
 <div className="command-emblem" aria-hidden="true">
  <svg viewBox="0 0 300 300" fill="none"><circle cx="150" cy="150" r="125" stroke="currentColor" opacity=".22"/><circle cx="150" cy="150" r="108" stroke="currentColor" opacity=".45"/><circle cx="150" cy="150" r="77" stroke="currentColor" opacity=".3" strokeDasharray="2 8"/><path d="M150 23 277 150 150 277 23 150Z" stroke="currentColor" opacity=".42"/><path d="M150 57c13 40 35 73 93 93-58 20-80 53-93 93-13-40-35-73-93-93 58-20 80-53 93-93Z" stroke="currentColor" strokeWidth="1.2"/><path d="M150 93 207 150 150 207 93 150Z" stroke="currentColor" strokeWidth="2"/><circle cx="150" cy="150" r="14" fill="currentColor" opacity=".9"/><path d="M150 0v23M150 277v23M0 150h23M277 150h23" stroke="currentColor"/><path d="M150 42 153 50 150 58 147 50Z M250 150l8-3 8 3-8 3Z M150 242l3 8-3 8-3-8Z M42 150l8-3 8 3-8 3Z" fill="currentColor"/></svg><span>雅 · 令</span>
 </div></header>
 <section className="command-collection" aria-labelledby="command-collection-title"><div className="command-row"><h2 id="command-collection-title">{c.collection}</h2><span className="command-kicker">04 / EDITORIAL</span></div><div className="command-categories">{c.category.map(([name,desc],i)=><article key={i}><div className="command-card-top"><DocIcon name={icons[i]} size={26}/><span>0{i+1}</span></div><h3>{name}</h3><p>{desc}</p><span className="command-card-status">{c.soon}</span></article>)}</div></section>
 <footer className="command-notice"><p role="status">{c.hint}</p><Link to="/blocks/">{c.freeLink} ↗</Link></footer>
</div>;
}

import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import styled from '@emotion/styled';
import {useI18n} from '../../i18n/I18nContext';
import {DocIcon} from '../../components/common/DocIcon';
import {getComponentGroups} from './componentGroups';
const copy={en:['Explore components','Search components','No matching components.'],ko:['컴포넌트 둘러보기','컴포넌트 검색','일치하는 컴포넌트가 없습니다.'],ja:['コンポーネント一覧','コンポーネントを検索','該当するコンポーネントがありません。'],'zh-TW':['探索元件','搜尋元件','找不到相符的元件。']};
const Shell=styled.section`
margin:0 0 var(--asharyu-spacing-vast);scroll-margin-top:24px;
& h2{font:600 clamp(1.5rem,3vw,2.25rem) var(--asharyu-font-family-serif);margin:0 0 20px;}
& .catalog-search{display:flex;align-items:center;gap:12px;width:min(100%,380px);padding:12px 16px;border:1px solid var(--asharyu-color-semantic-border-primary);border-radius:var(--asharyu-radius-gentle);box-sizing:border-box;margin-bottom:24px;}
& input{width:100%;background:transparent;color:inherit;border:0;outline:none;font:inherit;}
& .catalog-search:focus-within{outline:2px solid var(--asharyu-color-semantic-text);outline-offset:2px;}
& .catalog-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;}
& article{min-width:0;border:1px solid var(--asharyu-color-semantic-border-primary);padding:20px;border-radius:var(--asharyu-radius-gentle);}
& h3{display:flex;justify-content:space-between;gap:10px;align-items:start;font:600 1.12rem var(--asharyu-font-family-serif);margin:0 0 14px;}
& h3 small{font:400 .75rem var(--asharyu-font-family-mono);opacity:.7;}
& .catalog-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:5px;}
& a{display:flex;align-items:center;gap:9px;padding:8px;border-radius:var(--asharyu-radius-delicate);color:var(--asharyu-color-semantic-text);text-decoration:none;font-size:var(--asharyu-font-semantic-body2);min-width:0;overflow-wrap:anywhere;}
& a:hover,& a:focus-visible{background:color-mix(in srgb,currentColor 7%,transparent);outline:1px solid currentColor;outline-offset:-1px;}
@media(max-width:760px){& .catalog-grid{grid-template-columns:1fr;}& article{padding:16px;}}
`;
export function ComponentIndex(){const {lang,t}=useI18n();const c=copy[lang];const [query,setQuery]=useState('');const groups=getComponentGroups(lang,t).map(group=>({...group,items:group.items.filter(item=>(item.name+' '+item.path).toLowerCase().includes(query.trim().toLowerCase()))})).filter(group=>group.items.length);return <Shell id="component-catalog" aria-labelledby="component-catalog-heading"><h2 id="component-catalog-heading">{c[0]}</h2><label className="catalog-search"><DocIcon name="command-palette"/><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={c[1]} aria-label={c[1]}/></label><div className="catalog-grid">{groups.map(group=><article key={group.id}><h3>{group.label}<small>{(group.items.length<10?'0':'')+group.items.length}</small></h3><div className="catalog-links">{group.items.map(item=><Link to={item.path} key={item.path}><DocIcon name={item.path.split('/').pop()!}/>{item.name}</Link>)}</div></article>)}</div>{!groups.length&&<p role="status">{c[2]}</p>}</Shell>}
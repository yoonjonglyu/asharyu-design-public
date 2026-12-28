import React, { useState } from 'react';
import styled from '@emotion/styled';
import { CommandPalette, type CommandOption } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const commandPaletteCopy = {
  en:{title:'Command Palette',intro:'Find and run host-owned actions using an accessible, searchable combobox.',label:'Find an action',files:'Files',tools:'Tools',open:'Open draft',export:'Export draft',locked:'Publish (disabled)',search:'Search library',demo:'Try typing, using the arrow keys and pressing Enter. Escape closes the list.',none:'No matching actions',query:'Query',chosen:'Selected action',waiting:'No action selected',contract:'The component emits an action value. Your application decides what it means. No global shortcuts or automatic side effects.'},
  ko:{title:'커맨드 팔레트',intro:'접근성을 갖춘 검색 콤보박스로 호스트의 작업을 찾아 선택합니다.',label:'작업 검색',files:'파일',tools:'도구',open:'초안 열기',export:'초안 내보내기',locked:'발행 (비활성)',search:'라이브러리 검색',demo:'검색어를 입력하고 방향키와 Enter를 사용해 보세요. Escape로 목록을 닫습니다.',none:'일치하는 작업 없음',query:'검색어',chosen:'선택한 작업',waiting:'선택된 작업 없음',contract:'컴포넌트는 작업 값을 전달하며 실제 동작은 애플리케이션이 결정합니다. 전역 단축키나 자동 부작용이 없습니다.'},
  'zh-TW':{title:'命令面板',intro:'使用可搜尋且無障礙的組合方塊選取由應用程式提供的操作。',label:'尋找操作',files:'檔案',tools:'工具',open:'開啟草稿',export:'匯出草稿',locked:'發佈（停用）',search:'搜尋資料庫',demo:'輸入文字並使用方向鍵與 Enter。按 Escape 關閉清單。',none:'找不到符合的操作',query:'搜尋內容',chosen:'選取的操作',waiting:'尚未選取操作',contract:'元件只傳遞操作值，由應用程式決定實際行為。不會設定全域快速鍵或自動執行操作。'},
  ja:{title:'コマンドパレット',intro:'検索可能でアクセシブルなコンボボックスから、アプリケーションの操作を選択できます。',label:'操作を検索',files:'ファイル',tools:'ツール',open:'下書きを開く',export:'下書きをエクスポート',locked:'公開（無効）',search:'ライブラリを検索',demo:'文字入力と方向キー、Enter をお試しください。Escape で一覧を閉じます。',none:'一致する操作がありません',query:'検索語',chosen:'選択した操作',waiting:'操作は未選択です',contract:'コンポーネントは操作の値だけを通知し、実際の処理はアプリケーションが決定します。グローバルショートカットや自動処理はありません。'}
};
const Page=styled.div`
  max-width:1040px;margin:0 auto;color:var(--asharyu-color-semantic-text);font-family:var(--asharyu-font-family-sans);padding-bottom:var(--asharyu-spacing-vast);
  h1,h2{font-family:var(--asharyu-font-family-serif);}
  h1{font-size:var(--asharyu-font-semantic-h1);}
  h2{font-size:var(--asharyu-font-semantic-h2);}
  p{line-height:var(--asharyu-font-line-height-relaxed);}
  section{margin-block:var(--asharyu-spacing-vast);}
  .demo{padding:var(--asharyu-spacing-base);border:var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-border-primary);background:var(--asharyu-color-semantic-background);border-radius:var(--asharyu-radius-gentle);}
  .demo ash-command-palette{max-width:34rem;}
  dl{display:flex;flex-wrap:wrap;gap:var(--asharyu-spacing-base);margin-top:var(--asharyu-spacing-void);}
  dt{font-weight:600;}dd{margin:0;}
`;
const reactCode=`import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { CommandPalette } from 'asharyu-design-react';

<CommandPalette label="Find an action"
  options={[{value:'draft', label:'Open draft', group:'Files'}]}
  onCommandSelect={value => openKnownAction(value)}
/>`;
const webCode=`import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-web';

const palette = document.createElement('ash-command-palette');
palette.setProps({ options: [{value:'draft',label:'Open draft'}] });
palette.addEventListener('command-select', event => openKnownAction(event.detail));
document.body.append(palette);`;
const specCode=`import { CommandPaletteSpec } from 'asharyu-design-web';
// ComponentSpec provides the shared defaults, state and render contract.
// Use the Web custom element or the React adapter for real interaction.
console.log(CommandPaletteSpec.name); // ash-command-palette`;
export default function CommandPaletteContents(){
  const {lang,t}=useI18n(), c=commandPaletteCopy[lang];
  const [query,setQuery]=useState(''),[action,setAction]=useState('');
  const options=React.useMemo<CommandOption[]>(()=>[
    {value:'open-draft',label:c.open,group:c.files,keywords:['draft']},
    {value:'export-draft',label:c.export,group:c.files},
    {value:'publish',label:c.locked,group:c.files,disabled:true},
    {value:'search-library',label:c.search,group:c.tools},
  ],[c]);
  return <Page>
    <header><p>ASHARYU / WEB SPEC</p><h1>{c.title}</h1><p>{c.intro}</p></header>
    <section><h2>{t.componentShowcase.sectionVariants}</h2><p>{c.demo}</p><div className="demo">
      <CommandPalette options={options} label={c.label} emptyText={c.none} onQueryChange={setQuery} onCommandSelect={setAction}/>
      <dl><div><dt>{c.query}</dt><dd>{query || '—'}</dd></div><div><dt>{c.chosen}</dt><dd role="status">{options.find(o=>o.value===action)?.label || c.waiting}</dd></div></dl>
    </div><p>{c.contract}</p></section>
    <section><h2>{t.componentShowcase.sectionCode}</h2><SpecCodeTabs componentName="CommandPalette" reactCode={reactCode} webComponentCode={webCode} specCode={specCode}/></section>
    <section><h2>{t.componentShowcase.sectionProps}</h2><SpecTable items={[
      {name:'options',type:'readonly CommandOption[]',required:true,description:'Host-owned values, labels, groups, keywords and disabled state.'},
      {name:'filter',type:'(option, query) => boolean',description:'Optional synchronous literal-search replacement.'},
      {name:'label / placeholder / emptyText',type:'string',description:'Visible and accessible text.'},
      {name:'disabled',type:'boolean',defaultValue:'false',description:'Disables the input and actions.'},
      {name:'onCommandSelect',type:'(value: string) => void',description:'React adapter for command-select.'},
      {name:'onQueryChange',type:'(query: string) => void',description:'React adapter for query-change.'}
    ]}/></section>
  </Page>;
}

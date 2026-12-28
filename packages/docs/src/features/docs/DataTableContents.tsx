import React, { useMemo, useState } from 'react';
import styled from '@emotion/styled';
import { DataTable, type DataTableColumn, type DataTableRow, type DataTableSort } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const dataTableCopy = {
 en:{title:'Data Table',intro:'A native table with host-controlled sorting, filtering and row selection.',caption:'Studio catalogue',name:'Name',type:'Collection',count:'Inventory',status:'Status',paper:'Paper',ceramic:'Ceramics',textile:'Textiles',ready:'Ready',draft:'Draft',filter:'Filter rows',empty:'No records',noMatch:'No matching records',selected:'Selected',demo:'Sort by a column, search visible values and select rows. Selected rows remain selected even if the filter hides them.',contract:'The host accepts proposed changes and supplies authoritative state. The component never updates external data.'},
 ko:{title:'데이터 테이블',intro:'호스트가 정렬, 필터, 행 선택을 제어하는 네이티브 테이블입니다.',caption:'공방 카탈로그',name:'이름',type:'컬렉션',count:'재고',status:'상태',paper:'종이',ceramic:'도자기',textile:'직물',ready:'준비 완료',draft:'초안',filter:'행 검색',empty:'기록 없음',noMatch:'일치하는 기록 없음',selected:'선택',demo:'열을 정렬하거나 표시된 값을 검색하고 행을 선택하세요. 필터로 숨겨도 선택은 유지됩니다.',contract:'호스트가 변경 제안을 수락하고 실제 상태를 전달합니다. 컴포넌트는 외부 데이터를 직접 변경하지 않습니다.'},
 'zh-TW':{title:'資料表格',intro:'由應用程式控制排序、篩選與列選取的原生表格。',caption:'工坊型錄',name:'名稱',type:'系列',count:'庫存',status:'狀態',paper:'紙品',ceramic:'陶瓷',textile:'紡織',ready:'就緒',draft:'草稿',filter:'篩選資料列',empty:'沒有資料',noMatch:'沒有符合的資料',selected:'已選取',demo:'依欄位排序、搜尋顯示值並選取資料列。篩選隱藏的資料仍保留選取狀態。',contract:'應用程式接受變更提議並提供實際狀態，元件不會直接修改外部資料。'},
 ja:{title:'データテーブル',intro:'ソート、絞り込み、行選択をホストが制御するネイティブテーブルです。',caption:'工房カタログ',name:'名前',type:'コレクション',count:'在庫',status:'状態',paper:'紙',ceramic:'陶磁器',textile:'織物',ready:'準備完了',draft:'下書き',filter:'行を検索',empty:'データがありません',noMatch:'一致するデータがありません',selected:'選択済み',demo:'列を並べ替え、表示値を検索し、行を選択してください。絞り込みで非表示になっても選択は保持されます。',contract:'ホストが変更の提案を受け入れ、実際の状態を渡します。コンポーネントは外部データを直接更新しません。'}
};
const Page=styled.div`
  max-width:1040px;margin:0 auto;color:var(--asharyu-color-semantic-text);font-family:var(--asharyu-font-family-sans);padding-bottom:var(--asharyu-spacing-vast);min-width:0;
  h1,h2{font-family:var(--asharyu-font-family-serif);}
  h1{font-size:var(--asharyu-font-semantic-h1);}
  h2{font-size:var(--asharyu-font-semantic-h2);}
  p{line-height:var(--asharyu-font-line-height-relaxed);}
  section{margin-block:var(--asharyu-spacing-vast);min-width:0;}
  .demo{min-width:0;padding:var(--asharyu-spacing-base);border:var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-border-primary);background:var(--asharyu-color-semantic-background);border-radius:var(--asharyu-radius-gentle);}
`;
const reactCode=`import { useState } from 'react';
import { DataTable, type DataTableSort } from 'asharyu-design-react';

const columns = [{key:'name',label:'Name',sortable:true}];
const rows = [{key:'draft-1',cells:{name:'Draft'}}];
export function Example() {
  const [sort,setSort] = useState<DataTableSort|null>(null);
  const [filter,setFilter] = useState('');
  const [selectedKeys,setSelectedKeys] = useState<string[]>([]);
  return <DataTable caption="Records" columns={columns} rows={rows}
    sort={sort} filter={filter} selectedKeys={selectedKeys}
    onSortChange={setSort} onFilterChange={setFilter}
    onSelectionChange={setSelectedKeys}/>;
}`;
const webCode=`import 'asharyu-design-web';
const table = document.createElement('ash-data-table');
table.setProps({
  caption:'Records',columns:[{key:'name',label:'Name',sortable:true}],
  rows:[{key:'draft-1',cells:{name:'Draft'}}],
  sort:null,filter:'',selectedKeys:[]
});
table.addEventListener('sort-change', event=>table.setProps({sort:event.detail}));
table.addEventListener('filter-change', event=>table.setProps({filter:event.detail}));
table.addEventListener('selection-change', event=>table.setProps({selectedKeys:event.detail}));
document.body.append(table);`;
const specCode=`import { DataTableSpec } from 'asharyu-design-web';
console.log(DataTableSpec.name); // ash-data-table
// Registering the Web entry enables the native table and event contract.`;
export default function DataTableContents(){
 const {lang,t}=useI18n(), c=dataTableCopy[lang];
 const [sort,setSort]=useState<DataTableSort|null>(null),[filter,setFilter]=useState(''),[selectedKeys,setSelectedKeys]=useState<string[]>([]);
 const columns=useMemo<DataTableColumn[]>(()=>[
  {key:'name',label:c.name,sortable:true},{key:'type',label:c.type,sortable:true},{key:'inventory',label:c.count,sortable:true,align:'end'},{key:'status',label:c.status,sortable:true}
 ],[c]);
 const rows=useMemo<DataTableRow[]>(()=>[
  {key:'moon',cells:{name:'Moon vessel',type:c.ceramic,inventory:12,status:c.ready},selectionLabel:'Moon vessel'},
  {key:'fold',cells:{name:'Folded letter',type:c.paper,inventory:48,status:c.ready},selectionLabel:'Folded letter'},
  {key:'silk',cells:{name:'Silk panel',type:c.textile,inventory:3,status:c.draft},selectionLabel:'Silk panel'},
  {key:'jade',cells:{name:'Jade cup',type:c.ceramic,inventory:27,status:c.ready},selectionLabel:'Jade cup'},
 ],[c]);
 return <Page>
  <header><p>ASHARYU / WEB SPEC</p><h1>{c.title}</h1><p>{c.intro}</p></header>
  <section><h2>{t.componentShowcase.sectionVariants}</h2><p>{c.demo}</p>
    <div className="demo"><DataTable caption={c.caption} columns={columns} rows={rows} sort={sort} filter={filter} selectedKeys={selectedKeys} filterLabel={c.filter} emptyText={c.empty} noResultsText={c.noMatch} onSortChange={setSort} onFilterChange={setFilter} onSelectionChange={setSelectedKeys}/><p role="status">{c.selected}: {selectedKeys.length}</p></div><p>{c.contract}</p>
  </section>
  <section><h2>{t.componentShowcase.sectionCode}</h2><SpecCodeTabs componentName="DataTable" reactCode={reactCode} webComponentCode={webCode} specCode={specCode}/></section>
  <section><h2>{t.componentShowcase.sectionProps}</h2><SpecTable items={[
    {name:'caption / columns / rows',type:'string / DataTableColumn[] / DataTableRow[]',required:true,description:'Accessible name, column descriptions and stable keyed cell records.'},
    {name:'sort',type:'DataTableSort | null',description:'Host-controlled sort direction and key.'},
    {name:'filter',type:'string',description:'Host-controlled literal filter. Omit to hide the filter input.'},
    {name:'selectedKeys',type:'readonly string[]',description:'Host-controlled selection. Omit for read-only rows.'},
    {name:'loading',type:'boolean',description:'Displays the loading state.'},
    {name:'onSortChange / onFilterChange / onSelectionChange',type:'callbacks',description:'Proposed state changes from native controls.'}
  ]}/></section>
 </Page>;
}

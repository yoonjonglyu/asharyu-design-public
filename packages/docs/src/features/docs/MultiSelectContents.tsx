import React, { useState } from 'react';
import styled from '@emotion/styled';
import { MultiSelect } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const multiSelectCopy = {
  en: {
    title: 'Multi Select', intro: 'Search a list and choose several materials. Your app decides which changes to keep.',
    demo: 'Try “paper”. Move with ↑ and ↓, toggle with Enter and close with Escape. Use a chip to remove a choice.',
    label: 'Studio supplies', placeholder: 'Find a material',
    paper: 'Paper', rice: 'Rice paper', bamboo: 'Bamboo paper', tools: 'Tools', brush: 'Brush', stone: 'Inkstone',
    labels: { remove: 'Remove', empty: 'No matches', invalid: 'Invalid selection data', unavailable: 'Unavailable' },
    api: ['Field name', 'Unique values, labels, groups and keywords', 'Saved values in chip order', 'Proposed complete selection', 'Committed search text', 'Custom matching rule', 'Control labels and messages', 'Search hint', 'Lock the field'],
  },
  ko: {
    title: '다중 선택', intro: '목록을 검색해 여러 재료를 고릅니다. 변경 사항을 저장할지는 앱이 결정합니다.',
    demo: '“종이”를 검색해 보세요. ↑ ↓로 이동하고 Enter로 선택하거나 해제합니다. Escape로 닫고 칩을 눌러 선택을 지울 수 있습니다.',
    label: '화실 준비물', placeholder: '재료 검색',
    paper: '종이', rice: '화선지', bamboo: '죽지', tools: '도구', brush: '붓', stone: '벼루',
    labels: { remove: '삭제', empty: '검색 결과가 없습니다', invalid: '선택 데이터가 잘못되었습니다', unavailable: '선택 불가' },
    api: ['입력란 이름', '고유 값, 이름, 그룹, 검색어', '칩 순서대로 저장한 값', '전체 선택 변경 요청', '입력이 확정된 검색어', '사용자 정의 검색 조건', '버튼과 메시지 번역', '검색 안내', '입력 잠금'],
  },
  'zh-TW': {
    title: '多選輸入框', intro: '搜尋清單並選取多種材料。應用程式決定要儲存哪些變更。',
    demo: '試著搜尋「紙」。按 ↑ ↓ 移動，按 Enter 選取或取消，按 Escape 關閉。點選標籤即可移除。',
    label: '畫室用品', placeholder: '搜尋材料',
    paper: '紙張', rice: '宣紙', bamboo: '竹紙', tools: '工具', brush: '毛筆', stone: '硯臺',
    labels: { remove: '移除', empty: '找不到符合的項目', invalid: '選取資料無效', unavailable: '無法選取' },
    api: ['欄位名稱', '唯一值、名稱、群組及關鍵字', '依標籤順序儲存的值', '建議的完整選取清單', '已確認的搜尋文字', '自訂搜尋條件', '按鈕和訊息翻譯', '搜尋提示', '鎖定欄位'],
  },
  ja: {
    title: '複数選択', intro: '一覧から複数の画材を検索して選びます。どの変更を保存するかはアプリが決めます。',
    demo: '「紙」を検索してみましょう。↑ ↓ で移動し、Enter で選択を切り替え、Escape で閉じます。チップを押すと選択を解除できます。',
    label: '画材', placeholder: '画材を検索',
    paper: '紙', rice: '画仙紙', bamboo: '竹紙', tools: '道具', brush: '筆', stone: '硯',
    labels: { remove: '削除', empty: '該当する項目はありません', invalid: '選択データが無効です', unavailable: '選択不可' },
    api: ['入力欄の名前', '一意の値、名前、グループ、キーワード', 'チップ順に保存した値', '変更後の選択候補全体', '確定した検索語', '独自の検索条件', 'ボタンとメッセージの翻訳', '検索のヒント', '入力を無効化'],
  },
};

const Page = styled.div`
  max-width: 1040px;
  min-width: 0;
  overflow-wrap: anywhere;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  h1, h2 { font-family: var(--asharyu-font-family-serif); }
  h1 { font-size: var(--asharyu-font-semantic-h1); }
  h2 { font-size: var(--asharyu-font-semantic-h2); }
  section { margin-block: var(--asharyu-spacing-vast); min-width: 0; max-width: 100%; }
  .props-scroll { max-width: 100%; min-width: 0; overflow-x: auto; contain: inline-size; }
  p { line-height: var(--asharyu-font-line-height-relaxed); }
`;

const optionsCode = `[
  { value: 'brush', label: 'Brush', keywords: ['ink'] },
  { value: 'paper', label: 'Rice paper' }
]`;
const reactCode = `import { useState } from 'react';
import { MultiSelect } from 'asharyu-design-react';

export function Supplies() {
  const [values, setValues] = useState<string[]>([]);
  return <MultiSelect label="Supplies" options={${optionsCode}}
    selectedValues={values} onSelectionChange={setValues} />;
}`;
const webCode = `import 'asharyu-design-web';
const field = document.createElement('ash-multi-select');
field.setProps({ label: 'Supplies', options: ${optionsCode}, selectedValues: [] });
field.addEventListener('selection-change', event => {
  field.setProps({ selectedValues: event.detail });
});
document.body.append(field);`;

export default function MultiSelectContents() {
  const { lang, t } = useI18n();
  const c = multiSelectCopy[lang];
  const [values, setValues] = useState(['brush']);
  return <Page>
    <header><h1>{c.title}</h1><p>{c.intro}</p></header>
    <section>
      <h2>{t.componentShowcase.sectionVariants}</h2>
      <p>{c.demo}</p>
      <MultiSelect label={c.label} placeholder={c.placeholder} labels={c.labels}
        selectedValues={values} onSelectionChange={setValues} options={[
          { value: 'rice', label: c.rice, group: c.paper, keywords: ['xuan'] },
          { value: 'bamboo', label: c.bamboo, group: c.paper },
          { value: 'brush', label: c.brush, group: c.tools, keywords: ['ink'] },
          { value: 'stone', label: c.stone, group: c.tools, disabled: true },
        ]} />
    </section>
    <section>
      <h2>{t.componentShowcase.sectionCode}</h2>
      <SpecCodeTabs componentName="MultiSelect" reactCode={reactCode} webComponentCode={webCode}
        specCode={`import { MultiSelectSpec } from 'asharyu-design-web';
console.log(MultiSelectSpec.name); // ash-multi-select`} />
    </section>
    <section>
      <h2>{t.componentShowcase.sectionProps}</h2>
      <div className="props-scroll"><SpecTable items={[
        { name: 'label', type: 'string', required: true, description: c.api[0]! },
        { name: 'options', type: 'readonly MultiSelectOption[]', required: true, description: c.api[1]! },
        { name: 'selectedValues', type: 'readonly string[]', required: true, description: c.api[2]! },
        { name: 'onSelectionChange', type: '(values: string[]) => void', description: c.api[3]! },
        { name: 'onQueryChange', type: '(query: string) => void', description: c.api[4]! },
        { name: 'filter', type: 'MultiSelectFilter', description: c.api[5]! },
        { name: 'labels', type: 'Partial<MultiSelectLabels>', description: c.api[6]! },
        { name: 'placeholder', type: 'string', description: c.api[7]! },
        { name: 'disabled', type: 'boolean', description: c.api[8]! },
      ]} /></div>
    </section>
  </Page>;
}

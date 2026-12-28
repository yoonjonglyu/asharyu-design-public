import React, { useMemo, useState } from 'react';
import styled from '@emotion/styled';
import { TreeView, type TreeViewNode } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const treeViewCopy = {
  en: {
    title: 'Tree View', intro: 'Browse a hierarchy and keep one selection, even inside a closed branch.',
    demo: 'Click a triangle to open or close a branch. Use the arrow keys to move, then press Enter or Space to select.',
    label: 'Studio materials', paper: 'Paper', ink: 'Ink', brush: 'Brushes', selected: 'Selected',
  },
  ko: {
    title: '트리 뷰', intro: '계층 구조를 탐색하고 가지를 접어도 선택한 항목을 유지합니다.',
    demo: '삼각형을 눌러 펼치거나 접으세요. 방향키로 이동하고 Enter 또는 Space로 선택하세요.',
    label: '공방 재료', paper: '종이', ink: '먹', brush: '붓', selected: '선택한 항목',
  },
  'zh-TW': {
    title: '樹狀檢視', intro: '瀏覽階層結構，收合分支後仍保留選取的項目。',
    demo: '點選三角形展開或收合分支。使用方向鍵移動，再按 Enter 或空白鍵選取。',
    label: '工坊材料', paper: '紙張', ink: '墨', brush: '毛筆', selected: '已選取',
  },
  ja: {
    title: 'ツリービュー', intro: '階層をたどり、枝を閉じても選択した項目を保持できます。',
    demo: '三角形をクリックして枝を開閉します。矢印キーで移動し、Enter またはスペースで選択します。',
    label: '工房の画材', paper: '紙', ink: '墨', brush: '筆', selected: '選択中',
  },
};

const Page = styled.div`
  max-width: 1040px;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  h1, h2 { font-family: var(--asharyu-font-family-serif); }
  h1 { font-size: var(--asharyu-font-semantic-h1); }
  h2 { font-size: var(--asharyu-font-semantic-h2); }
  p { line-height: var(--asharyu-font-line-height-relaxed); }
  section { margin-block: var(--asharyu-spacing-vast); }
  .demo {
    padding: var(--asharyu-spacing-base);
    border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-stroke);
    border-radius: var(--asharyu-radius-gentle);
  }
`;

const data = `const nodes = [{ id: 'studio', label: 'Studio', children: [
  { id: 'ink', label: 'Ink' }, { id: 'paper', label: 'Paper' }
] }];`;
const reactCode = `import { useState } from 'react';
import { TreeView } from 'asharyu-design-react';

${data}
export function Example() {
  const [open, setOpen] = useState(['studio']);
  const [key, setKey] = useState<string | null>(null);
  return <TreeView label="Materials" nodes={nodes}
    expandedKeys={open} selectedKey={key}
    onExpandChange={setOpen} onSelectionChange={setKey} />;
}`;
const webCode = `import 'asharyu-design-web';
${data}
const tree = document.createElement('ash-tree-view');
tree.setProps({ label: 'Materials', nodes, expandedKeys: ['studio'], selectedKey: null });
tree.addEventListener('expand-change', e => tree.setProps({ expandedKeys: e.detail }));
tree.addEventListener('selection-change', e => tree.setProps({ selectedKey: e.detail }));
document.body.append(tree);`;

export default function TreeViewContents() {
  const { lang, t } = useI18n();
  const c = treeViewCopy[lang];
  const [open, setOpen] = useState(['studio']);
  const [key, setKey] = useState('ink');
  const nodes = useMemo<TreeViewNode[]>(() => [
    { id: 'studio', label: c.label, children: [
      { id: 'paper', label: c.paper, children: [
        { id: 'hanji', label: '한지' }, { id: 'washi', label: '和紙' },
      ] },
      { id: 'ink', label: c.ink },
      { id: 'brush', label: c.brush, disabled: true },
    ] },
  ], [c]);
  const findNode = (items: readonly TreeViewNode[]): TreeViewNode | undefined => {
    for (const item of items) {
      if (item.id === key) return item;
      const child = findNode(item.children ?? []);
      if (child) return child;
    }
    return undefined;
  };
  const selected = findNode(nodes);
  return <Page>
    <header><h1>{c.title}</h1><p>{c.intro}</p></header>
    <section>
      <h2>{t.componentShowcase.sectionVariants}</h2>
      <p>{c.demo}</p>
      <div className="demo">
        <TreeView label={c.label} nodes={nodes} expandedKeys={open} selectedKey={key}
          onExpandChange={setOpen} onSelectionChange={setKey} />
        <p role="status">{c.selected} · {selected?.label}</p>
      </div>
    </section>
    <section>
      <h2>{t.componentShowcase.sectionCode}</h2>
      <SpecCodeTabs componentName="TreeView" reactCode={reactCode} webComponentCode={webCode}
        specCode={`import { TreeViewSpec } from 'asharyu-design-web';
console.log(TreeViewSpec.name); // ash-tree-view`} />
    </section>
    <section>
      <h2>{t.componentShowcase.sectionProps}</h2>
      <SpecTable items={[
        { name: 'label', type: 'string', required: true, description: 'Accessible tree name.' },
        { name: 'nodes', type: 'readonly TreeViewNode[]', required: true, description: 'Nested labels with stable unique IDs.' },
        { name: 'expandedKeys', type: 'readonly string[]', required: true, description: 'Open branch IDs.' },
        { name: 'selectedKey', type: 'string | null', required: true, description: 'Selected ID, independent of focus.' },
        { name: 'onExpandChange', type: '(keys: string[]) => void', description: 'Proposed open branches from expand-change.' },
        { name: 'onSelectionChange', type: '(key: string) => void', description: 'Proposed ID from selection-change.' },
        { name: 'emptyText / invalidText', type: 'string', description: 'Empty and invalid data messages.' },
      ]} />
    </section>
  </Page>;
}

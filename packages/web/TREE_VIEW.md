# TreeView

Use TreeView for nested collections such as folders or categories. Use DataTable for records organized into columns. TreeView displays text and proposes state changes. The host owns data, expansion, selection and any subsequent navigation.

## Web and vanilla JSX

```js
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import { TreeView } from 'asharyu-design-web';

const nodes = [
  { id: 'studio', label: 'Studio', children: [
    { id: 'paper', label: 'Paper' },
    { id: 'ink', label: 'Ink', disabled: true },
  ] },
];
const tree = TreeView({ label: 'Materials', nodes, expandedKeys: ['studio'], selectedKey: null });
tree.addEventListener('expand-change', event => tree.setProps({ expandedKeys: event.detail }));
tree.addEventListener('selection-change', event => tree.setProps({ selectedKey: event.detail }));
document.body.append(tree);
```

The Web entry exports `TreeViewSpec`, registers `AshTreeView` as `<ash-tree-view>`, and exposes the same factory as `<TreeView {...props} />` in vanilla JSX. With `document.createElement('ash-tree-view')`, supply arrays through `setProps`. TypeScript callers can use `TreeViewElement`, `TreeViewNode` and `TreeViewProps`.

## React

```tsx
import { useState } from 'react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { TreeView, type TreeViewNode } from 'asharyu-design-react';

const nodes: readonly TreeViewNode[] = [
  { id: 'studio', label: 'Studio', children: [{ id: 'paper', label: 'Paper' }] },
];

export function Materials() {
  const [open, setOpen] = useState<string[]>(['studio']);
  const [selected, setSelected] = useState<string | null>(null);
  return <TreeView label="Materials" nodes={nodes}
    expandedKeys={open} selectedKey={selected}
    onExpandChange={setOpen} onSelectionChange={setSelected} />;
}
```

| Bubbling, composed Web event | React callback | Proposed detail |
| --- | --- | --- |
| `expand-change` | `onExpandChange` | New `string[]` of expanded IDs, retaining nested keys on collapse |
| `selection-change` | `onSelectionChange` | One `string` ID |

Accept a proposal by passing new props, or ignore it to keep the existing state. Clear selection from the host with `null`. Collapsing a branch preserves the host selection. Unknown IDs have no visible effect. Supply new immutable arrays on change.

## Data and accessibility

Use a descriptive tree `label`. Each node requires a globally unique stable nonblank string `id` and a nonblank plain text `label`. Optional fields are boolean `disabled` and a readonly `children` array. Empty children make a leaf. Disabled rows skip focus and activation. An expanded disabled branch can still expose enabled descendants.

The entire model is checked before rendering, including hidden nodes. Cycles, shared nodes, duplicate IDs, malformed data, more than 5,000 nodes or expansion entries, and nesting beyond 32 levels (roots count as one) display `invalidText` (“Invalid tree data”). An empty collection displays `emptyText` (“No items”). Both messages use a status region.

Tab enters at the last focused enabled row, initially the visible selection or first enabled row. Tab and Shift+Tab leave normally. Focus follows the ID after reorder and falls back to a visible enabled ancestor on collapse. Moving focus alone leaves selection unchanged.

| Input | Behavior |
| --- | --- |
| Up / Down | Previous / next visible enabled item, without wrapping |
| Home / End | First / last visible enabled item |
| Right | Request expansion, or move to the first enabled direct child of an open branch |
| Left | Request collapse, or move to the nearest enabled parent |
| Enter / Space / label click | Request selection |
| Triangle click | Request expansion or collapse |

## Verification

From the repository root run `node --experimental-strip-types --test packages/web/__tests__/tree-view.test.mjs`. After building tokens and Web, run `node --test packages/web/__tests__/tree-view.browser.test.mjs` with Playwright Chromium available. Set `ASHARYU_BROWSER_CHANNEL` to use an installed browser channel.

After Web and React builds, run `node --test packages/react-components/__tests__/tree-view-consumer.test.mjs` from the workspace root. This fixture renders the actual localized docs component, checks controlled expansion/selection and retained hidden selection, and measures selected/ordinary text contrast in light/dark Edge. The local docs source route is `/docs/tree-view`.

# asharyu-design-web

Asharyu's browser-native Custom Elements and DOM component library, inspired by the Korean ink-wash aesthetic. The design-token package is the shared source of color, typography, spacing, motion, and elevation.

## Install

```sh
npm install asharyu-design-web@1.1.0 asharyu-design-token@2.1.3
```

This package supports ESM and CommonJS entry points, and declarations for both. Import the two stylesheets exactly once at the application root (examples use a bundler such as Vite):

```ts
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-web';
```

```html
<ash-button variant="wood" pressure="heavy">Continue</ash-button>
<ash-badge variant="metal">Draft</ash-badge>
<ash-input placeholder="Name"></ash-input>
```

The browser ESM bundle also registers the custom elements when loaded as a module. Consumers serving package assets directly must expose the two CSS files and `dist/index.es.js` under their own public URLs; a deployment should not expose the entire `node_modules` directory.

## DOM and SSR

The exported component functions create DOM nodes, e.g.:

```ts
import { Button } from 'asharyu-design-web';
document.body.append(Button({ children: 'Continue', variant: 'wood' }));
```

The package can be imported in a Node SSR environment without constructing browser objects. Rendering DOM components and registering custom elements require a browser; do not invoke the DOM functions during server rendering. For React 18/19 use the dedicated React package instead.

Custom elements register on browser import. Because registration is a side effect, the Web entry point deliberately retains registration and is not a tree-shaking contract for individual elements. Use `setProps()` for object or callback props and use the documented kebab-case attribute names for primitive values.

## Component families

- Foundation: Box, Divider, Surface, Layout, Typography
- Actions & data: Button, Badge, Tag, Card, Avatar, Accordion
- Feedback: Alert, Toast, Progress, Loading
- Forms: Field, Input, Textarea, Select, Checkbox, Radio, Switch, Slider, TextField
- Overlays & navigation: Modal, Popover, Tooltip, Navigation, NavigationItem

[Documentation](https://docs.ryuislabs.com/) · [Storybook](https://docs.ryuislabs.com/storybook/) · [Public source](https://github.com/yoonjonglyu/asharyu-design-public)

All components share the existing Asharyu design-token 2.1.1 contract. For Vue and other frameworks, use the native custom elements; there is not a separate Vue package.

## Development

```sh
pnpm --filter asharyu-design-web type-check
pnpm --filter asharyu-design-web build
pnpm --filter asharyu-design-web storybook
```

Apache-2.0.

The searchable CommandPalette is a base component; see [the command palette contract and examples](COMMAND_PALETTE.md). After building Web and React, run `node --test packages/react-components/__tests__/command-palette-consumer.test.mjs` from the workspace root for the compiled React/Edge consumer regression.

[DataTable](DATA_TABLE.md) provides a native table with host-controlled sorting, text filtering and optional row selection.

[TreeView](TREE_VIEW.md) displays nested records with controlled expansion, single selection and roving keyboard focus.

## NotificationList

Import `asharyu-design-token/index.css`, `asharyu-design-web/styles.css` and the Web package. Use `<ash-notification-list>` with `setProps` or the vanilla JSX factory `NotificationList(props)`. Both return the same kind of element. The list stays on screen until the host changes it. The host owns ordering, filtering choice, persistence across sessions and all action effects.

```js
import { NotificationList } from 'asharyu-design-web';

let items = [
  { id: 'proof', title: 'Proof ready', read: false, dismissible: true,
    action: { id: 'note', label: 'Show note' } },
  { id: 'draft', title: 'Draft saved', read: true },
];
const list = NotificationList({ label: 'Studio', items, filter: 'all' });
function update(next) {
  items = next;
  list.setProps({ items });
}
list.addEventListener('filter-change', e => list.setProps({ filter: e.detail }));
list.addEventListener('read-change', ({ detail: { id, read } }) =>
  update(items.map(row => row.id === id ? { ...row, read } : row)));
list.addEventListener('dismiss', e => update(items.filter(row => row.id !== e.detail)));
list.addEventListener('action', ({ detail: { id, actionId } }) => {
  if (actionId === 'note') update(items.map(row =>
    row.id === id ? { ...row, body: 'Check page 3.' } : row));
});
document.body.append(list);
```

Pass a descriptive `label`, the full ordered `items` array and `filter` (`all` or `unread`). Each item needs a stable unique nonblank string `id`, nonblank `title` and boolean `read`. Optional strings are `body`, `category` and `time`. Only supply `dismissible: true` or `action: { id, label }` when the host handles that button. Action fields must be nonblank strings. Text renders literally. Invalid data, including hidden duplicates, replaces the list with an error message. Localize with partial `labels` keys `all`, `unread`, `read`, `markRead`, `markUnread`, `dismiss`, `empty`, `emptyUnread` and `invalid`.

Events bubble and are composed. Accept a proposal by supplying updated props. Ignore it to decline. Actions never mark items read, navigate or make requests automatically.

| Web event | React callback | Detail / callback argument |
| --- | --- | --- |
| `filter-change` | `onFilterChange` | `'all' \| 'unread'` |
| `read-change` | `onReadChange` | `{ id, read }` with the requested boolean |
| `dismiss` | `onDismiss` | item ID string |
| `action` | `onAction` | `{ id, actionId }` |

Tab moves between native buttons. Enter and Space activate them. On updates, focus follows the same item and control, then the next surviving item in the previous order, then the previous survivor, then the first replacement. A missing control falls back to the read toggle. An empty view returns item focus to the active filter. External focus stays outside. The unread count covers all items. The list has no live region.


## MultiSelect

Use `<ash-multi-select>` or the vanilla JSX factory `MultiSelect` to search grouped choices. The host accepts a `selection-change` by passing the proposed array back as `selectedValues`. See the [MultiSelect guide](MULTI_SELECT.md) for Web, JSX and React examples.

The new read-only numeric primitives are [DataChart](DATA_CHART.md) and [DataHeatmap](DATA_HEATMAP.md), with native accessible tables, exact host data, semantic themes, and no backend. The Heatmap title wraps outside the horizontal matrix scroll while its native caption remains available to assistive technology.

From the source workspace, `pnpm --filter asharyu-design-web test:primitives` runs the focused pure-model regressions and `pnpm --filter asharyu-design-web test:browser` runs the built native browser regressions for existing controls and the seven new primitives.

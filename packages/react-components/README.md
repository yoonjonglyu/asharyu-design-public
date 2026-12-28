# asharyu-design-react

React 18/19 components adopting Asharyu's Korean ink-wash aesthetic and shared Web component specifications. Components are native React implementations; the Web package supplies shared specifications and styling.

## Install

```sh
npm install asharyu-design-react@1.1.0 asharyu-design-token@2.1.3 react react-dom
```

Import both stylesheets once at the application root (e.g. root layout or main entry):

```tsx
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { Button, Card } from 'asharyu-design-react';

export function Example() {
  return (
    <Card>
      <Button variant="wood">Continue</Button>
    </Card>
  );
}
```

The CSS bundle matches the Web package. Do not import both component stylesheets in the same application. ESM and CommonJS entries include compatible TypeScript declarations. Components that use hooks, DOM events, or browser effects belong in a client component when used in React Server Components (e.g. a local file with `"use client"`). Server HTML rendering with ReactDOM is supported without relying on browser globals at import time.

The package does not bundle React or ReactDOM. React and ReactDOM 18/19 must be provided by the application. The Web package is a shared dependency and is installed automatically. Token 2.1.1 remains the shared styling contract.

[Documentation](https://docs.ryuislabs.com/) · [Storybook](https://docs.ryuislabs.com/storybook/) · [Public source](https://github.com/yoonjonglyu/asharyu-design-public)

Apache-2.0.

The reusable **CommandPalette** uses the Web ComponentSpec and exact event adapter. See [integration examples and keyboard contract](../web/COMMAND_PALETTE.md) in the source workspace. Import `asharyu-design-token/index.css` and `asharyu-design-react/styles.css`; the host owns command effects and data.

See [DataTable usage and event mapping](../web/DATA_TABLE.md) for a controlled React table with sorting, filtering and optional selection.

See [TreeView examples and keyboard behavior](../web/TREE_VIEW.md) for controlled nested navigation with separate expansion and selection callbacks.

### NotificationList

Import `NotificationList` from `asharyu-design-react` with the token and React stylesheets. Pass `label`, the full ordered `items` array and `filter` (`all` or `unread`). Each item has a stable unique string `id`, `title` and boolean `read`. The host saves accepted changes and supplies fresh props. Ignoring a callback leaves the list unchanged.

```tsx
<NotificationList label="Studio" items={items} filter={filter}
  onFilterChange={setFilter}
  onReadChange={({ id, read }) => setItems(rows =>
    rows.map(row => row.id === id ? { ...row, read } : row))}
  onDismiss={id => setItems(rows => rows.filter(row => row.id !== id))}
  onAction={({ id, actionId }) => showLocalDetails(id, actionId)} />
```

Enable optional buttons per item with `dismissible: true` and `action: { id, label }`. Callbacks receive the exact Web event detail. See the [Web host contract](../web/README.md#notificationlist) for localization, focus and validation.


### MultiSelect

Pass a visible `label`, `options` and controlled `selectedValues`. Accept the proposed array with `onSelectionChange={setValues}`. Use `onQueryChange` to observe committed search text and `filter` to customize matching. See the [MultiSelect examples and keyboard guide](../web/MULTI_SELECT.md).

The seven new base primitives have compiled React consumer tests in this source workspace. After building Web and React, run `pnpm --filter asharyu-design-react test:consumer`. The default fixture uses installed React; to check another already-installed matching React + ReactDOM major without fetching dependencies, set `ASHARYU_REACT_NODE_MODULES` to its node_modules directory and `ASHARYU_REACT_MAJOR` to the expected major. The consumer asserts the actual runtime version. The data chart and heatmap contracts live in the source workspace Web documentation.

After building the documentation site, run `pnpm test:docs-primitives` from the workspace root to verify real routes and native interaction.

# DataTable

Use DataTable for a modest in-memory collection with a native caption, column headers and plain text cells. The host supplies the data and accepts or rejects interaction requests. The component never fetches data.

## Web

```js
import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import { DataTable } from 'asharyu-design-web';

const columns = [
  { key: 'name', label: 'Item', sortable: true },
  { key: 'qty', label: 'Quantity', sortable: true, align: 'end' },
  { key: 'sku', label: 'Code', filterable: false },
];
const rows = [
  { key: 'ink', selectionLabel: 'Select ink', cells: { name: 'Ink', qty: 12, sku: 'I01' } },
  { key: 'paper', selectionLabel: 'Select paper', cells: { name: 'Paper', qty: 3, sku: 'P02' } },
];

const table = DataTable({ caption: 'Stock', columns, rows, filter: '', selectedKeys: [] });
table.addEventListener('sort-change', event => table.setProps({ sort: event.detail }));
table.addEventListener('filter-change', event => table.setProps({ filter: event.detail }));
table.addEventListener('selection-change', event => table.setProps({ selectedKeys: event.detail }));
document.body.append(table);
```

Web JSX also accepts `<DataTable caption="Stock" columns={columns} rows={rows} />`. For vanilla DOM, import the Web package to register `<ash-data-table>`, then use `setProps` with JavaScript values. Pass arrays and objects programmatically. In TypeScript use `DataTableElement` for the host. Updates merge with existing props.

## React

Import the token stylesheet once and use `asharyu-design-react/styles.css` for React. With the same columns and rows as above, the adapter forwards each custom event's detail to the corresponding callback.

```tsx
import { useState } from 'react';
import { DataTable, type DataTableSort, type DataTableRow, type DataTableColumn } from 'asharyu-design-react';

function Stock({ columns, rows }: { columns: DataTableColumn[], rows: DataTableRow[] }) {
  const [sort, setSort] = useState<DataTableSort | null>(null);
  const [filter, setFilter] = useState('');
  const [keys, setKeys] = useState<string[]>([]);
  return <DataTable caption="Stock" columns={columns} rows={rows}
    sort={sort} onSortChange={setSort}
    filter={filter} onFilterChange={setFilter}
    selectedKeys={keys} onSelectionChange={setKeys} />;
}
```

## Contract

| Host prop | Web event | React callback | Proposed value |
| --- | --- | --- | --- |
| `sort` | `sort-change` | `onSortChange` | `{ key, direction: 'ascending' \| 'descending' }` |
| `filter` | `filter-change` | `onFilterChange` | Exact input string |
| `selectedKeys` | `selection-change` | `onSelectionChange` | New string array including hidden selections |

Events bubble and are composed. Apply accepted proposals promptly, especially while typing. Updating props does not emit another request. Use fresh arrays and objects when updating React props.

- Supply a meaningful `caption`, at least one column and unique, stable string keys for rows and columns. Keys are host identifiers, independent of position or label. Use finite numbers, strings, booleans or nullish cell values. Missing and nullish cells display as blank. HTML is displayed literally.
- Columns require `key` and `label`. Optional `align` accepts `start`, `center` or `end`. Set `sortable: true` to enable a native header button. Enter or Space requests ascending order first, then toggles direction. Only the sorted header carries `aria-sort`. Pass `sort: null` to restore source order. Removed or unsortable columns are ignored.
- Sorting is stable. Ascending order places numbers before text and boolean labels. Text uses the runtime locale with numeric collation. Nullish values stay last in both directions.
- Set `filter` to an empty string to show the search field. Matching uses NFC normalization, lowercase and literal substring search across displayed columns unless `filterable: false`. Spaces count. Filtering precedes sorting.
- Pass `selectedKeys: []` to enable native checkboxes. Tab moves among controls and Space toggles selection. The host decides when to remove keys for deleted rows. Provide a row's `selectionLabel` for a descriptive accessible name. The fallback combines the table's `selectionLabel` and the row key.
- Set `filter` or `selectedKeys` to `undefined` to remove that control. Override `filterLabel`, `selectionLabel`, `emptyText`, `noResultsText` and `loadingText` for localization. Set `loading: true` to show a busy table with a status row.
- The named region scrolls horizontally on narrow screens. Host updates restore focus by key for sort buttons and checkboxes, falling back to the region if a control disappears. Updates replace DOM nodes. There is no virtualization, pagination, server query protocol or custom cell renderer.

## Local checks

Run `node --experimental-strip-types --test packages/web/__tests__/data-table.test.mjs` on Node 22.17 or compatible. After building Web and tokens, run the separate browser regression with `node --test packages/web/__tests__/data-table.browser.test.mjs`. It honors `ASHARYU_BROWSER_CHANNEL`.

The compiled React consumer fixture exercises the real documentation component and a declined-edit host. After Web/React builds, run `node --test packages/react-components/__tests__/data-table-consumer.test.mjs` from the workspace root. The React adapter synchronously accepts native filter events before Web checks for a declined edit. Synthetic IME composition, native input focus, selection, and light/dark text contrast are regression-tested. The docs site source contains a live DataTable example at `/docs/data-table`.

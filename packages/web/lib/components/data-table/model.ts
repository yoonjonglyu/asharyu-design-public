export type DataTableCell = string | number | boolean | null | undefined;

export interface DataTableRow {
  key: string;
  cells: Readonly<Record<string, DataTableCell>>;
  selectionLabel?: string;
}

export interface DataTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  align?: 'start' | 'center' | 'end';
}

export interface DataTableSort {
  key: string;
  direction: 'ascending' | 'descending';
}

export function cell(row: DataTableRow, key: string): DataTableCell {
  return Object.hasOwn(row.cells, key) ? row.cells[key] : undefined;
}

export function nextSort(sort: DataTableSort | null, key: string): DataTableSort {
  return { key, direction: sort?.key === key && sort.direction === 'ascending' ? 'descending' : 'ascending' };
}

export function toggleSelection(keys: readonly string[], key: string): string[] {
  const next = new Set(keys);
  if (!next.delete(key)) next.add(key);
  return [...next];
}

const normalize = (value: DataTableCell) => String(value ?? '').normalize('NFC').toLowerCase();
const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: 'accent' });

// Keep mixed columns transitive even for negative numbers and numeric strings.
function compare(x: NonNullable<DataTableCell>, y: NonNullable<DataTableCell>) {
  if (typeof x === 'number' && typeof y === 'number') return x - y;
  if (typeof x === 'number') return -1;
  if (typeof y === 'number') return 1;
  return collator.compare(String(x), String(y));
}

export function tableRows(rows: readonly DataTableRow[], columns: readonly DataTableColumn[],
  filter: string, sort: DataTableSort | null): readonly DataTableRow[] {
  const query = normalize(filter);
  const searchable = columns.filter(column => column.filterable !== false);
  const visible = query ? rows.filter(row =>
    searchable.some(column => normalize(cell(row, column.key)).includes(query))) : rows;

  if (!sort || !columns.some(column => column.key === sort.key && column.sortable)) return visible;
  return [...visible].sort((a, b) => {
    const x = cell(a, sort.key);
    const y = cell(b, sort.key);
    if (x == null || y == null) return Number(x == null) - Number(y == null);
    const order = compare(x, y);
    return sort.direction === 'ascending' ? order : -order;
  });
}

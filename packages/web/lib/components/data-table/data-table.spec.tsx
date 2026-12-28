import type { ComponentSpec } from '../../core/spec';
import { cell, nextSort, tableRows, toggleSelection,
  type DataTableColumn, type DataTableRow, type DataTableSort } from './model';
import './data-table.css';

export interface DataTableProps {
  caption: string;
  columns: readonly DataTableColumn[];
  rows: readonly DataTableRow[];
  sort?: DataTableSort | null;
  filter?: string;
  filterLabel?: string;
  selectedKeys?: readonly string[];
  selectionLabel?: string;
  loading?: boolean;
  loadingText?: string;
  emptyText?: string;
  noResultsText?: string;
}

// The shared renderer replaces children and restores controls by index.
// Reconcile by identity after that pass, without moving external focus.
function preserveView(host: HTMLElement, region: HTMLElement) {
  const previous = host.querySelector<HTMLElement>('[role="region"]');
  if (!previous) return;
  const left = previous.scrollLeft;
  const active = host.ownerDocument.activeElement;
  const key = active instanceof HTMLElement && previous.contains(active) ? active.dataset.focus : undefined;
  queueMicrotask(() => {
    if (!region.isConnected) return;
    region.scrollLeft = left;
    if (!key && active !== previous) return;
    const current = host.ownerDocument.activeElement;
    if (current !== host.ownerDocument.body && !host.contains(current)) return;
    const target = key && Array.from(region.querySelectorAll<HTMLElement>('[data-focus]'))
      .find(control => control.dataset.focus === key);
    (target || region).focus({ preventScroll: true });
    if (target) {
      const bounds = region.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      if (rect.left < bounds.left) region.scrollLeft += rect.left - bounds.left;
      else if (rect.right > bounds.right) region.scrollLeft += rect.right - bounds.right;
    }
  });
}

export const DataTableSpec: ComponentSpec<DataTableProps> = {
  name: 'ash-data-table',
  defaultProps: {
    caption: 'Data', columns: [], rows: [], filterLabel: 'Filter rows',
    selectionLabel: 'Select', loading: false, loadingText: 'Loading…',
    emptyText: 'No rows', noResultsText: 'No matching rows',
  },
  render(props, _, ctx) {
    const { columns, rows, caption, sort = null, selectedKeys, loading } = props;
    const selectable = selectedKeys !== undefined;
    const selected = new Set(selectedKeys ?? []);
    const visible = loading ? [] : tableRows(rows, columns, props.filter ?? '', sort);
    const message = loading ? props.loadingText : rows.length ? props.noResultsText : props.emptyText;

    let filter;
    if (props.filter !== undefined) {
      const input = <input type="search" value={props.filter} /> as HTMLInputElement;
      input.addEventListener('input', event => {
        ctx.emit('filter-change', input.value);
        // A host may decline an edit. Leave ongoing IME composition alone.
        if (!(event as InputEvent).isComposing) queueMicrotask(() => {
          if (input.isConnected && input.value !== ctx.props.filter) input.value = ctx.props.filter ?? '';
        });
      });
      filter = <label>{props.filterLabel}{input}</label>;
    }

    const headers = columns.map(column => {
      const direction = column.sortable && sort?.key === column.key ? sort.direction : undefined;
      const indicator = direction === 'ascending' ? '↑' : direction === 'descending' ? '↓' : '↕';
      return (
        <th scope="col" aria-sort={direction} data-align={column.align}>
          {column.sortable ? (
            <button type="button" data-focus={'sort:' + column.key}
              onClick={() => ctx.emit('sort-change', nextSort(sort, column.key))}>
              {column.label} <span aria-hidden="true">{indicator}</span>
            </button>
          ) : column.label}
        </th>
      );
    });

    const body = visible.map(row => {
      const checked = selectable && selected.has(row.key);
      return (
        <tr data-key={row.key} data-selected={checked ? 'true' : undefined}>
          {selectable && (
            <td>
              <input type="checkbox" checked={checked} data-focus={'row:' + row.key}
                aria-label={row.selectionLabel ?? props.selectionLabel + ' ' + row.key}
                onChange={(event: Event) => {
                  (event.currentTarget as HTMLInputElement).checked = checked;
                  ctx.emit('selection-change', toggleSelection(selectedKeys, row.key));
                }} />
            </td>
          )}
          {columns.map(column => (
            <td data-align={column.align}>{String(cell(row, column.key) ?? '')}</td>
          ))}
        </tr>
      );
    });
    const region = (
      <div role="region" aria-label={caption} tabIndex={0}>
        <table aria-busy={String(!!loading)}>
          <caption>{caption}</caption>
          <thead><tr>{selectable && <th scope="col">{props.selectionLabel}</th>}{headers}</tr></thead>
          <tbody>{body.length ? body : (
            <tr><td colSpan={Math.max(1, columns.length + Number(selectable))}>
              <span role="status">{message}</span>
            </td></tr>
          )}</tbody>
        </table>
      </div>
    ) as HTMLElement;
    preserveView(ctx.element, region);
    return <div className="ash-data-table">{filter}{region}</div>;
  },
};

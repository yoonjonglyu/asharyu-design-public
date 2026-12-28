import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import {
  DataTableSpec, type DataTableElement, type DataTableProps as WebDataTableProps, type DataTableSort,
} from 'asharyu-design-web';

export { DataTableSpec, type DataTableElement, type WebDataTableProps };
export type { DataTableCell, DataTableColumn, DataTableRow, DataTableSort } from 'asharyu-design-web';

export interface DataTableProps extends WebDataTableProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  onSortChange?: (sort: DataTableSort) => void;
  onFilterChange?: (filter: string) => void;
  onSelectionChange?: (keys: string[]) => void;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const DataTable = forwardRef<DataTableElement, DataTableProps>(({
  id, className, style, caption, columns, rows, sort, filter, selectedKeys, loading = false,
  filterLabel, selectionLabel, emptyText, loadingText, noResultsText,
  onSortChange, onFilterChange, onSelectionChange,
}, ref) => {
  const host = useRef<DataTableElement>(null);
  useImperativeHandle(ref, () => host.current!, []);

  useHostEffect(() => {
    const defaults = DataTableSpec.defaultProps;
    host.current!.setProps({
      caption, columns, rows, sort, filter, selectedKeys, loading,
      filterLabel: filterLabel ?? defaults?.filterLabel,
      selectionLabel: selectionLabel ?? defaults?.selectionLabel,
      emptyText: emptyText ?? defaults?.emptyText,
      loadingText: loadingText ?? defaults?.loadingText,
      noResultsText: noResultsText ?? defaults?.noResultsText,
    });
  }, [caption, columns, rows, sort, filter, selectedKeys, loading,
    filterLabel, selectionLabel, emptyText, loadingText, noResultsText]);

  useHostEffect(() => {
    const element = host.current!;
    const sort = (event: Event) => onSortChange?.((event as CustomEvent<DataTableSort>).detail);
    const filter = (event: Event) => {
      // The Web control reconciles rejected edits after the native event. Commit the
      // React host's accepted state before that reconciliation and the next keystroke.
      if (onFilterChange) flushSync(() => onFilterChange((event as CustomEvent<string>).detail));
    };
    const select = (event: Event) => onSelectionChange?.((event as CustomEvent<string[]>).detail);
    element.addEventListener('sort-change', sort);
    element.addEventListener('filter-change', filter);
    element.addEventListener('selection-change', select);
    return () => {
      element.removeEventListener('sort-change', sort);
      element.removeEventListener('filter-change', filter);
      element.removeEventListener('selection-change', select);
    };
  }, [onSortChange, onFilterChange, onSelectionChange]);

  return React.createElement(DataTableSpec.name, { ref: host, id, class: className, style });
});

DataTable.displayName = 'DataTable';
export default DataTable;

import { registerWebComponent } from '../../core/createWebComponent';
import { DataTableSpec, type DataTableProps } from './data-table.spec';

export { DataTableSpec, type DataTableProps };
export type { DataTableCell, DataTableColumn, DataTableRow, DataTableSort } from './model';

export const AshDataTable = registerWebComponent(DataTableSpec);

export interface DataTableElement extends HTMLElement {
  setProps(props: Partial<DataTableProps>): void;
}

export const DataTable: JSX.Component<DataTableProps> = props => {
  const element = document.createElement(DataTableSpec.name) as DataTableElement;
  element.setProps(props);
  return element;
};

export default DataTable;

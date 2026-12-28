import type { Meta, StoryObj } from '@storybook/html-vite';
import DataTable, { type DataTableProps, type DataTableElement } from './DataTable';

const meta: Meta<DataTableProps> = {
  title: 'Asharyu/DataTable',
  tags: ['autodocs'],
  render: args => {
    const element = DataTable(args) as DataTableElement;
    element.addEventListener('filter-change', event => element.setProps({filter:(event as CustomEvent).detail}));
    element.addEventListener('sort-change', event => element.setProps({sort:(event as CustomEvent).detail}));
    element.addEventListener('selection-change', event => element.setProps({selectedKeys:(event as CustomEvent).detail}));
    return element;
  },
};
export default meta;
export const Default: StoryObj<DataTableProps> = {args: { caption:'Inventory', columns:[{key:'name',label:'Item',filterable:true},{key:'qty',label:'Quantity',sortable:true}], rows:[{key:'jade',cells:{name:'Jade',qty:8}},{key:'linen',cells:{name:'Linen',qty:3}}], selectedKeys:[], filter:'' }};

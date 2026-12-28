import type { Meta, StoryObj } from '@storybook/html-vite';
import DataHeatmap, { type DataHeatmapProps, type DataHeatmapElement } from './DataHeatmap';

const meta: Meta<DataHeatmapProps> = {
  title: 'Asharyu/DataHeatmap',
  tags: ['autodocs'],
  render: args => {
    const element = DataHeatmap(args) as DataHeatmapElement;
    return element;
  },
};
export default meta;
export const Default: StoryObj<DataHeatmapProps> = {args: {caption:'Illustrative temperature',rows:[{key:'a',label:'Morning'},{key:'b',label:'Evening'}],columns:[{key:'mon',label:'Mon'},{key:'tue',label:'Tue'},{key:'wed',label:'Wed'}],values:[[12,15,20],[3,8,null]]}};

import type { Meta, StoryObj } from '@storybook/html-vite';
import DataChart, { type DataChartProps, type DataChartElement } from './DataChart';

const meta: Meta<DataChartProps> = {
  title: 'Asharyu/DataChart',
  tags: ['autodocs'],
  render: args => {
    const element = DataChart(args) as DataChartElement;
    return element;
  },
};
export default meta;
export const Default: StoryObj<DataChartProps> = {args: {caption:'Monthly variation',unit:'points',points:[{key:'a',label:'January',value:-12},{key:'b',label:'February',value:24},{key:'c',label:'March',value:0},{key:'d',label:'April',value:null}]}};

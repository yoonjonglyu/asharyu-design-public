import type { Meta, StoryObj } from '@storybook/html-vite';
import MultiSelect, { type MultiSelectProps, type MultiSelectElement } from './MultiSelect';

const meta: Meta<MultiSelectProps> = {
  title: 'Asharyu/MultiSelect',
  tags: ['autodocs'],
  render: args => {
    const element = MultiSelect(args) as MultiSelectElement;
    element.addEventListener('selection-change', event => element.setProps({selectedValues:(event as CustomEvent).detail}));
    return element;
  },
};
export default meta;
export const Default: StoryObj<MultiSelectProps> = {args: {label:'Select materials',options:[{label:'Jade',value:'jade',group:'Stone'},{label:'Linen',value:'linen',group:'Textile'},{label:'Silk',value:'silk',group:'Textile'}],selectedValues:['jade']}};

import type { Meta, StoryObj } from '@storybook/html-vite';
import TreeView, { type TreeViewProps, type TreeViewElement } from './TreeView';

const meta: Meta<TreeViewProps> = {
  title: 'Asharyu/TreeView',
  tags: ['autodocs'],
  render: args => {
    const element = TreeView(args) as TreeViewElement;
    element.addEventListener('expand-change', event => element.setProps({expandedKeys:(event as CustomEvent).detail}));
    element.addEventListener('selection-change', event => element.setProps({selectedKey:(event as CustomEvent).detail}));
    return element;
  },
};
export default meta;
export const Default: StoryObj<TreeViewProps> = {args: {label:'Project files',nodes:[{id:'src',label:'Source',children:[{id:'index',label:'Index'},{id:'theme',label:'Theme'}]},{id:'docs',label:'Documentation'}],expandedKeys:['src'],selectedKey:'index'}};

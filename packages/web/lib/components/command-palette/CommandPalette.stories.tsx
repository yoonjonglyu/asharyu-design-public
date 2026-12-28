import type { Meta, StoryObj } from '@storybook/html-vite';
import CommandPalette, { type CommandPaletteProps, type CommandPaletteElement } from './CommandPalette';

const meta: Meta<CommandPaletteProps> = {
  title: 'Asharyu/CommandPalette',
  tags: ['autodocs'],
  render: args => {
    const element = CommandPalette(args) as CommandPaletteElement;
    return element;
  },
};
export default meta;
export const Default: StoryObj<CommandPaletteProps> = {args: { label:'Find an action', options:[{label:'Open draft',value:'open',group:'Documents'},{label:'Publish',value:'publish',group:'Documents',disabled:true},{label:'Settings',value:'settings',group:'Tools'}] }};

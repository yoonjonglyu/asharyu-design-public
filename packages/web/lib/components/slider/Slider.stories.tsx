import type { Meta, StoryObj } from '@storybook/html-vite';
import Slider, { SliderProps } from './Slider';

const meta: Meta<SliderProps> = {
  title: 'Asharyu/Slider',
  tags: ['autodocs'],
  render: (args) => Slider(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['byeok', 'muk'],
    },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    disabled: { control: 'boolean' },
    onChange: { action: 'change' },
    onInput: { action: 'input' },
  },
};

export default meta;
type Story = StoryObj<SliderProps>;

/** 기본 슬라이더 (담청 그라디언트) */
export const Default: Story = {
  args: {
    value: 40,
    variant: 'byeok',
  },
};

/** 수묵 농담 슬라이더 (담묵 -> 농묵) */
export const MukVariant: Story = {
  args: {
    value: 65,
    variant: 'muk',
  },
};

/** 비활성화 상태 */
export const Disabled: Story = {
  args: {
    value: 30,
    disabled: true,
  },
};

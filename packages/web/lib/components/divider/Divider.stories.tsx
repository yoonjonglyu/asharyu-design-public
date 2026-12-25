import type { Meta, StoryObj } from '@storybook/html-vite';
import Divider, { DividerProps } from './Divider';

const meta: Meta<DividerProps> = {
  title: 'Asharyu/Divider',
  tags: ['autodocs'],
  render: (args) => Divider(args) as unknown as HTMLElement,
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    nongdam: {
      control: { type: 'select' },
      options: ['dam', 'jung', 'nong'],
    },
  },
};

export default meta;
type Story = StoryObj<DividerProps>;

/** 기본 가로 구분선 (담묵 淡墨) */
export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    nongdam: 'dam',
  },
};

/** 라벨이 있는 구분선 */
export const WithLabel: Story = {
  render: () => {
    return (
      <div style="width: 100%; max-width: 400px;">
        <Divider nongdam="jung">또는 (또 다른 화두)</Divider>
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 농담(濃淡) 레벨 비교 */
export const NongdamLevels: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 8px; width: 100%; max-width: 400px;">
        <span style="font-size: 12px; color: #888;">담묵 (淡墨 - 연한 선)</span>
        <Divider nongdam="dam" />
        <span style="font-size: 12px; color: #888;">중묵 (中墨 - 기준 선)</span>
        <Divider nongdam="jung" />
        <span style="font-size: 12px; color: #888;">농묵 (濃墨 - 짙은 선)</span>
        <Divider nongdam="nong" />
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 세로 구분선 (Vertical) */
export const Vertical: Story = {
  render: () => {
    return (
      <div style="display: flex; align-items: center; font-size: 14px;">
        <span>산수화</span>
        <Divider orientation="vertical" nongdam="jung" />
        <span>사군자</span>
        <Divider orientation="vertical" nongdam="jung" />
        <span>문인화</span>
      </div>
    ) as unknown as HTMLElement;
  },
};

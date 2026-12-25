import type { Meta, StoryObj } from '@storybook/html-vite';
import Switch, { SwitchProps } from './Switch';

const meta: Meta<SwitchProps> = {
  title: 'Asharyu/Switch',
  tags: ['autodocs'],
  render: (args) => Switch(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      description: '크기 규격 (sm, md, lg)',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      description: '색상 계열 (byeok: 목 담청, muk: 심묵)',
      control: { type: 'select' },
      options: ['byeok', 'muk'],
    },
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj<SwitchProps>;

/** 기본 상태 (Default Off) */
export const Default: Story = {
  args: {
    label: '수묵 모드 (음 陰)',
    size: 'md',
    variant: 'byeok',
  },
};

/** 켜짐 상태 (Checked On - Byeok) */
export const Checked: Story = {
  args: {
    label: '담청의 생기 활성화 (양 陽)',
    checked: true,
    size: 'md',
    variant: 'byeok',
  },
};

/** 심묵색 토글 (Checked On - Muk) */
export const MukVariant: Story = {
  args: {
    label: '심연 묵향 모드',
    checked: true,
    variant: 'muk',
  },
};

/** 크기별 비교 (Sizes: sm, md, lg) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 14px;">
        <Switch size="sm" checked label="소(小) - sm" />
        <Switch size="md" checked label="중(中) - md (기본)" />
        <Switch size="lg" checked label="대(大) - lg" />
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 비활성화 상태 (Disabled) */
export const Disabled: Story = {
  args: {
    label: '전환 불가 상태',
    checked: true,
    disabled: true,
  },
};

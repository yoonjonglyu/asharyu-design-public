import type { Meta, StoryObj } from '@storybook/html-vite';
import Checkbox, { CheckboxProps } from './Checkbox';

const meta: Meta<CheckboxProps> = {
  title: 'Asharyu/Checkbox',
  tags: ['autodocs'],
  render: (args) => Checkbox(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      description: '크기 규격 (sm: 16px, md: 20px, lg: 24px)',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      description: '인디케이터 색상 계열 (byeok: 목 담청, muk: 심묵)',
      control: { type: 'select' },
      options: ['byeok', 'muk'],
    },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    hasError: { control: 'boolean' },
    label: { control: 'text' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj<CheckboxProps>;

/** 기본 상태 (Default Unchecked) */
export const Default: Story = {
  args: {
    label: '수묵의 여백을 보존하는 것에 동의합니다.',
    size: 'md',
    variant: 'byeok',
  },
};

/** 체크된 상태 (Checked - Byeok) */
export const Checked: Story = {
  args: {
    label: '선택된 항목 (담청색)',
    checked: true,
    variant: 'byeok',
  },
};

/** 심묵색 체크 (Checked - Muk) */
export const MukVariant: Story = {
  args: {
    label: '심묵(深墨)의 기운으로 서약함',
    checked: true,
    variant: 'muk',
  },
};

/** 부분 선택 상태 (Indeterminate) */
export const Indeterminate: Story = {
  args: {
    label: '일부 서화 작품 선택됨',
    indeterminate: true,
  },
};

/** 크기별 비교 (Sizes: sm, md, lg) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <Checkbox size="sm" checked label="소(小) - sm 16px" />
        <Checkbox size="md" checked label="중(中) - md 20px (기본)" />
        <Checkbox size="lg" checked label="대(大) - lg 24px" />
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 오류 상태 (Error) */
export const HasError: Story = {
  args: {
    label: '필수 이용 약관에 동의하여 주십시오.',
    hasError: true,
  },
};

/** 기운이 막힌 상태 (Disabled) */
export const Disabled: Story = {
  args: {
    label: '수정이 불가한 불변의 조약',
    checked: true,
    disabled: true,
  },
};

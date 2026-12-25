import type { Meta, StoryObj } from '@storybook/html-vite';
import Input, { InputProps } from './Input';

const meta: Meta<InputProps> = {
  title: 'Asharyu/Input',
  tags: ['autodocs'],
  render: (args) => Input(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      description: '입력창 크기 (sm: 32px, md: 40px, lg: 48px)',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      description: '포커스 시 나타날 번짐(Bleed) 기운입니다.',
      control: { type: 'select' },
      options: ['byeok', 'ja'],
    },
    hasError: { control: 'boolean' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onInput: { action: 'input' },
    onChange: { action: 'change' },
    onClear: { action: 'clear' },
  },
};

export default meta;
type Story = StoryObj<InputProps>;

/** 기본 입력창 (Standard md) */
export const Default: Story = {
  args: {
    placeholder: '텍스트를 입력하십시오...',
    size: 'md',
    variant: 'byeok',
  },
};

/** 검색 접두사 (Prefix Icon) */
export const WithPrefix: Story = {
  args: {
    placeholder: '산수화 검색...',
    prefix: '🔍',
    size: 'md',
    variant: 'byeok',
  },
};

/** 단위 접미사 (Suffix) */
export const WithSuffix: Story = {
  args: {
    value: '500',
    suffix: '냥(兩)',
    size: 'md',
  },
};

/** 지우기 버튼 (Clearable) */
export const Clearable: Story = {
  args: {
    value: '지울 수 있는 글귀',
    clearable: true,
    size: 'md',
  },
};

/** 크기별 비교 (Sizes: sm, md, lg) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 12px; max-width: 320px;">
        <Input size="sm" placeholder="소(小) - sm 32px" />
        <Input size="md" placeholder="중(中) - md 40px (기본)" />
        <Input size="lg" placeholder="대(大) - lg 48px" />
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 자(紫)의 기운 포커스 */
export const JaFocus: Story = {
  args: {
    placeholder: '탐색하고자 하는 진리를 입력하십시오...',
    variant: 'ja',
  },
};

/** 오류 상태 (Error) */
export const HasError: Story = {
  args: {
    value: '잘못된 입력값',
    hasError: true,
  },
};

/** 기운이 막힌 상태 (Disabled) */
export const Disabled: Story = {
  args: {
    value: '지금은 기운이 흐르지 않습니다.',
    disabled: true,
  },
};

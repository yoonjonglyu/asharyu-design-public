import type { Meta, StoryObj } from '@storybook/html-vite';
import Radio, { RadioProps } from './Radio';

const meta: Meta<RadioProps> = {
  title: 'Asharyu/Radio',
  tags: ['autodocs'],
  render: (args) => Radio(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      description: '크기 규격 (sm: 16px, md: 20px, lg: 24px)',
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
    hasError: { control: 'boolean' },
    label: { control: 'text' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj<RadioProps>;

/** 기본 선택 상태 */
export const Default: Story = {
  args: {
    label: '담채화 (淡彩畵) - 맑고 옅은 채색',
    size: 'md',
    variant: 'byeok',
    checked: true,
  },
};

/** 심묵색 라디오 (Muk Variant) */
export const MukVariant: Story = {
  args: {
    label: '진묵(眞墨) - 순수한 흑백의 미학',
    size: 'md',
    variant: 'muk',
    checked: true,
  },
};

/** 라디오 그룹 예시 (Radio Group) */
export const RadioGroup: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <Radio name="style" value="1" checked label="산수화 (자연의 섭리)" />
        <Radio name="style" value="2" label="사군자 (지조와 절개)" />
        <Radio name="style" value="3" label="풍속화 (인간의 삶)" />
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 크기별 비교 (Sizes: sm, md, lg) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 14px;">
        <Radio size="sm" checked label="소(小) - sm 16px" />
        <Radio size="md" checked label="중(中) - md 20px (기본)" />
        <Radio size="lg" checked label="대(大) - lg 24px" />
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 오류 상태 (Error) */
export const HasError: Story = {
  args: {
    label: '하나의 화두를 반드시 선택하여 주십시오.',
    hasError: true,
  },
};

/** 기운이 막힌 상태 (Disabled) */
export const Disabled: Story = {
  args: {
    label: '비활성화된 선택지',
    checked: true,
    disabled: true,
  },
};

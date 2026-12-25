import type { Meta, StoryObj } from '@storybook/html-vite';
import Select, { SelectProps } from './Select';
import Field from '../field/Field';

const artOptions = [
  { label: '산수화 (山水畫) - 자연의 숨결', value: 'sansu' },
  { label: '사군자 (四君子) - 고결한 지조', value: 'sagunja' },
  { label: '문인화 (文人畫) - 시와 묵향', value: 'munin' },
  { label: '풍속화 (風俗畫) - 삶의 해학과 정취', value: 'pungsok' },
  { label: '민화 (民畫) - 백성의 소망', value: 'minhwa' },
];

const meta: Meta<SelectProps> = {
  title: 'Asharyu/Select',
  tags: ['autodocs'],
  render: (args) => Select(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      description: '크기 규격 (sm: 32px, md: 40px, lg: 48px)',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      description: '포커스 시 나타날 번짐(Bleed) 기운입니다.',
      control: { type: 'select' },
      options: ['byeok', 'ja'],
    },
    hasError: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj<SelectProps>;

/** 기본 선택창 (Standard md) */
export const Default: Story = {
  args: {
    placeholder: '화풍(畵風)을 선택하십시오...',
    options: artOptions,
    size: 'md',
    variant: 'byeok',
  },
};

/** 크기별 비교 (Sizes: sm, md, lg) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 14px; max-width: 320px;">
        <div>
          <span style="font-size: 12px; color: #888;">소(小) - sm 32px</span>
          <Select size="sm" placeholder="화풍 선택 (소)" options={artOptions} />
        </div>
        <div>
          <span style="font-size: 12px; color: #888;">중(中) - md 40px (기본)</span>
          <Select size="md" placeholder="화풍 선택 (중)" options={artOptions} />
        </div>
        <div>
          <span style="font-size: 12px; color: #888;">대(大) - lg 48px</span>
          <Select size="lg" placeholder="화풍 선택 (대)" options={artOptions} />
        </div>
      </div>
    ) as unknown as HTMLElement;
  },
};

/** Field 컴포넌트와의 결합 (Field + Select) */
export const CombinedWithField: Story = {
  render: () => {
    return (
      <div style="max-width: 360px;">
        <Field
          label="작품 장르"
          required={true}
          helperText="출품할 작품의 기본 화풍을 지정하십시오."
        >
          <Select placeholder="장르 선택..." options={artOptions} />
        </Field>
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 자(紫)의 기운 포커스 */
export const JaFocus: Story = {
  args: {
    placeholder: '사색의 주제를 선택하십시오...',
    options: artOptions,
    variant: 'ja',
  },
};

/** 오류 상태 (Error) */
export const HasError: Story = {
  args: {
    placeholder: '필수 선택 항목입니다...',
    options: artOptions,
    hasError: true,
  },
};

/** 기운이 막힌 상태 (Disabled) */
export const Disabled: Story = {
  args: {
    value: 'sansu',
    options: artOptions,
    disabled: true,
  },
};

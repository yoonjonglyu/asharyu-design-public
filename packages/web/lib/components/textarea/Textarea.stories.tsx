import type { Meta, StoryObj } from '@storybook/html-vite';
import Textarea, { TextareaProps } from './Textarea';

const meta: Meta<TextareaProps> = {
  title: 'Asharyu/Textarea',
  tags: ['autodocs'],
  render: (args) => Textarea(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      description: '크기 규격 (sm, md, lg)',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      description: '포커스 시 나타날 번짐(Bleed) 기운입니다.',
      control: { type: 'select' },
      options: ['byeok', 'ja'],
    },
    resize: {
      description: '크기 조절 핸들 허용 방향',
      control: { type: 'select' },
      options: ['none', 'vertical', 'horizontal', 'both'],
    },
    rows: { control: { type: 'number' } },
    hasError: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onInput: { action: 'input' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj<TextareaProps>;

/** 기본 다행 입력창 (Default md) */
export const Default: Story = {
  args: {
    placeholder: '마음 속의 생각을 자유로이 풀어놓으십시오...',
    rows: 4,
    size: 'md',
    variant: 'byeok',
    resize: 'vertical',
  },
};

/** 자(紫)의 기운 포커스 */
export const JaFocus: Story = {
  args: {
    placeholder: '깊은 철학적 사색을 기록하십시오...',
    rows: 4,
    variant: 'ja',
  },
};

/** 크기 조절 금지 (Resize None) */
export const FixedSize: Story = {
  args: {
    placeholder: '크기가 고정된 서술 영역입니다.',
    rows: 3,
    resize: 'none',
  },
};

/** 크기별 비교 (Sizes: sm, md, lg) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; flex-direction: column; gap: 16px; max-width: 400px;">
        <div>
          <span style="font-size: 12px; color: #888;">소(小) - sm</span>
          <Textarea size="sm" rows={2} placeholder="간결한 메모..." />
        </div>
        <div>
          <span style="font-size: 12px; color: #888;">중(中) - md (기본)</span>
          <Textarea size="md" rows={3} placeholder="일반적인 서술..." />
        </div>
        <div>
          <span style="font-size: 12px; color: #888;">대(大) - lg</span>
          <Textarea size="lg" rows={4} placeholder="장문의 기록..." />
        </div>
      </div>
    ) as unknown as HTMLElement;
  },
};

/** 오류 상태 (Error) */
export const HasError: Story = {
  args: {
    value: '규격에 맞지 않는 잘못된 문장이 기록되었습니다.',
    rows: 3,
    hasError: true,
  },
};

/** 기운이 막힌 상태 (Disabled) */
export const Disabled: Story = {
  args: {
    value: '지금은 기록할 수 없는 상태입니다.',
    rows: 3,
    disabled: true,
  },
};

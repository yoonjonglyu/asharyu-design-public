import type { Meta, StoryObj } from '@storybook/html-vite';
import Field, { FieldProps } from './Field';
import Input from '../input/Input';
import Layout from '../layout/Layout';

const meta: Meta<FieldProps> = {
  title: 'Asharyu/Field',
  tags: ['autodocs'],
  render: (args) => (
    <div style={{ maxWidth: '420px', width: '100%', padding: '24px' }}>
      {Field({
        ...args,
        children: <Input placeholder="기운을 입력하세요..." />,
      }) as any}
    </div>
  ) as any,
  argTypes: {
    label: { control: 'text', description: '필드 상단 라벨' },
    required: { control: 'boolean', description: '화(火)의 붉은 묵점 필수 표시' },
    helperText: { control: 'text', description: '도움말 문구' },
    errorMessage: { control: 'text', description: '에러 문구' },
    error: { control: 'boolean', description: '에러 상태' },
    success: { control: 'boolean', description: '성공 상태' },
  },
};

export default meta;
type Story = StoryObj<FieldProps>;

/** 기본 폼 필드 */
export const Default: Story = {
  args: {
    label: '사용자 성함',
    required: true,
    helperText: '실명을 입력해 주십시오.',
  },
};

/** 에러 상태 (화 火의 경고) */
export const WithError: Story = {
  args: {
    label: '전자우편 (E-mail)',
    required: true,
    error: true,
    errorMessage: '올바른 전자우편 형식이 아닙니다.',
  },
};

/** 글자 수 카운터 포함 */
export const WithCounter: Story = {
  args: {
    label: '한 줄 소개',
    required: false,
    helperText: '자신을 나타내는 짧은 문구를 남겨주세요.',
    count: { current: 18, max: 50 },
  },
};

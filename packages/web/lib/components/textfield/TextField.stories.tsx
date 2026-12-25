import type { Meta, StoryObj } from '@storybook/html-vite';
import TextField, { TextFieldProps } from './TextField';
import Layout from '../layout/Layout';

const meta: Meta<TextFieldProps> = {
  title: 'Asharyu/TextField',
  tags: ['autodocs'],
  render: (args) => TextField(args) as unknown as HTMLElement,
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
    required: { control: 'boolean' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    error: { control: 'boolean' },
    multiline: { control: 'boolean' },
    rows: { control: { type: 'number', min: 1, max: 10 } },
    onChange: { action: 'changed' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    helperText: { control: 'text' },
    errorMessage: { control: 'text' },
    successMessage: { control: 'text' },
    count: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<TextFieldProps>;

/** 기본 텍스트 필드 (벽 碧 기운) */
export const ByeokFocus: Story = {
  args: {
    label: '필명(筆名)',
    placeholder: '당신의 호를 입력하십시오...',
    variant: 'byeok',
  },
};

/** 필수 입력 (화 火 붉은 점 표시) */
export const RequiredField: Story = {
  args: {
    label: '성명(姓名)',
    placeholder: '성함을 입력하십시오...',
    required: true,
    helperText: '반드시 입력해야 하는 필수 항목입니다.',
  },
};

/** 지우기 버튼과 접두사 (Prefix & Clearable) */
export const WithPrefixAndClearable: Story = {
  args: {
    label: '묵향 검색',
    placeholder: '검색어를 입력하십시오...',
    prefix: '🔍',
    value: '추사 김정희',
    clearable: true,
  },
};

/** 글자 수 카운터 (Counter) */
export const WithCounter: Story = {
  args: {
    label: '한 줄 소개',
    placeholder: '자신을 한 줄로 표현하십시오...',
    value: '수묵의 깊이와 한지의 여백을 사랑하는 서예가',
    count: '24 / 50',
    helperText: '최대 50자까지 입력 가능합니다.',
  },
};

/** 보조 텍스트와 성공 상태 */
export const WithSuccess: Story = {
  args: {
    label: '계정 명칭',
    value: 'muk_artist_01',
    successMessage: '사용 가능한 아름다운 호입니다.',
  },
};

/** 화(火)의 기운: 경고를 알리는 에러 상태 */
export const ErrorState: Story = {
  args: {
    label: '비밀번호',
    placeholder: '기운이 충돌합니다...',
    error: true,
    errorMessage: '비밀번호가 오행의 조화를 이루지 못합니다.',
    value: '잘못된기운',
  },
};

/** 막힌 기운 (Disabled) */
export const Disabled: Story = {
  args: {
    label: '닫힌 통로',
    value: '지금은 기운이 흐르지 않습니다.',
    disabled: true,
  },
};

/** 읽기 전용 (Read-Only) */
export const ReadOnly: Story = {
  args: {
    label: '불변의 기록',
    value: '이 기록은 영원히 변치 않습니다.',
    readOnly: true,
  },
};

/** 여러 줄 입력 (Multiline / Textarea 모드) */
export const Multiline: Story = {
  args: {
    label: '수묵화 설명',
    placeholder: '수묵화에 담긴 깊은 의미를 서술하십시오...',
    multiline: true,
    rows: 4,
    count: '0 / 200',
    helperText: '당신의 필치로 그림을 설명해 주세요.',
  },
};

/** 다양한 TextField 조합 */
export const AllTextFields: Story = {
  render: () => (
    <Layout direction="column" gap="large">
      <TextField label="필명" placeholder="호" variant="byeok" />
      <TextField label="필수 항목" placeholder="성명" required helperText="필수 입력 항목" />
      <TextField label="검색" prefix="🔍" value="추사 김정희" clearable />
      <TextField label="비밀번호" placeholder="경고" error errorMessage="오행 불균형" />
      <TextField label="닫힌 통로" value="비활성화" disabled />
      <TextField label="수묵화 설명" placeholder="의미" multiline rows={3} count="12 / 100" helperText="깊은 의미" />
    </Layout>
  ) as unknown as HTMLElement,
};

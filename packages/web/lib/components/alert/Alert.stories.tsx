import type { Meta, StoryObj } from '@storybook/html-vite';
import Alert, { AlertProps } from './Alert';

const meta: Meta<AlertProps> = {
  title: 'Asharyu/Alert',
  tags: ['autodocs'],
  render: (args) => Alert(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['wood', 'fire', 'earth', 'water', 'nok'],
    },
    onClose: { action: 'closed' },
  },
};

export default meta;
type Story = StoryObj<AlertProps>;

export const Default: Story = {
  args: {
    title: '기운의 흐름',
    children: '디자인 시스템 asharyu는 동양의 미학을 현대적으로 해석합니다.',
    variant: 'wood',
  },
};

export const Success: Story = {
  args: {
    title: '상생(相生)의 결과',
    children: '작업이 안정적으로 완료되어 평온한 상태에 도달했습니다.',
    variant: 'nok',
  },
};

export const Danger: Story = {
  args: {
    title: '상극(相剋)의 경고',
    children: '기운이 충돌하고 있습니다. 입력 정보를 다시 확인하십시오.',
    variant: 'fire',
    onClose: () => {},
  },
};

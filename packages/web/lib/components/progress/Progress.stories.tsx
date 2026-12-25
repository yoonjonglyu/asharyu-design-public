import type { Meta, StoryObj } from '@storybook/html-vite';
import Progress, { ProgressProps } from './Progress';
import Layout from '../layout/Layout';

const meta: Meta<ProgressProps> = {
  title: 'Asharyu/Progress',
  tags: ['autodocs'],
  render: (args) => Progress(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: 'select',
      options: ['wood', 'fire', 'earth', 'metal', 'water', 'nok'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    value: { control: { type: 'range', min: 0, max: 100 } },
  },
};

export default meta;
type Story = StoryObj<ProgressProps>;

/** 목(木)의 기운: 성장의 진행 */
export const WoodGrowth: Story = {
  args: {
    value: 65,
    variant: 'wood',
    label: '기운의 성장',
    showValue: true,
  },
};

/** 녹(綠)의 기운: 안정적인 완료에 가까운 상태 */
export const SuccessNok: Story = {
  args: {
    value: 100,
    variant: 'nok',
    label: '상생의 결실',
    showValue: true,
  },
};

/** 다양한 크기와 기운의 조화 */
export const Harmony: Story = {
  render: () => (
    <Layout direction="column" gap="large">
      <Progress value={30} variant="water" size="small" label="고요한 흐름" />
      <Progress value={50} variant="fire" size="medium" label="경고의 확산" />
      <Progress value={80} variant="earth" size="large" label="대지의 머무름" showValue />
    </Layout>
  ) as any,
};

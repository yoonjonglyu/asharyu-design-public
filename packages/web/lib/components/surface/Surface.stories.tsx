import type { Meta, StoryObj } from '@storybook/html-vite';
import Surface, { SurfaceProps } from './Surface';
import Typography from '../typography/Typography';
import Layout from '../layout/Layout';
import Button from '../button/Button';

const meta: Meta<SurfaceProps> = {
  title: 'Asharyu/Surface',
  tags: ['autodocs'],
  render: (args) => Surface(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: 'select',
      options: ['subtle', 'soft', 'primary', 'deep', 'sharp'],
      description: '토(土)의 기운 강도를 결정합니다.',
    },
    void: {
      control: 'select',
      options: ['none', 'small', 'medium', 'large'],
    },
    pressure: {
      control: 'select',
      options: ['none', 'fine', 'medium'],
    },
    bleed: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<SurfaceProps>;

/** 가장 기본적인 대지의 기운 */
export const Subtle: Story = {
  args: {
    variant: 'subtle',
    children: (
      <Typography variant="body1">
        가장 부드러운 대지의 기운 위에 정보가 평온하게 머무릅니다.
      </Typography>
    ),
  },
};

/** 정보를 강조하는 깊은 대지 */
export const DeepSurface: Story = {
  args: {
    variant: 'primary',
    void: 'large',
    bleed: true,
    children: (
      <Layout direction="column" gap="medium">
        <Typography variant="h5">조화와 머무름</Typography>
        <Typography variant="body2">
          강한 토(土)의 기운은 요소들 사이의 불협화음을 잠재우고 질서를 부여합니다.
        </Typography>
        <Button variant="metal" pressure="light">결단 내리기</Button>
      </Layout>
    ),
  },
};

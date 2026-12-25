import type { Meta, StoryObj } from '@storybook/html-vite';
import Popover, { PopoverProps } from './Popover';
import Button from '../button/Button';
import Typography from '../typography/Typography';
import Layout from '../layout/Layout';

const meta: Meta<PopoverProps> = {
  title: 'Asharyu/Popover',
  tags: ['autodocs'],
  render: (args) => (
    <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {Popover(args) as any}
    </div>
  ) as unknown as HTMLElement,
  argTypes: {
    position: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    variant: {
      control: 'select',
      options: ['earth', 'water'],
    },
    isOpen: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<PopoverProps>;

/** 토(土)의 기운: 안정적인 설정 공간 */
export const Default: Story = {
  args: {
    position: 'bottom',
    variant: 'earth',
    trigger: <Button variant="metal">설정 열기</Button>,
    children: (
      <Layout direction="column" gap="medium">
        <Typography variant="h6">공간의 질서</Typography>
        <Typography variant="body2">
          이곳에서 요소들의 기운을 조절할 수 있습니다. 여백과 필압의 조화를 느껴보십시오.
        </Typography>
        <Button variant="wood" pressure="light">적용 (木)</Button>
      </Layout>
    ),
  },
};

/** 수(水)의 기운: 부드러운 정보의 주석 */
export const InfoFlow: Story = {
  args: {
    position: 'right',
    variant: 'water',
    trigger: <span style={{ borderBottom: '1px dashed', cursor: 'pointer' }}>용어 정의</span>,
    children: (
      <Typography variant="body3">
        <b>상생(相生):</b> 오행이 서로를 돕고 촉진하며 순환하는 긍정적인 관계를 의미합니다.
      </Typography>
    ),
  },
};

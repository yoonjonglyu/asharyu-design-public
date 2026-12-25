import type { Meta, StoryObj } from '@storybook/html-vite';
import Layout, { LayoutProps } from './Layout';
import Box from '../box/Box';
import Button from '../button/Button';
import Alert from '../alert/Alert';

const meta: Meta<LayoutProps> = {
  title: 'Asharyu/Layout',
  tags: ['autodocs'],
  render: (args) => Layout(args) as unknown as HTMLElement,
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'] },
    justify: { control: 'select', options: ['start', 'center', 'end', 'between', 'around'] },
    align: { control: 'select', options: ['start', 'center', 'end', 'stretch'] },
    gap: { control: 'select', options: ['none', 'small', 'medium', 'large', 'huge'] },
    wrap: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<LayoutProps>;

/** 컴포넌트들이 조화롭게 배치된 예시 */
export const DashboardLayout: Story = {
  args: {
    direction: 'column',
    gap: 'large',
    children: (
      <Box void="medium" pressure="fine" bleed>
        <Layout direction="column" gap="medium">
          <Alert title="시스템 기운 감지" variant="wood">
            현재 서비스의 기운이 매우 원활합니다.
          </Alert>
          <Layout direction="row" justify="between" align="center">
            <h4 style={{ margin: 0 }}>관리자 조작판</h4>
            <Layout direction="row" gap="small">
              <Button variant="metal" pressure="light">임시 저장</Button>
              <Button variant="wood" pressure="heavy">기운 배포 (木)</Button>
            </Layout>
          </Layout>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <Box void="small" pressure="fine">상생의 지표</Box>
            <Box void="small" pressure="fine">상극의 경계</Box>
          </div>
        </Layout>
      </Box>
    ),
  },
};

/** 수평 흐름 (Water Flow) */
export const HorizontalFlow: Story = {
  args: {
    direction: 'row',
    justify: 'center',
    gap: 'medium',
    children: (
      <>
        <Button variant="water">심묵 (水)</Button>
        <Button variant="earth">담황 (土)</Button>
        <Button variant="fire">연적 (火)</Button>
      </>
    ),
  },
};

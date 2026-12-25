import type { Meta, StoryObj } from '@storybook/html-vite';
import Box, { BoxProps } from './Box';
import Button from '../button/Button';

const meta: Meta<BoxProps> = {
  title: 'Asharyu/Box',
  tags: ['autodocs'],
  render: (args) => Box(args) as unknown as HTMLElement,
  argTypes: {
    void: {
      description: '정보가 숨 쉴 수 있는 여백(Void)의 크기를 조절합니다.',
      control: { type: 'select' },
      options: ['none', 'small', 'medium', 'large', 'huge'],
    },
    pressure: {
      description: '테두리 묵선의 굵기를 정의합니다.',
      control: { type: 'select' },
      options: ['none', 'fine', 'bold'],
    },
    bleed: {
      description: '은은한 수묵의 번짐 효과 여부입니다.',
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<BoxProps>;

/** 한지의 결이 느껴지는 기본 컨테이너 */
export const Default: Story = {
  args: {
    void: 'medium',
    pressure: 'fine',
    children: '이곳은 정보가 머무는 공간입니다. 여백을 통해 시각적 긴장을 해소합니다.',
  },
};

/** 기운이 가득 찬 구성 (Box 내부에 Button 배치) */
export const WithContent: Story = {
  args: {
    void: 'large',
    pressure: 'fine',
    bleed: true,
    children: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ margin: 0 }}>기운생동(氣韻生動)</h3>
        <p style={{ margin: 0 }}>살아있는 기운이 화면에 가득합니다.</p>
        <Button variant="wood">시작하기 (木)</Button>
      </div>
    ),
  },
};

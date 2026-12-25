import type { Meta, StoryObj } from '@storybook/html-vite';
import Badge, { BadgeProps } from './Badge';
import Layout from '../layout/Layout';

const meta: Meta<BadgeProps> = {
  title: 'Asharyu/Badge',
  tags: ['autodocs'],
  render: (args) => Badge(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      description: '오행(五行) 및 시맨틱 상태 색상을 선택합니다.',
      control: 'select',
      options: ['wood', 'fire', 'earth', 'metal', 'water', 'nok', 'primary', 'secondary', 'danger', 'info', 'success'],
    },
    size: {
      description: '배지 크기 (엄격한 높이 고정으로 DOM 레이아웃 시프트 0)',
      control: 'select',
      options: ['sm', 'md'],
    },
    rounded: {
      description: '완전한 알약형 둥근 모서리 적용 여부',
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<BadgeProps>;

export const Default: Story = {
  args: {
    children: '새로운 소식 (木)',
    variant: 'wood',
    size: 'md',
    rounded: false,
  },
};

/** 오행의 모든 기운을 담은 배지 모음 */
export const AllVariants: Story = {
  render: () => (
    <Layout direction="row" gap="small" wrap>
      <Badge variant="wood">목(木) - 시작</Badge>
      <Badge variant="fire">화(火) - 경고</Badge>
      <Badge variant="earth">토(土) - 머무름</Badge>
      <Badge variant="metal">금(金) - 결단</Badge>
      <Badge variant="water">수(水) - 정보</Badge>
      <Badge variant="nok">녹(綠) - 상생</Badge>
    </Layout>
  ) as any,
};

/** W3C 표준 Custom Element (<ash-badge>) 직접 렌더링 예시 */
export const WebComponent: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '12px';
    container.style.flexWrap = 'wrap';
    container.innerHTML = `
      <ash-badge variant="wood">웹 컴포넌트 목(木)</ash-badge>
      <ash-badge variant="fire">웹 컴포넌트 화(火)</ash-badge>
      <ash-badge variant="earth">웹 컴포넌트 토(土)</ash-badge>
      <ash-badge variant="metal">웹 컴포넌트 금(金)</ash-badge>
      <ash-badge variant="water">웹 컴포넌트 수(水)</ash-badge>
    `;
    return container;
  },
};

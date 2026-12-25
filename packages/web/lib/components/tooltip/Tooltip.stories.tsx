import type { Meta, StoryObj } from '@storybook/html-vite';
import Tooltip, { TooltipProps } from './Tooltip';
import Button from '../button/Button';
import Layout from '../layout/Layout';

const meta: Meta<TooltipProps> = {
  title: 'Asharyu/Tooltip',
  tags: ['autodocs'],
  render: (args) => {
    const container = document.createElement('div');
    container.style.cssText = 'padding: 60px 40px; display: flex; align-items: center; justify-content: center;';
    const tooltipEl = Tooltip(args);
    if (tooltipEl) container.appendChild(tooltipEl as unknown as HTMLElement);
    return container;
  },
  argTypes: {
    position: {
      description: '툴팁이 나타날 방향 (상·하·좌·우)',
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    variant: {
      description: '오행(五行)과 오간색의 기운을 담은 툴팁 테마',
      control: 'select',
      options: ['water', 'wood', 'fire', 'ja', 'dark'],
    },
    content: {
      description: '툴팁 안내 텍스트',
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<TooltipProps>;

/** 1. 기본 한지 묵선 툴팁 (Water / Top) */
export const Default: Story = {
  args: {
    position: 'top',
    variant: 'water',
    content: '수묵의 깊이를 더하는 정갈한 주석입니다.',
    children: (
      <span style={{ textDecoration: 'underline dotted', cursor: 'help', padding: '4px 8px', fontSize: '14px' }}>
        도움말 확인 (Hover)
      </span>
    ),
  },
};

/** 2. 4가지 방향 (상·하·좌·우) 한눈에 확인 */
export const AllPositions: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.cssText = 'padding: 80px 100px; display: flex; align-items: center; justify-content: center;';

    const layout = (
      <Layout direction="row" gap="large" justify="center" align="center" wrap>
        <Tooltip position="left" variant="water" content="좌측의 기운 (Left)">
          <Button variant="metal" size="sm">Left</Button>
        </Tooltip>
        <Tooltip position="top" variant="wood" content="상단의 기운 (Top)">
          <Button variant="wood" size="sm">Top</Button>
        </Tooltip>
        <Tooltip position="bottom" variant="ja" content="하단의 기운 (Bottom)">
          <Button variant="metal" size="sm">Bottom</Button>
        </Tooltip>
        <Tooltip position="right" variant="fire" content="우측의 기운 (Right)">
          <Button variant="fire" size="sm">Right</Button>
        </Tooltip>
      </Layout>
    ) as unknown as HTMLElement;

    container.appendChild(layout);
    return container;
  },
};

/** 3. 오행 및 고대비 테마 변주 (Variants) */
export const Variants: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.cssText = 'padding: 80px 60px; display: flex; align-items: center; justify-content: center;';

    const layout = (
      <Layout direction="row" gap="large" justify="center" align="center" wrap>
        <Tooltip position="top" variant="water" content="수(水): 맑고 고요한 정보">
          <Button variant="metal" size="sm">수(水)</Button>
        </Tooltip>
        <Tooltip position="top" variant="wood" content="목(木): 성장과 안내 가이드">
          <Button variant="wood" size="sm">목(木)</Button>
        </Tooltip>
        <Tooltip position="top" variant="fire" content="화(火): 상극의 주의 및 경고">
          <Button variant="fire" size="sm">화(火)</Button>
        </Tooltip>
        <Tooltip position="top" variant="ja" content="자(紫): 심화 계층의 신비로운 지표">
          <Button variant="secondary" size="sm">자(紫)</Button>
        </Tooltip>
        <Tooltip position="top" variant="dark" content="흑(黑): 높은 시인성의 정통 묵빛">
          <Button variant="primary" size="sm">흑묵(黑)</Button>
        </Tooltip>
      </Layout>
    ) as unknown as HTMLElement;

    container.appendChild(layout);
    return container;
  },
};

/** 4. W3C 표준 Custom Element (<ash-tooltip>) 직접 렌더링 예시 */
export const WebComponent: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.cssText = 'padding: 60px 40px; text-align: center;';
    container.innerHTML = `
      <ash-tooltip content="웹 컴포넌트로 선언된 툴팁입니다." position="top" variant="wood">
        <button style="padding: 8px 16px; border-radius: 6px; cursor: pointer; border: 1px solid #7ba2be; background: #ecf2f6; color: #2c4d6f; font-weight: 600;">
          Web Component Hover
        </button>
      </ash-tooltip>
    `;
    return container;
  },
};

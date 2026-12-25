import type { Meta, StoryObj } from '@storybook/html-vite';
import Button, { ButtonProps } from './Button';

const meta: Meta<ButtonProps> = {
  title: 'Asharyu/Button',
  tags: ['autodocs'],
  render: (args) => Button(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      description: '오행(五行) 및 시맨틱 변형을 선택합니다.',
      control: { type: 'select' },
      options: ['wood', 'fire', 'earth', 'metal', 'water', 'ghost', 'primary', 'secondary', 'danger'],
    },
    size: {
      description: '버튼의 크기(엄격한 높이 고정으로 DOM 레이아웃 시프트 0)를 선택합니다.',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    pressure: {
      description: '필압의 강약을 조절하여 선의 굵기를 결정합니다.',
      control: { type: 'select' },
      options: ['light', 'heavy', 'dynamic'],
    },
    kiun: {
      description: '상생과 상극의 흐름에 따른 인터랙션 속도를 정의합니다.',
      control: { type: 'select' },
      options: ['gentle', 'sharp', 'spread'],
    },
    bleed: {
      description: '담채의 번짐 효과를 적용하여 수묵의 질감을 더합니다.',
      control: 'boolean'
    },
    rounded: { control: 'boolean', description: '버튼의 모서리를 둥글게 만듭니다.' },
    disabled: { control: 'boolean' },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<ButtonProps>;

/** 목(木)의 기운: 새로운 시작과 긍정적인 액션 */
export const WoodAction: Story = {
  args: {
    children: '새로운 시작 (木)',
    variant: 'wood',
    size: 'md',
    pressure: 'light',
    kiun: 'gentle',
    bleed: true,
    rounded: false,
  },
};

/** 화(火)의 기운: 위험을 알리는 확산의 에너지 */
export const FireDanger: Story = {
  args: {
    children: '상극의 경고 (火)',
    variant: 'fire',
    size: 'md',
    pressure: 'heavy',
    kiun: 'sharp',
    rounded: false,
  },
};

/** 토(土)의 기운: 포용과 안정의 에너지 */
export const EarthSurface: Story = {
  args: {
    children: '포용의 대지 (土)',
    variant: 'earth',
    size: 'md',
    pressure: 'light',
    kiun: 'gentle',
    rounded: false,
  },
};

/** 금(金)의 기운: 예리한 경계와 확고한 결단 */
export const MetalConfirm: Story = {
  args: {
    children: '결단의 획 (金)',
    variant: 'metal',
    size: 'md',
    pressure: 'dynamic',
    kiun: 'spread',
    rounded: false,
  },
};

/** 수(水)의 기운: 깊고 고요한 정보의 흐름 */
export const WaterInfo: Story = {
  args: {
    children: '정보의 깊이 (水)',
    variant: 'water',
    size: 'md',
    pressure: 'light',
    kiun: 'gentle',
    rounded: false,
  },
};

/** 오행(五行) 모든 버튼 비교 */
export const AllVariants: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '12px';
    container.style.flexWrap = 'wrap';
    container.style.alignItems = 'center';

    const variants: Array<ButtonProps['variant']> = ['wood', 'fire', 'earth', 'metal', 'water', 'ghost'];
    const labels = ['목(木) 액션', '화(火) 위험', '토(土) 포용', '금(金) 결단', '수(水) 심묵', '여백 고스트'];

    variants.forEach((v, idx) => {
      const btn = Button({
        variant: v,
        size: 'md',
        children: labels[idx],
      }) as unknown as HTMLElement;
      container.appendChild(btn);
    });

    return container;
  },
};

/** 둥근 모서리 버튼 예시 */
export const RoundedButton: Story = {
  args: {
    children: '둥근 버튼 (木)',
    variant: 'wood',
    size: 'md',
    pressure: 'light',
    kiun: 'gentle',
    rounded: true,
  },
};

/** W3C 표준 Custom Element (<ash-button>) 직접 렌더링 예시 */
export const WebComponent: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '12px';
    container.style.flexWrap = 'wrap';
    container.innerHTML = `
      <ash-button variant="wood" size="md">웹 컴포넌트 목(木)</ash-button>
      <ash-button variant="fire" size="md">웹 컴포넌트 화(火)</ash-button>
      <ash-button variant="earth" size="md">웹 컴포넌트 토(土)</ash-button>
      <ash-button variant="metal" size="md">웹 컴포넌트 금(金)</ash-button>
      <ash-button variant="water" size="md">웹 컴포넌트 수(水)</ash-button>
    `;
    return container;
  },
};

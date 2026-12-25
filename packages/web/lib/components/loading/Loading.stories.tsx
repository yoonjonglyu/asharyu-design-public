import type { Meta, StoryObj } from '@storybook/html-vite';
import Loading, { LoadingProps } from './Loading';
import Layout from '../layout/Layout';

const meta: Meta<LoadingProps> = {
  title: 'Asharyu/Loading',
  tags: ['autodocs'],
  render: (args) => Loading(args) as unknown as HTMLElement,
  argTypes: {
    type: {
      description: '로딩 인디케이터 형태 (수묵 원환, 오행 순환, 수묵 파장, 음양 태극, 묵점 호흡)',
      control: 'select',
      options: ['enso', 'cycle', 'ripple', 'yinyang', 'pulse'],
    },
    size: {
      description: '크기 (엄격한 고정 치수로 DOM 레이아웃 시프트 0)',
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      description: '오행(五行)의 기운을 담은 수묵·담채 색상 테마',
      control: 'select',
      options: ['water', 'wood', 'fire', 'earth', 'metal', 'nok'],
    },
    speed: {
      description: '모션 속도 (gentle: 느림, normal: 기본, fast: 빠름)',
      control: 'select',
      options: ['gentle', 'normal', 'fast'],
    },
    multiColor: {
      description: '오행 순환(cycle) 시 5가지 전통 오행색(목·화·토·금·수) 적용 여부',
      control: 'boolean',
    },
    label: {
      description: '안내 텍스트 (children으로도 지정 가능)',
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<LoadingProps>;

/** 1. 수묵 원환 (圓環 / Enso): 가장 보편적인 단일 호 스피너 (기본) */
export const EnsoDefault: Story = {
  args: {
    type: 'enso',
    variant: 'water',
    size: 'md',
    label: '기운을 가다듬는 중...',
  },
};

/** 2. 오행 상생 5구 순환 (五行 相生 / Wu Xing Cycle) */
export const WuXingCycle: Story = {
  args: {
    type: 'cycle',
    variant: 'wood',
    size: 'lg',
    multiColor: true,
    label: '오행의 기운이 순환합니다 (木·火·土·金·水)',
  },
};

/** 3. 수묵 동심원 파장 (墨波 / Ink Ripple) */
export const InkRipple: Story = {
  args: {
    type: 'ripple',
    variant: 'water',
    size: 'lg',
    label: '먹물이 한지에 스며드는 파장',
  },
};

/** 4. 음양 태극 유영 (陰陽 太極 / Yin-Yang Taiji) */
export const YinYangTaiji: Story = {
  args: {
    type: 'yinyang',
    variant: 'water',
    size: 'lg',
    label: '음과 양의 조화 (陰陽)',
  },
};

/** 5. 수평 묵점 호흡 (墨息 / Ink Pulse) */
export const InkPulse: Story = {
  args: {
    type: 'pulse',
    variant: 'wood',
    size: 'md',
    label: '먹물이 차오르고 있습니다...',
  },
};

/** 5가지 전통 수묵 로딩 모션 한눈에 비교 */
export const AllTypes: Story = {
  render: () => (
    <Layout direction="row" gap="large" align="end" justify="center" wrap>
      <Loading type="enso" size="md" variant="water" label="1. 수묵 원환 (Enso)" />
      <Loading type="cycle" size="md" variant="wood" multiColor label="2. 오행 순환 (Cycle)" />
      <Loading type="ripple" size="md" variant="water" label="3. 수묵 파장 (Ripple)" />
      <Loading type="yinyang" size="md" variant="water" label="4. 음양 태극 (YinYang)" />
      <Loading type="pulse" size="md" variant="fire" label="5. 묵점 호흡 (Pulse)" />
    </Layout>
  ) as any,
};

/** W3C 표준 Custom Element (<ash-loading>) 직접 렌더링 예시 */
export const WebComponent: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.gap = '32px';
    container.style.flexWrap = 'wrap';
    container.style.alignItems = 'center';
    container.style.justifyContent = 'center';
    container.style.padding = '24px';
    container.innerHTML = `
      <ash-loading type="enso" variant="water" size="md" label="웹 컴포넌트 Enso"></ash-loading>
      <ash-loading type="cycle" variant="wood" size="md" multi-color="true" label="웹 컴포넌트 Cycle"></ash-loading>
      <ash-loading type="ripple" variant="fire" size="md" label="웹 컴포넌트 Ripple"></ash-loading>
      <ash-loading type="yinyang" variant="water" size="md" label="웹 컴포넌트 YinYang"></ash-loading>
      <ash-loading type="pulse" variant="earth" size="md" label="웹 컴포넌트 Pulse"></ash-loading>
    `;
    return container;
  },
};

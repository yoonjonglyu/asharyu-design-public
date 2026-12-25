import type { Meta, StoryObj } from '@storybook/html-vite';
import Card, { CardProps } from './Card';
import Button from '../button/Button';
import Layout from '../layout/Layout';

const meta: Meta<CardProps> = {
  title: 'Asharyu/Card',
  tags: ['autodocs'],
  render: (args) => (
    <div style={{ width: '320px' }}>
      {Card(args) as any}
    </div>
  ) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: 'select',
      options: ['wood', 'fire', 'earth', 'metal', 'water'],
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<CardProps>;

/** 목(木)의 기운을 담은 콘텐츠 카드 */
export const WoodCard: Story = {
  play: async ({ canvasElement }) => {
    const art = canvasElement.querySelector('.ash-card-media svg[role="img"]');
    if (!art?.getBoundingClientRect().width || art.querySelector('image')) {
      throw new Error('Expected visible, self-contained card artwork');
    }
  },
  args: {
    variant: 'wood',
    title: '새로운 획의 시작',
    subtitle: 'COLLECTION 01',
    media: (
      <svg role="img" aria-label="겹친 산 너머의 해" viewBox="0 0 320 180" width="100%">
        <rect width="320" height="180" fill="var(--asharyu-color-raw-earth-0)" />
        <circle cx="226" cy="56" r="26" fill="var(--asharyu-color-raw-fire-2)" />
        <path d="M0 75Q65 23 143 79T320 57V180H0Z" fill="var(--asharyu-color-raw-wood-1)" />
        <path d="M0 144Q65 130 177 91T320 118V180H0Z" fill="var(--asharyu-color-raw-wood-3)" />
        <path d="M0 105Q95 162 320 174V180H0Z" fill="var(--asharyu-color-raw-wood-4)" />
      </svg>
    ),
    children: '수묵의 깊이와 현대적 감각이 만나 새로운 사용자 경험을 창조합니다.',
    footer: (
      <Layout justify="end">
        <Button variant="wood" pressure="light">상세 보기</Button>
      </Layout>
    ),
    onClick: () => {},
  },
};

/** 수(水)의 기운을 담은 정보성 카드 */
export const WaterCard: Story = {
  args: {
    variant: 'water',
    title: '심연의 기록',
    subtitle: 'ARCHIVE',
    children: '고요하게 흐르는 정보의 강물 속에서 필요한 지혜를 길어 올립니다.',
    footer: <Button variant="water" pressure="heavy">기록 확인</Button>,
  },
};

/** 그리드 레이아웃 속의 카드들 */
export const CardGrid: Story = {
  render: () => (
    <Layout direction="row" gap="medium" wrap>
      <div style={{ width: '280px' }}><Card variant="wood" title="목(木)" subtitle="Action">성장하는 기운</Card></div>
      <div style={{ width: '280px' }}><Card variant="fire" title="화(火)" subtitle="Danger">확산하는 기운</Card></div>
      <div style={{ width: '280px' }}><Card variant="earth" title="토(土)" subtitle="Surface">머무르는 기운</Card></div>
    </Layout>
  ) as unknown as HTMLElement,
};

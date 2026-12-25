import type { Meta, StoryObj } from '@storybook/html-vite';
import Accordion, { AccordionProps } from './Accordion';

const items = [
  {
    id: 'intro',
    title: '수묵화의 세 가지 기본 원리',
    content: '수묵화는 묵의 농담(濃淡), 운필의 기운(氣韻), 그리고 한지의 여백(餘白)이라는 세 가지 요소의 조화로 완성됩니다.',
    defaultOpen: true,
  },
  {
    id: 'wuxing',
    title: '음양오행과 색채의 조화',
    content: '목(木)의 청색, 화(火)의 적색, 토(土)의 황색, 금(金)의 백색, 수(水)의 흑색이 상생과 상극을 이루며 조화로운 배색을 형성합니다.',
  },
  {
    id: 'paper',
    title: '전통 한지의 특성과 결',
    content: '닥나무 껍질로 빚어낸 한지는 숨을 쉬며, 먹물이 번질 때 깊이 있는 농담의 층위를 은은하게 흡수합니다.',
  },
];

const meta: Meta<AccordionProps> = {
  title: 'Asharyu/Accordion',
  tags: ['autodocs'],
  render: (args) => Accordion(args) as unknown as HTMLElement,
  argTypes: {
    multiple: { control: 'boolean' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj<AccordionProps>;

/** 기본 단일 개폐 아코디언 */
export const Default: Story = {
  args: {
    items,
    multiple: false,
  },
};

/** 다중 확장 아코디언 (Multiple Open) */
export const Multiple: Story = {
  args: {
    items,
    multiple: true,
  },
};

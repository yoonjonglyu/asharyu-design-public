import type { Meta, StoryObj } from '@storybook/html-vite';
import Typography, { TypographyProps } from './Typography';

const meta: Meta<TypographyProps> = {
  title: 'Asharyu/Typography',
  tags: ['autodocs'],
  render: (args) => Typography(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      description: '텍스트의 정보 계층(Hierarchy)을 정의합니다.',
      control: { type: 'select' },
      options: [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
        'subtitle1', 'subtitle2', 'subtitle3',
        'body1', 'body2', 'body3',
        'button', 'caption', 'overline',
      ],
    },
    as: {
      description: '텍스트를 렌더링할 HTML 요소를 지정합니다.',
      control: { type: 'select' },
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'div', 'label'],
    },
    children: {
      control: 'text',
      description: '표시할 텍스트 내용입니다.',
    },
  },
};

export default meta;
type Story = StoryObj<TypographyProps>;

/**
 * 가장 굵고 명확한 필치로, 시스템의 핵심 메시지를 전달합니다.
 * 마치 거대한 붓으로 한 획을 그은 듯한 존재감을 가집니다.
 */
export const Heading1: Story = {
  args: {
    variant: 'h1',
    as: 'h1',
    children: '기운생동(氣韻生動)의 시작',
  },
};

/**
 * 주요 섹션의 제목에 사용되며, 안정감 있는 묵선으로 정보를 구분합니다.
 */
export const Heading2: Story = {
  args: {
    variant: 'h2',
    as: 'h2',
    children: '오행(五行)의 조화로운 배치',
  },
};

/**
 * 일반적인 본문 내용에 사용되며, 부드러운 필치로 가독성을 높입니다.
 * 정보의 흐름을 방해하지 않는 편안함을 제공합니다.
 */
export const Body1: Story = {
  args: {
    variant: 'body1',
    as: 'p',
    children: 'asharyu 디자인 시스템은 동양의 미학을 현대적 인터페이스로 승화시킵니다. 음양오행의 철학을 바탕으로, 화면 속 기운의 흐름과 필치의 강약을 조절하여 사용자에게 깊이 있는 경험을 선사합니다.',
  },
};

/**
 * 보조적인 정보나 설명에 사용되며, 은은한 묵빛으로 배경에 스며들듯 표현됩니다.
 */
export const Caption: Story = {
  args: {
    variant: 'caption',
    as: 'span',
    children: '모든 권리는 asharyu 디자인 시스템에 있습니다.',
  },
};

/**
 * 다양한 텍스트 계층을 한눈에 볼 수 있는 예시입니다.
 */
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Typography variant="h1" as="h1">Asharyu Design System</Typography>
      <Typography variant="h2" as="h2">음양오행의 미학</Typography>
      <Typography variant="h3" as="h3">정보의 계층</Typography>
      <Typography variant="h4" as="h4">예리한 획</Typography>
      <Typography variant="h5" as="h5">심연의 묵빛</Typography>
      <Typography variant="h6" as="h6">기운의 흐름</Typography>
      <Typography variant="subtitle1" as="p">Subtitle 1: 부드러운 안내</Typography>
      <Typography variant="subtitle2" as="p">Subtitle 2: 섬세한 강조</Typography>
      <Typography variant="subtitle3" as="p">Subtitle 3: 미묘한 차이</Typography>
      <Typography variant="body1" as="p">Body 1: 모든 정보의 근간이 되는 본문입니다. 가독성을 최우선으로 고려하여 설계되었습니다.</Typography>
      <Typography variant="body2" as="p">Body 2: 보조적인 본문 내용입니다. 주요 정보와 함께 배치되어 맥락을 제공합니다.</Typography>
      <Typography variant="body3" as="p">Body 3: 작은 글씨로 표현되는 추가 정보입니다. 주의 깊게 읽어야 할 내용에 적합합니다.</Typography>
      <Typography variant="button" as="span">버튼 텍스트</Typography>
      <Typography variant="caption" as="span">캡션: 이미지나 표 아래에 붙는 설명입니다.</Typography>
      <Typography variant="overline" as="span">오버라인: 섹션 제목 위에 배치되는 짧은 문구입니다.</Typography>
    </div>
  ) as any,
};

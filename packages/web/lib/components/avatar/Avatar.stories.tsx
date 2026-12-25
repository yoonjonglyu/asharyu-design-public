import type { Meta, StoryObj } from '@storybook/html-vite';
import Avatar, { AvatarProps } from './Avatar';

const meta: Meta<AvatarProps> = {
  title: 'Asharyu/Avatar',
  tags: ['autodocs'],
  render: (args) => Avatar(args) as unknown as HTMLElement,
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: { type: 'select' },
      options: ['circle', 'square', 'seal'],
    },
    name: { control: 'text' },
    src: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<AvatarProps>;

/** 기본 원형 아바타 (이니셜) */
export const Default: Story = {
  args: {
    name: '김정희',
    size: 'md',
    variant: 'circle',
  },
};

/** 낙관(落款) 인장 스타일 */
export const SealVariant: Story = {
  args: {
    name: '秋史',
    size: 'md',
    variant: 'seal',
  },
};

/** 사각 형태 (Square) */
export const Square: Story = {
  args: {
    name: '겸재',
    size: 'md',
    variant: 'square',
  },
};

/** 크기별 비교 (Sizes: sm, md, lg, xl) */
export const Sizes: Story = {
  render: () => {
    return (
      <div style="display: flex; align-items: center; gap: 16px;">
        <Avatar size="sm" variant="seal" name="秋史" />
        <Avatar size="md" variant="seal" name="秋史" />
        <Avatar size="lg" variant="seal" name="秋史" />
        <Avatar size="xl" variant="seal" name="秋史" />
      </div>
    ) as unknown as HTMLElement;
  },
};

import type { Meta, StoryObj } from '@storybook/html-vite';
import Tag, { TagProps } from './Tag';
import Layout from '../layout/Layout';

const meta: Meta<TagProps> = {
  title: 'Asharyu/Tag',
  tags: ['autodocs'],
  render: (args) => Tag(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: 'select',
      options: ['wood', 'fire', 'earth', 'metal', 'water', 'nok'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
    },
    onRemove: { action: 'removed' },
  },
};

export default meta;
type Story = StoryObj<TagProps>;

/** 금(金)의 기운을 담은 기본 태그 */
export const Default: Story = {
  args: {
    children: '수묵의 필치',
    variant: 'metal',
  },
};

/** 삭제 가능한 태그 */
export const Removable: Story = {
  args: {
    children: '사라지는 기운',
    variant: 'wood',
    onRemove: () => {},
  },
};

/** 오행의 조화로운 배치 */
export const Harmony: Story = {
  render: () => (
    <Layout direction="row" gap="small" wrap>
      <Tag variant="wood" onRemove={() => {}}>Action</Tag>
      <Tag variant="fire" onRemove={() => {}}>Danger</Tag>
      <Tag variant="nok" onRemove={() => {}}>Success</Tag>
      <Tag variant="water">Information</Tag>
    </Layout>
  ) as any,
};

import type { Meta, StoryObj } from '@storybook/html-vite';
import Navigation, { NavigationProps } from './Navigation';
import NavigationItem from './NavigationItem';

const meta: Meta<NavigationProps> = {
  title: 'Asharyu/Navigation',
  tags: ['autodocs'],
  render: (args) => {
    const container = Navigation(args) as unknown as HTMLElement;
    return container;
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'side'],
    },
  },
};

export default meta;
type Story = StoryObj<NavigationProps>;

export const TopFlow: Story = {
  args: {
    placement: 'top',
    children: (
      <>
        <NavigationItem label="본향 (Home)" active />
        <NavigationItem label="서고 (Archive)" />
        <NavigationItem label="화랑 (Gallery)" />
        <NavigationItem label="만남 (Contact)" />
      </>
    ),
  },
};

export const SideHierarchy: Story = {
  args: {
    placement: 'side',
    children: (
      <>
        <NavigationItem label="개요 (Overview)" active />
        <NavigationItem label="오행의 원리" />
        <NavigationItem label="수묵의 필치" />
        <NavigationItem label="음양의 조화" />
      </>
    ),
  },
};

export const BottomStay: Story = {
  args: {
    placement: 'bottom',
    children: (
      <>
        <NavigationItem label="검색" />
        <NavigationItem label="알림" active />
        <NavigationItem label="설정" />
      </>
    ),
  },
};

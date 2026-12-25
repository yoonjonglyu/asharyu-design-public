import type { Meta, StoryObj } from '@storybook/html-vite';
import Toast, { ToastProps, showToast } from './Toast';
import Button from '../button/Button';

const meta: Meta<ToastProps> = {
  title: 'Asharyu/Toast',
  tags: ['autodocs'],
  render: (args) => Toast(args) as unknown as HTMLElement,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['info', 'success', 'warning', 'danger'],
    },
    title: { control: 'text' },
    message: { control: 'text' },
    closable: { control: 'boolean' },
    onClose: { action: 'close' },
  },
};

export default meta;
type Story = StoryObj<ToastProps>;

/** 기본 정보 토스트 (수 水 심묵) */
export const Info: Story = {
  args: {
    variant: 'info',
    title: '새로운 묵서(墨書) 도착',
    message: '동양화 갤러리에 새로운 작품이 등재되었습니다.',
  },
};

/** 성공 토스트 (목 木 담청) */
export const Success: Story = {
  args: {
    variant: 'success',
    title: '저장 완료',
    message: '한지 화폭에 서화가 안전하게 보존되었습니다.',
  },
};

/** 경고 토스트 (토 土 황색) */
export const Warning: Story = {
  args: {
    variant: 'warning',
    title: '여백 부족 알림',
    message: '화폭의 여백이 권장 기준치보다 협소합니다.',
  },
};

/** 위험/오류 토스트 (화 火 연적) */
export const Danger: Story = {
  args: {
    variant: 'danger',
    title: '오행 불균형 오류',
    message: '서버와의 기운 연결이 원활하지 않습니다.',
  },
};

/** 동적 토스트 띄우기 (Interactive showToast) */
export const InteractiveTrigger: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.cssText = 'display: flex; gap: 12px; flex-wrap: wrap;';

    const btnSuccess = Button({
      children: '성공 토스트 띄우기',
      variant: 'primary',
      onClick: () => {
        showToast({
          variant: 'success',
          title: '기운생동(氣韻生動)',
          message: '수묵의 깊은 농담이 화면에 적용되었습니다.',
        });
      },
    });

    const btnDanger = Button({
      children: '오류 토스트 띄우기',
      variant: 'ghost',
      onClick: () => {
        showToast({
          variant: 'danger',
          title: '기운 단절',
          message: '네트워크 연결 상태를 다시 확인하십시오.',
        });
      },
    });

    if (btnSuccess instanceof Node) container.appendChild(btnSuccess);
    if (btnDanger instanceof Node) container.appendChild(btnDanger);

    return container;
  },
};

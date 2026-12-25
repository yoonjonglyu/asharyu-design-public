import type { Meta, StoryObj } from '@storybook/html-vite';
import Modal, { ModalProps } from './Modal';
import Button from '../button/Button';
import Layout from '../layout/Layout';

const meta: Meta<ModalProps> = {
  title: 'Asharyu/Modal',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    isOpen: { control: 'boolean', description: '모달 열림 상태' },
    isDanger: { control: 'boolean', description: '화(火)의 기운을 담은 경고 모달' },
    title: { control: 'text', description: '모달 제목' },
    children: { control: 'text', description: '본문 내용' },
    closeOnEsc: { control: 'boolean', description: 'ESC 키로 닫기' },
    closeOnOverlayClick: { control: 'boolean', description: '배경 딤 클릭으로 닫기' },
    onClose: { action: 'closed' },
  },
  render: (args) => {
    let isOpen = args.isOpen ?? true;

    const container = document.createElement('div');
    container.style.cssText =
      'padding: 60px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 400px; gap: 16px; font-family: var(--asharyu-font-family-sans); text-align: center;';

    const desc = document.createElement('p');
    desc.style.cssText = 'color: var(--asharyu-color-semantic-text); margin: 0; opacity: 0.75; font-size: 0.95rem;';
    desc.textContent = '모달이 닫히면 아래 버튼을 눌러 다시 열 수 있습니다.';

    const triggerBtn = Button({
      children: args.isDanger ? '경고 모달 열기' : '안내 모달 열기',
      variant: args.isDanger ? 'fire' : 'wood',
      onClick: () => {
        isOpen = true;
        renderModal();
      },
    }) as HTMLElement;

    const modalHost = document.createElement('div');

    const renderModal = () => {
      modalHost.innerHTML = '';
      if (isOpen) {
        const handleClose = () => {
          isOpen = false;
          args.onClose?.();
          renderModal();
        };

        const modalEl = Modal({
          ...args,
          isOpen: true,
          onClose: handleClose,
        }) as HTMLElement;

        if (modalEl) {
          modalHost.appendChild(modalEl);
        }
      }
    };

    container.appendChild(desc);
    container.appendChild(triggerBtn);
    container.appendChild(modalHost);

    renderModal();
    return container;
  },
};

export default meta;
type Story = StoryObj<ModalProps>;

/** 화(火)의 확산 에너지가 느껴지는 경고 모달 */
export const Danger: Story = {
  args: {
    isOpen: true,
    title: '상극(相剋)의 결단',
    isDanger: true,
    children: '정말로 이 기록을 심연 속으로 삭제하시겠습니까? 한 번 지워진 기운은 다시 되돌릴 수 없습니다.',
    footer: (
      <Layout gap="small">
        <Button variant="metal" pressure="light">머무름 (Cancel)</Button>
        <Button variant="fire" pressure="heavy">결단 (Delete)</Button>
      </Layout>
    ),
  },
};

/** 일반적인 안내를 위한 모달 */
export const Info: Story = {
  args: {
    isOpen: true,
    title: '새로운 전령',
    isDanger: false,
    children: 'asharyu 시스템의 새로운 기운이 감지되었습니다. 업데이트 내용을 확인하십시오.',
    footer: <Button variant="wood">확인</Button>,
  },
};

/** W3C 표준 Custom Element (<ash-modal>) 직접 렌더링 예시 */
export const WebComponent: Story = {
  render: () => {
    const container = document.createElement('div');
    container.style.cssText = 'padding: 40px; text-align: center;';
    container.innerHTML = `
      <ash-modal is-open="true" title="웹 컴포넌트 모달">
        <p>W3C 표준 Web Component &lt;ash-modal&gt;로 렌더링된 다이얼로그입니다.</p>
      </ash-modal>
    `;
    return container;
  },
};

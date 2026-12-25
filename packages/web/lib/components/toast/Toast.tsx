import { registerWebComponent } from '../../core/createWebComponent';
import { ToastProps, ToastState, ToastSpec } from './toast.spec';

export type { ToastProps, ToastState };
export { ToastSpec };

/**
 * W3C 표준 Custom Element (<ash-toast>) 등록
 */
export const AshToast = registerWebComponent(ToastSpec);

/**
 * Toast 컴포넌트: 0.5px 예리한 묵선과 한지 배경, 농담 그림자로 피어오르는 토스트 알림입니다.
 *
 * JSX 함수형 호출 및 <ash-toast> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Toast: JSX.Component<ToastProps> = (props) => {
  return ToastSpec.render(props, { isVisible: true }, {
    element: null,
    props,
    state: { isVisible: true },
    setState: () => {},
    emit: () => {},
  });
};

/**
 * 브라우저 화면 우하단에 프로그래밍 방식으로 토스트를 띄우는 편의 함수
 */
export const showToast = (options: {
  title?: string;
  message: string;
  variant?: 'info' | 'success' | 'warning' | 'danger';
  duration?: number;
}) => {
  if (typeof document === 'undefined') return;

  let container = document.getElementById('ash-toast-portal');
  if (!container) {
    container = document.createElement('div');
    container.id = 'ash-toast-portal';
    container.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      z-index: 9999;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  const toastWrapper = document.createElement('div');
  toastWrapper.style.pointerEvents = 'auto';

  const toastEl = Toast({
    title: options.title,
    message: options.message,
    variant: options.variant || 'info',
    closable: true,
    onClose: () => {
      if (toastWrapper.parentNode) {
        toastWrapper.parentNode.removeChild(toastWrapper);
      }
    },
  });

  if (toastEl instanceof Node) {
    toastWrapper.appendChild(toastEl);
    container.appendChild(toastWrapper);

    const duration = options.duration ?? 4000;
    if (duration > 0) {
      setTimeout(() => {
        if (toastWrapper.parentNode) {
          toastWrapper.parentNode.removeChild(toastWrapper);
        }
      }, duration);
    }
  }
};

export default Toast;

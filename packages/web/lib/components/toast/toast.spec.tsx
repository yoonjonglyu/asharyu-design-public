import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './toast.css';

export interface ToastProps {
  /** 토스트 유형 ('info' | 'success' | 'warning' | 'danger') */
  variant?: 'info' | 'success' | 'warning' | 'danger';
  /** 제목 */
  title?: string;
  /** 상세 메시지 */
  message?: string;
  /** 닫기 버튼 표시 여부 */
  closable?: boolean;
  /** 닫기 클릭 콜백 */
  onClose?: () => void;
  /** 추가 클래스명 */
  className?: string;
  /** 커스텀 본문 */
  children?: JSX.Children;
}

export interface ToastState {
  isVisible: boolean;
}

/**
 * Asharyu Toast - Universal Component Spec
 * 한지 배경과 농담 그림자, 오행 상징 묵선을 담은 토스트 알림 컴포넌트
 */
export const ToastSpec: ComponentSpec<ToastProps, ToastState> = {
  name: 'ash-toast',
  defaultProps: {
    variant: 'info',
    closable: true,
    className: '',
  },

  observedAttributes: ['variant', 'title', 'message', 'closable'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'closable') return value !== 'false';
    return value;
  },

  getInitialState(): ToastState {
    return { isVisible: true };
  },

  render(props, state, context) {
    const isVisible = state?.isVisible ?? true;
    if (!isVisible) return null;

    const variant = props.variant || 'info';
    const closable = props.closable !== false;

    const handleClose = () => {
      if (context?.setState) {
        context.setState({ isVisible: false });
      }
      if (props.onClose) {
        props.onClose();
      }
      if (context?.emit) {
        context.emit('close', {});
      }
    };

    const renderIcon = () => {
      switch (variant) {
        case 'success':
          return (
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="8" r="7" />
              <polyline points="5 8 7 10 11 6" />
            </svg>
          );
        case 'warning':
          return (
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="8 1 15 14 1 14" />
              <line x1="8" y1="6" x2="8" y2="9" />
              <circle cx="8" cy="11.5" r="0.5" fill="currentColor" />
            </svg>
          );
        case 'danger':
          return (
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="8" r="7" />
              <line x1="8" y1="5" x2="8" y2="8.5" />
              <circle cx="8" cy="11" r="0.5" fill="currentColor" />
            </svg>
          );
        default:
          return (
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="8" cy="8" r="7" />
              <line x1="8" y1="7.5" x2="8" y2="11.5" />
              <circle cx="8" cy="5" r="0.5" fill="currentColor" />
            </svg>
          );
      }
    };

    return (
      <div
        role="alert"
        className={cx(
          'ash-toast-root',
          `ash-toast-${variant}`,
          props.className
        )}
      >
        <span className="ash-toast-icon" aria-hidden="true">
          {renderIcon()}
        </span>
        <div className="ash-toast-body">
          {props.title && <div className="ash-toast-title">{props.title}</div>}
          {props.message && <div className="ash-toast-message">{props.message}</div>}
          {props.children}
        </div>
        {closable && (
          <button
            type="button"
            className="ash-toast-close"
            aria-label="닫기"
            onClick={handleClose}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <line x1="3" y1="3" x2="11" y2="11" />
              <line x1="11" y1="3" x2="3" y2="11" />
            </svg>
          </button>
        )}
      </div>
    );
  },
};

import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './alert.css';

export interface AlertProps {
  children?: JSX.Children;
  /** 알림창 제목 */
  title?: string;
  /** 상태 변형 (오행 및 시맨틱) */
  variant?:
    | 'wood'
    | 'fire'
    | 'earth'
    | 'water'
    | 'nok'
    | 'primary'
    | 'danger'
    | 'warning'
    | 'info'
    | 'success';
  /** 자동 닫힘 타이머 (ms) */
  duration?: number;
  /** 닫기 콜백 */
  onClose?: () => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface AlertState {
  isVisible: boolean;
}

/**
 * Asharyu Alert - Universal Component Spec
 * Docs의 알림 규격(한지 카드 배경, 0.5px 묵선 테두리, 좌측 오행 상태 묵선, dam-muk 그림자)을 구현한 스펙
 */
export const AlertSpec: ComponentSpec<AlertProps, AlertState> = {
  name: 'ash-alert',
  defaultProps: {
    variant: 'primary',
    duration: 0,
    className: '',
  },
  initialState: () => ({
    isVisible: true,
  }),
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('alert-mounted', { variant: ctx.props.variant });

      if (ctx.props.duration && ctx.props.duration > 0) {
        const timer = setTimeout(() => {
          ctx.setState({ isVisible: false });
          ctx.emit('close', { reason: 'timeout' });
          ctx.props.onClose?.();
        }, ctx.props.duration);

        return () => clearTimeout(timer);
      }
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
    },
  },
  render: (props, state, ctx) => {
    if (state && state.isVisible === false) {
      return null;
    }

    const variant = props.variant || 'primary';
    const classNames = cx([
      'ash-alert',
      `ash-variant-${variant}`,
      props.className || '',
    ]);

    const handleClose = (e: any) => {
      e.preventDefault();
      ctx.setState({ isVisible: false });
      ctx.emit('close', { reason: 'user' });
      props.onClose?.();
    };

    return (
      <div className={classNames} role="alert">
        <div className="ash-alert-ink-line" />
        <div className="ash-alert-content">
          {props.title && <h6 className="ash-alert-title">{props.title}</h6>}
          <div className="ash-alert-description">{props.children}</div>
        </div>
        {props.onClose && (
          <button
            type="button"
            className="ash-alert-close"
            onClick={handleClose}
            aria-label="Close">
            ✕
          </button>
        )}
      </div>
    );
  },
};

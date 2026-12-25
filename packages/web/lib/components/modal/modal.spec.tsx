import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './modal.css';
import { activateDialog } from '../../core/dialog';

export interface ModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 콜백 */
  onClose?: () => void;
  /** 모달 제목 */
  title?: string;
  ariaLabel?: string;
  /** 본문 콘텐츠 */
  children?: JSX.Children;
  /** 하단 버튼/액션 영역 */
  footer?: JSX.Children;
  /** 화(火)의 기운을 담은 경고 모달 여부 */
  isDanger?: boolean;
  /** ESC 키를 눌렀을 때 닫기 여부 (기본값: true) */
  closeOnEsc?: boolean;
  /** 배경 딤 클릭 시 닫기 여부 (기본값: true) */
  closeOnOverlayClick?: boolean;
  /** 추가 클래스명 */
  className?: string;
}

export interface ModalState {
  isOpen: boolean;
}

/**
 * Asharyu Modal - Universal Component Spec
 * Docs의 다이얼로그 규격(backdrop-filter 8px 딤, 극묵 guk-muk 그림자, smooth 라운디드, Serif 제목, 상/하단 0.5px 묵선)을 구현한 모달 스펙
 */
const dialogCleanups = new WeakMap<HTMLElement, () => void>();

export const ModalSpec: ComponentSpec<ModalProps, ModalState> = {
  name: 'ash-modal',
  defaultProps: {
    isOpen: false,
    isDanger: false,
    closeOnEsc: true,
    closeOnOverlayClick: true,
    className: '',
  },
  initialState: (props) => ({
    isOpen: Boolean(props.isOpen),
  }),
  lifecycle: {
    onMount: (ctx) => {
      const host = ctx.element as HTMLElement;
      const mountDialog = () => {
        if (!host.isConnected || !ctx.props.isOpen) return;
        const dialog = host.querySelector<HTMLElement>('[role="dialog"]');
        if (dialog) {
          dialogCleanups.get(host)?.();
          dialogCleanups.set(host, activateDialog(dialog, () => {
            ctx.emit('close', { reason: 'escape' });
            ctx.props.onClose?.();
          }, () => ctx.props.closeOnEsc !== false));
        }
      };
      const refresh = () => queueMicrotask(mountDialog);
      // The adapter renders first on initial mount, and then after prop updates.
      refresh();
      return () => { dialogCleanups.get(host)?.(); dialogCleanups.delete(host); };
    },
    onUpdate: (prev, next, ctx) => {
      const host = ctx.element as HTMLElement;
      // Renders replace the dialog DOM, so release old focus ownership first.
      dialogCleanups.get(host)?.();
      dialogCleanups.delete(host);
      if (next.isOpen) {
        queueMicrotask(() => {
          if (!host.isConnected || !ctx.props.isOpen) return;
          const dialog = host.querySelector<HTMLElement>('[role="dialog"]');
          if (dialog && !dialogCleanups.has(host)) {
            dialogCleanups.set(host, activateDialog(dialog, () => {
              ctx.emit('close', { reason: 'escape' });
              ctx.props.onClose?.();
            }, () => ctx.props.closeOnEsc !== false));
          }
        });
        if (!prev.isOpen) ctx.emit('open');
      }
    },
  },
  render: (props, _state, ctx) => {
    if (!props.isOpen) {
      return null;
    }

    const handleBackdropClick = (e: any) => {
      if (props.closeOnOverlayClick !== false) {
        e.stopPropagation();
        ctx.emit('close', { reason: 'backdrop' });
        props.onClose?.();
      }
    };

    const handleCloseBtnClick = (e: any) => {
      e.stopPropagation();
      ctx.emit('close', { reason: 'button' });
      props.onClose?.();
    };

    const containerClasses = cx([
      'ash-modal-container',
      props.isDanger ? 'ash-modal-danger' : '',
    ]);

    return (
      <div className={cx(['ash-modal-root', props.className || ''])} >
        <div className="ash-modal-backdrop" onClick={handleBackdropClick} />
        <div className={containerClasses} role="dialog" aria-modal="true" aria-label={props.ariaLabel || props.title || 'Dialog'} tabIndex={-1}>
          {props.title && (
            <div className="ash-modal-header">
              <h2 className="ash-modal-title">{props.title}</h2>
              {(ctx.element || props.onClose) && (
                <button
                  type="button"
                  className="ash-modal-close-btn"
                  onClick={handleCloseBtnClick}
                  aria-label="Close modal">
                  ✕
                </button>
              )}
            </div>
          )}
          <div className="ash-modal-body">{props.children}</div>
          {props.footer && <div className="ash-modal-footer">{props.footer}</div>}
        </div>
      </div>
    );
  },
};

import React, { forwardRef, useEffect, useRef } from 'react';
import { cx } from 'isa-util';
import {
  type ModalProps as WebModalProps,
  ModalSpec,
  activateDialog,
} from 'asharyu-design-web';

export type { WebModalProps };
export { ModalSpec };

export interface ModalProps
  extends Omit<WebModalProps, 'children' | 'footer'>,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>((props, ref) => {
  const {
    isOpen = ModalSpec.defaultProps?.isOpen ?? false,
    title,
    ariaLabel,
    children,
    footer,
    isDanger = ModalSpec.defaultProps?.isDanger ?? false,
    closeOnEsc = ModalSpec.defaultProps?.closeOnEsc ?? true,
    closeOnOverlayClick = ModalSpec.defaultProps?.closeOnOverlayClick ?? true,
    onClose,
    className,
    style,
    ...rest
  } = props;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef({ onClose, closeOnEsc });
  closeRef.current = { onClose, closeOnEsc };
  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    return activateDialog(dialogRef.current, () => closeRef.current.onClose?.(), () => closeRef.current.closeOnEsc);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (closeOnOverlayClick) {
      e.stopPropagation();
      onClose?.();
    }
  };

  const handleCloseBtnClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClose?.();
  };

  return (
    <div
      ref={ref}
      className={cx('ash-modal-root', className)}
      style={style}


      {...rest}
    >
      <div className="ash-modal-backdrop" onClick={handleBackdropClick} />
      <div ref={dialogRef} className={cx('ash-modal-container', isDanger && 'ash-modal-danger')} role="dialog" aria-modal="true" aria-label={ariaLabel || title || 'Dialog'} tabIndex={-1}>
        {title && (
          <div className="ash-modal-header">
            <h2 className="ash-modal-title">{title}</h2>
            {onClose && (
              <button
                type="button"
                className="ash-modal-close-btn"
                onClick={handleCloseBtnClick}
                aria-label="Close modal"
              >
                ✕
              </button>
            )}
          </div>
        )}
        <div className="ash-modal-body">{children}</div>
        {footer && <div className="ash-modal-footer">{footer}</div>}
      </div>
    </div>
  );
});

Modal.displayName = 'Modal';
(Modal as any).spec = ModalSpec;
export default Modal;

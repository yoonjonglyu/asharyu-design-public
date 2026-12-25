import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type ToastProps as WebToastProps,
  ToastSpec,
  showToast,
} from 'asharyu-design-web';

export type { WebToastProps };
export { ToastSpec, showToast };

export interface ToastProps
  extends Omit<WebToastProps, 'children' | 'onClose'>,
    React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const Toast = forwardRef<HTMLDivElement, ToastProps>((props, ref) => {
  const {
    variant = ToastSpec.defaultProps?.variant ?? 'info',
    title = ToastSpec.defaultProps?.title,
    message = ToastSpec.defaultProps?.message,
    closable = ToastSpec.defaultProps?.closable ?? true,
    onClose,
    className,
    style,
    children,
    ...rest
  } = props;

  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    onClose?.();
  };

  const renderIcon = () => {
    switch (variant) {
      case 'success':
        return (
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="7" />
            <polyline points="5 8 7 10 11 6" />
          </svg>
        );
      case 'warning':
        return (
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="8 1 15 14 1 14" />
            <line x1="8" y1="6" x2="8" y2="9" />
            <circle cx="8" cy="11.5" r="0.5" fill="currentColor" />
          </svg>
        );
      case 'danger':
        return (
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="7" />
            <line x1="8" y1="5" x2="8" y2="8.5" />
            <circle cx="8" cy="11" r="0.5" fill="currentColor" />
          </svg>
        );
      default:
        return (
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="7" />
            <line x1="8" y1="7.5" x2="8" y2="11.5" />
            <circle cx="8" cy="5" r="0.5" fill="currentColor" />
          </svg>
        );
    }
  };

  return (
    <div
      ref={ref}
      role="alert"
      className={cx('ash-toast-root', `ash-toast-${variant}`, className)}
      style={style}
      {...rest}
    >
      <span className="ash-toast-icon" aria-hidden="true">
        {renderIcon()}
      </span>
      <div className="ash-toast-body">
        {title && <div className="ash-toast-title">{title}</div>}
        {message && <div className="ash-toast-message">{message}</div>}
        {children}
      </div>
      {closable && (
        <button
          type="button"
          className="ash-toast-close"
          aria-label="닫기"
          onClick={handleClose}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="3" y1="3" x2="11" y2="11" />
            <line x1="11" y1="3" x2="3" y2="11" />
          </svg>
        </button>
      )}
    </div>
  );
});

Toast.displayName = 'Toast';
(Toast as any).spec = ToastSpec;
export default Toast;

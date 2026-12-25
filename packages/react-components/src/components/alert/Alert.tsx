import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type AlertProps as WebAlertProps,
  AlertSpec,
} from 'asharyu-design-web';

export type { WebAlertProps };
export { AlertSpec };

export interface AlertProps
  extends Omit<WebAlertProps, 'children' | 'onClose'>,
    React.HTMLAttributes<HTMLDivElement> {
  description?: React.ReactNode;
  children?: React.ReactNode;
  closable?: boolean;
  onClose?: () => void;
  style?: React.CSSProperties;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>((props, ref) => {
  const {
    variant = AlertSpec.defaultProps?.variant ?? 'wood',
    title = AlertSpec.defaultProps?.title,
    description,
    children,
    closable = false,
    onClose,
    className,
    style,
    ...rest
  } = props;

  const content = children || description;

  return (
    <div
      ref={ref}
      className={cx('ash-alert', `ash-variant-${variant}`, className)}
      style={style}
      role="alert"
      {...rest}
    >
      <div className="ash-alert-ink-line" />
      <div className="ash-alert-content">
        {title && <h6 className="ash-alert-title">{title}</h6>}
        {content && <div className="ash-alert-description">{content}</div>}
      </div>
      {closable && onClose && (
        <button
          type="button"
          className="ash-alert-close"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
      )}
    </div>
  );
});

Alert.displayName = 'Alert';
(Alert as any).spec = AlertSpec;
export default Alert;

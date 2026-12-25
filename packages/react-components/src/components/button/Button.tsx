import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type ButtonProps as WebButtonProps,
  ButtonSpec,
} from 'asharyu-design-web';

export type { WebButtonProps };
export { ButtonSpec };

export interface ButtonProps
  extends Omit<WebButtonProps, 'children' | 'onClick'>,
    React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  const {
    variant = ButtonSpec.defaultProps?.variant ?? 'primary',
    size = ButtonSpec.defaultProps?.size ?? 'md',
    pressure = ButtonSpec.defaultProps?.pressure ?? 'light',
    kiun = ButtonSpec.defaultProps?.kiun ?? 'gentle',
    bleed = ButtonSpec.defaultProps?.bleed ?? false,
    rounded = ButtonSpec.defaultProps?.rounded ?? false,
    disabled = ButtonSpec.defaultProps?.disabled ?? false,
    type = 'button',
    onClick,
    className,
    style,
    children,
    ...rest
  } = props;

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      className={cx(
        'ash-btn',
        `ash-variant-${variant}`,
        `ash-size-${size}`,
        `ash-pressure-${pressure}`,
        `ash-kiun-${kiun}`,
        bleed && 'ash-bleed',
        rounded && 'ash-rounded',
        className
      )}
      style={style}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
(Button as any).spec = ButtonSpec;
export default Button;

import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type BadgeProps as WebBadgeProps,
  BadgeSpec,
} from 'asharyu-design-web';

export type { WebBadgeProps };
export { BadgeSpec };

export interface BadgeProps
  extends Omit<WebBadgeProps, 'children'>,
    React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>((props, ref) => {
  const {
    variant = BadgeSpec.defaultProps?.variant ?? 'wood',
    size = BadgeSpec.defaultProps?.size ?? 'md',
    rounded = BadgeSpec.defaultProps?.rounded ?? false,
    className,
    style,
    children,
    ...rest
  } = props;

  return (
    <span
      ref={ref}
      className={cx(
        'ash-badge',
        `ash-variant-${variant}`,
        `ash-size-${size}`,
        rounded && 'ash-rounded',
        className
      )}
      style={style}
      {...rest}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';
(Badge as any).spec = BadgeSpec;
export default Badge;

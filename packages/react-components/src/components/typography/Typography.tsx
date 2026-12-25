import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type TypographyProps as WebTypographyProps,
  type TypographyVariant,
  type TypographyAs,
  TypographySpec,
} from 'asharyu-design-web';

export type { WebTypographyProps, TypographyVariant, TypographyAs };
export { TypographySpec };

export interface TypographyProps
  extends Omit<WebTypographyProps, 'children'>,
    React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Typography = forwardRef<HTMLElement, TypographyProps>((props, ref) => {
  const {
    variant = TypographySpec.defaultProps?.variant ?? 'body1',
    as,
    className,
    style,
    children,
    ...rest
  } = props;
  const Component = (as || (variant.startsWith('h') ? variant : 'p')) as any;

  return (
    <Component
      ref={ref}
      className={cx('ash-typography', `ash-typography-variant-${variant}`, className)}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
});

Typography.displayName = 'Typography';
(Typography as any).spec = TypographySpec;
export default Typography;

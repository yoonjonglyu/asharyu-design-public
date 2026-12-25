import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type LayoutProps as WebLayoutProps,
  LayoutSpec,
} from 'asharyu-design-web';

export type { WebLayoutProps };
export { LayoutSpec };

export interface LayoutProps
  extends Omit<WebLayoutProps, 'children'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Layout = forwardRef<HTMLDivElement, LayoutProps>((props, ref) => {
  const {
    direction = LayoutSpec.defaultProps?.direction ?? 'row',
    justify = LayoutSpec.defaultProps?.justify ?? 'start',
    align = LayoutSpec.defaultProps?.align ?? 'stretch',
    gap = LayoutSpec.defaultProps?.gap ?? 'medium',
    wrap = LayoutSpec.defaultProps?.wrap ?? false,
    className,
    style,
    children,
    ...rest
  } = props;

  return (
    <div
      ref={ref}
      className={cx(
        'ash-layout',
        `ash-direction-${direction}`,
        `ash-justify-${justify}`,
        `ash-align-${align}`,
        `ash-gap-${gap}`,
        wrap && 'ash-wrap',
        className
      )}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
});

Layout.displayName = 'Layout';
(Layout as any).spec = LayoutSpec;
export default Layout;

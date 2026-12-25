import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type NavigationProps as WebNavigationProps,
  NavigationSpec,
} from 'asharyu-design-web';

export type { WebNavigationProps };
export { NavigationSpec };

export interface NavigationProps
  extends Omit<WebNavigationProps, 'children'>,
    React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>((props, ref) => {
  const { children, className, style, ...rest } = props;

  return (
    <nav ref={ref} className={cx('ash-navigation', className)} style={style} {...rest}>
      <div className="ash-nav-inner">{children}</div>
    </nav>
  );
});

Navigation.displayName = 'Navigation';
(Navigation as any).spec = NavigationSpec;
export default Navigation;

import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type NavigationItemProps as WebNavigationItemProps,
  NavigationItemSpec,
} from 'asharyu-design-web';

export type { WebNavigationItemProps };
export { NavigationItemSpec };

export interface NavigationItemProps
  extends Omit<WebNavigationItemProps, 'icon' | 'onClick'>,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  icon?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export const NavigationItem = forwardRef<HTMLButtonElement, NavigationItemProps>((props, ref) => {
  const {
    label,
    active = NavigationItemSpec.defaultProps?.active ?? false,
    disabled = false,
    icon,
    onClick,
    className,
    style,
    ...rest
  } = props;

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      className={cx('ash-nav-item', active && 'ash-active', className)}
      style={style}
      onClick={onClick}
      {...rest}
    >
      {icon && <span className="ash-nav-icon">{icon}</span>}
      <span className="ash-nav-label">{label}</span>
      <div className="ash-nav-ink-line" />
    </button>
  );
});

NavigationItem.displayName = 'NavigationItem';
(NavigationItem as any).spec = NavigationItemSpec;
export default NavigationItem;

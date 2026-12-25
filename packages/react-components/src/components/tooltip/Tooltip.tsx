import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type TooltipProps as WebTooltipProps,
  TooltipSpec,
} from 'asharyu-design-web';

export type { WebTooltipProps };
export { TooltipSpec };

export interface TooltipProps
  extends Omit<WebTooltipProps, 'children' | 'content'>,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'content'> {
  content: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>((props, ref) => {
  const {
    content,
    position = TooltipSpec.defaultProps?.position ?? 'top',
    variant = TooltipSpec.defaultProps?.variant ?? 'water',
    className,
    style,
    children,
    ...rest
  } = props;

  return (
    <div
      ref={ref}
      className={cx(
        'ash-tooltip-container',
        `ash-position-${position}`,
        `ash-variant-${variant}`,
        className
      )}
      style={style}
      tabIndex={0}
      {...rest}
    >
      {children}
      <div className="ash-tooltip-content" role="tooltip">
        <span className="ash-tooltip-text">{content}</span>
        <div className="ash-tooltip-arrow" aria-hidden="true" />
      </div>
    </div>
  );
});

Tooltip.displayName = 'Tooltip';
(Tooltip as any).spec = TooltipSpec;
export default Tooltip;

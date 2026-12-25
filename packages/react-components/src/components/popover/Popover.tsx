import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type PopoverProps as WebPopoverProps,
  PopoverSpec,
} from 'asharyu-design-web';

export type { WebPopoverProps };
export { PopoverSpec };

export interface PopoverProps
  extends Omit<WebPopoverProps, 'children' | 'trigger'>,
    React.HTMLAttributes<HTMLDivElement> {
  trigger: React.ReactNode;
  children?: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
  style?: React.CSSProperties;
}

export const Popover = forwardRef<HTMLDivElement, PopoverProps>((props, ref) => {
  const {
    trigger,
    children,
    position = PopoverSpec.defaultProps?.position ?? 'bottom',
    variant = PopoverSpec.defaultProps?.variant ?? 'earth',
    isOpen: controlledOpen,
    onOpenChange,
    className,
    style,
    ...rest
  } = props;

  const [uncontrolledOpen, setUncontrolledOpen] = useState(PopoverSpec.defaultProps?.isOpen ?? false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : uncontrolledOpen;

  const toggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) {
      setUncontrolledOpen(next);
    }
    onOpenChange?.(next);
  };

  return (
    <div
      ref={ref}
      className={cx(
        'ash-popover-wrapper',
        `ash-position-${position}`,
        `ash-variant-${variant}`,
        isOpen && 'ash-open',
        className
      )}
      style={style}
      {...rest}
    >
      <div className="ash-popover-trigger" onClick={toggle}>
        {trigger}
      </div>
      <div className="ash-popover-content" role="dialog">
        <div className="ash-box ash-void-medium ash-pressure-fine ash-bleed ash-popover-inner">
          {children}
        </div>
      </div>
    </div>
  );
});

Popover.displayName = 'Popover';
(Popover as any).spec = PopoverSpec;
export default Popover;

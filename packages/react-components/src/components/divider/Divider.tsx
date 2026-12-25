import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type DividerProps as WebDividerProps,
  DividerSpec,
} from 'asharyu-design-web';

export type { WebDividerProps };
export { DividerSpec };

export interface DividerProps extends Omit<WebDividerProps, 'children'> {
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const Divider = forwardRef<HTMLDivElement, DividerProps>((props, ref) => {
  const {
    orientation = DividerSpec.defaultProps?.orientation ?? 'horizontal',
    nongdam = DividerSpec.defaultProps?.nongdam ?? 'dam',
    className,
    style,
    children,
  } = props;
  const hasLabel = orientation === 'horizontal' && Boolean(children);

  return (
    <div
      ref={ref}
      role="separator"
      aria-orientation={orientation}
      className={cx(
        'ash-divider-root',
        `ash-divider-${orientation}`,
        `ash-divider-nongdam-${nongdam}`,
        hasLabel && 'ash-divider-with-label',
        className
      )}
      style={style}
    >
      {hasLabel && <span className="ash-divider-label">{children}</span>}
    </div>
  );
});

Divider.displayName = 'Divider';
(Divider as any).spec = DividerSpec;
export default Divider;

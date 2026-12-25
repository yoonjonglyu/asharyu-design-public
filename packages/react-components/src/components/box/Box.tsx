import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type BoxProps as WebBoxProps,
  BoxSpec,
} from 'asharyu-design-web';

export type { WebBoxProps };
export { BoxSpec };

export interface BoxProps
  extends Omit<WebBoxProps, 'children' | 'onClick'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Box = forwardRef<HTMLDivElement, BoxProps>((props, ref) => {
  const {
    void: voidProp = BoxSpec.defaultProps?.void ?? 'medium',
    pressure = BoxSpec.defaultProps?.pressure ?? 'fine',
    bleed = BoxSpec.defaultProps?.bleed ?? false,
    className,
    style,
    children,
    ...rest
  } = props;

  return (
    <div
      ref={ref}
      className={cx(
        'ash-box',
        `ash-void-${voidProp}`,
        `ash-pressure-${pressure}`,
        bleed && 'ash-bleed',
        className
      )}
      style={style}
      {...rest}
    >
      {children}
    </div>
  );
});

Box.displayName = 'Box';
(Box as any).spec = BoxSpec;
export default Box;

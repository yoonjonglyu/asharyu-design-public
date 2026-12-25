import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type SurfaceProps as WebSurfaceProps,
  SurfaceSpec,
} from 'asharyu-design-web';

export type { WebSurfaceProps };
export { SurfaceSpec };

export interface SurfaceProps
  extends Omit<WebSurfaceProps, 'children'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Surface = forwardRef<HTMLDivElement, SurfaceProps>((props, ref) => {
  const {
    variant = SurfaceSpec.defaultProps?.variant ?? 'subtle',
    void: voidProp = SurfaceSpec.defaultProps?.void ?? 'medium',
    pressure = SurfaceSpec.defaultProps?.pressure ?? 'fine',
    bleed = SurfaceSpec.defaultProps?.bleed ?? false,
    className,
    style,
    children,
    ...rest
  } = props;

  return (
    <div
      ref={ref}
      className={cx(
        'ash-surface',
        `ash-variant-${variant}`,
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

Surface.displayName = 'Surface';
(Surface as any).spec = SurfaceSpec;
export default Surface;

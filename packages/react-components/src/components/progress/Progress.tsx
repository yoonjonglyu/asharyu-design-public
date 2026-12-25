import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type ProgressProps as WebProgressProps,
  ProgressSpec,
} from 'asharyu-design-web';

export type { WebProgressProps };
export { ProgressSpec };

export interface ProgressProps
  extends WebProgressProps,
    React.HTMLAttributes<HTMLDivElement> {
  style?: React.CSSProperties;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>((props, ref) => {
  const {
    value = ProgressSpec.defaultProps?.value ?? 0,
    max = ProgressSpec.defaultProps?.max ?? 100,
    variant = ProgressSpec.defaultProps?.variant ?? 'wood',
    size = ProgressSpec.defaultProps?.size ?? 'medium',
    label,
    showValue = ProgressSpec.defaultProps?.showValue ?? false,
    className,
    style,
    ...rest
  } = props;

  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div
      ref={ref}
      className={cx(
        'ash-progress',
        `ash-size-${size}`,
        `ash-variant-${variant}`,
        className
      )}
      style={style}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemax={max}
      {...rest}
    >
      {(label || showValue) && (
        <div className="ash-progress-info">
          {label && <span className="ash-typography ash-typography-variant-caption">{label}</span>}
          {showValue && (
            <span className="ash-typography ash-typography-variant-overline">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div className="ash-progress-track">
        <div className="ash-progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
});

Progress.displayName = 'Progress';
(Progress as any).spec = ProgressSpec;
export default Progress;

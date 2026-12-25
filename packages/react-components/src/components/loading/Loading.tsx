import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type LoadingProps as WebLoadingProps,
  type LoadingType,
  type LoadingSpeed,
  LoadingSpec,
} from 'asharyu-design-web';

export type { WebLoadingProps, LoadingType, LoadingSpeed };
export { LoadingSpec };

export interface LoadingProps
  extends Omit<WebLoadingProps, 'children'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** 오행 순환(cycle) 시 multicolor 별칭 */
  multicolor?: boolean;
  style?: React.CSSProperties;
}

export const Loading = forwardRef<HTMLDivElement, LoadingProps>((props, ref) => {
  const {
    type = LoadingSpec.defaultProps?.type ?? 'enso',
    size = LoadingSpec.defaultProps?.size ?? 'md',
    speed = LoadingSpec.defaultProps?.speed ?? 'normal',
    variant = LoadingSpec.defaultProps?.variant ?? 'water',
    label = LoadingSpec.defaultProps?.label ?? '',
    multiColor,
    multicolor,
    className,
    style,
    children,
    ...rest
  } = props;

  const isMulticolor = multiColor ?? multicolor ?? LoadingSpec.defaultProps?.multiColor ?? false;

  const renderIndicator = () => {
    switch (type) {
      case 'cycle':
        return (
          <div className={cx('ash-loading-indicator', 'ash-indicator-cycle', isMulticolor && 'ash-multicolor')}>
            <div className="ash-cycle-ring">
              <span className="ash-cycle-bead ash-bead-1" />
              <span className="ash-cycle-bead ash-bead-2" />
              <span className="ash-cycle-bead ash-bead-3" />
              <span className="ash-cycle-bead ash-bead-4" />
              <span className="ash-cycle-bead ash-bead-5" />
            </div>
          </div>
        );
      case 'ripple':
        return (
          <div className="ash-loading-indicator ash-indicator-ripple">
            <div className="ash-ripple-core" />
            <div className="ash-ripple-wave ash-wave-1" />
            <div className="ash-ripple-wave ash-wave-2" />
            <div className="ash-ripple-wave ash-wave-3" />
          </div>
        );
      case 'yinyang':
        return (
          <div className="ash-loading-indicator ash-indicator-yinyang">
            <svg viewBox="0 0 100 100" className="ash-yinyang-svg">
              <g className="ash-yinyang-group">
                <circle cx="50" cy="50" r="48" className="ash-yinyang-bg" />
                <path d="M 50 2 A 48 48 0 0 1 50 98 A 24 24 0 0 1 50 50 A 24 24 0 0 0 50 2 Z" className="ash-yinyang-yin" />
                <circle cx="50" cy="26" r="6" className="ash-yinyang-eye-yang" />
                <circle cx="50" cy="74" r="6" className="ash-yinyang-eye-yin" />
                <circle cx="50" cy="50" r="48" className="ash-yinyang-border" />
              </g>
            </svg>
          </div>
        );
      case 'pulse':
        return (
          <div className="ash-loading-indicator ash-indicator-pulse">
            <span className="ash-pulse-dot ash-dot-1" />
            <span className="ash-pulse-dot ash-dot-2" />
            <span className="ash-pulse-dot ash-dot-3" />
          </div>
        );
      case 'enso':
      default:
        return (
          <div className="ash-loading-indicator ash-indicator-enso">
            <div className="ash-enso-stroke" />
          </div>
        );
    }
  };

  const displayLabel = label || children;

  return (
    <div
      ref={ref}
      className={cx(
        'ash-loading',
        `ash-size-${size}`,
        `ash-speed-${speed}`,
        `ash-variant-${variant}`,
        className
      )}
      style={style}
      {...rest}
    >
      {renderIndicator()}
      {displayLabel && <span className="ash-loading-label">{displayLabel}</span>}
    </div>
  );
});

Loading.displayName = 'Loading';
(Loading as any).spec = LoadingSpec;
export default Loading;

import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type AvatarProps as WebAvatarProps,
  AvatarSpec,
} from 'asharyu-design-web';

export type { WebAvatarProps };
export { AvatarSpec };

export interface AvatarProps
  extends Omit<WebAvatarProps, 'children'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>((props, ref) => {
  const {
    src,
    alt = AvatarSpec.defaultProps?.alt ?? '',
    name = '',
    size = AvatarSpec.defaultProps?.size ?? 'md',
    variant = AvatarSpec.defaultProps?.variant ?? 'circle',
    children,
    className,
    style,
    ...rest
  } = props;
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  const getInitials = (text?: string) => {
    if (!text) return '';
    const trimmed = text.trim();
    if (trimmed.length <= 2) return trimmed;
    return trimmed.slice(0, 2);
  };

  return (
    <div
      ref={ref}
      className={cx(
        'ash-avatar-root',
        `ash-avatar-size-${size}`,
        `ash-avatar-${variant}`,
        className
      )}
      style={style}
      role="img"
      aria-label={alt || name || 'avatar'}
      {...rest}
    >
      {showImage ? (
        <img
          src={src}
          alt={alt || name}
          className="ash-avatar-img"
          onError={() => setHasError(true)}
        />
      ) : (
        <span className="ash-avatar-fallback">
          {children || getInitials(name)}
        </span>
      )}
    </div>
  );
});

Avatar.displayName = 'Avatar';
(Avatar as any).spec = AvatarSpec;
export default Avatar;

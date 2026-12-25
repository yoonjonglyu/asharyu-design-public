import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type TagProps as WebTagProps,
  TagSpec,
} from 'asharyu-design-web';

export type { WebTagProps };
export { TagSpec };

export interface TagProps
  extends Omit<WebTagProps, 'children' | 'onRemove'>,
    React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  removable?: boolean;
  style?: React.CSSProperties;
  onRemove?: () => void;
}

export const Tag = forwardRef<HTMLDivElement, TagProps>((props, ref) => {
  const {
    variant = TagSpec.defaultProps?.variant ?? 'wood',
    size = TagSpec.defaultProps?.size ?? 'medium',
    removable = props.removable ?? Boolean(props.onRemove),
    onRemove,
    className,
    style,
    children,
    ...rest
  } = props;

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onRemove?.();
  };

  return (
    <div
      ref={ref}
      className={cx(
        'ash-tag',
        `ash-variant-${variant}`,
        `ash-size-${size}`,
        removable && 'ash-removable',
        className
      )}
      style={style}
      {...rest}
    >
      <span className="ash-tag-text">{children}</span>
      {removable && (
        <button
          type="button"
          className="ash-tag-remove"
          onClick={handleRemove}
          aria-label="Remove tag"
        >
          <span className="ash-tag-remove-icon" />
        </button>
      )}
    </div>
  );
});

Tag.displayName = 'Tag';
(Tag as any).spec = TagSpec;
export default Tag;

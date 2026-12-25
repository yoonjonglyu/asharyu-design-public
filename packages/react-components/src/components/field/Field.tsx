import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type FieldProps as WebFieldProps,
  FieldSpec,
} from 'asharyu-design-web';

export type { WebFieldProps };
export { FieldSpec };

export type FieldCountProp =
  | { current?: number; max?: number }
  | string
  | number;

export interface FieldProps
  extends Omit<WebFieldProps, 'children' | 'count'>,
    React.HTMLAttributes<HTMLDivElement> {
  count?: FieldCountProp;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

export const Field = forwardRef<HTMLDivElement, FieldProps>((props, ref) => {
  const {
    label = FieldSpec.defaultProps?.label ?? '',
    required = FieldSpec.defaultProps?.required ?? false,
    id,
    helperText,
    errorMessage,
    successMessage,
    error = FieldSpec.defaultProps?.error ?? false,
    success = FieldSpec.defaultProps?.success ?? false,
    count,
    className,
    style,
    children,
    ...rest
  } = props;

  let displayCount: React.ReactNode = null;
  let isOverflow = false;

  if (count !== undefined && count !== null) {
    if (typeof count === 'object') {
      const current = count.current ?? 0;
      const max = count.max;
      displayCount = `${current}${max !== undefined ? ` / ${max}` : ''}`;
      if (max !== undefined && current > max) {
        isOverflow = true;
      }
    } else if (typeof count === 'string') {
      displayCount = count;
      if (count.includes('/')) {
        const parts = count.split('/').map((s) => parseInt(s.trim(), 10));
        if (!isNaN(parts[0]) && !isNaN(parts[1]) && parts[0] > parts[1]) {
          isOverflow = true;
        }
      }
    } else if (typeof count === 'number') {
      displayCount = String(count);
    }
  }

  const hasHeader = Boolean(label || displayCount !== null);

  return (
    <div
      ref={ref}
      className={cx(
        'ash-field',
        error && 'ash-has-error',
        success && 'ash-has-success',
        className
      )}
      style={style}
      {...rest}
    >
      {hasHeader && (
        <div className="ash-field-header">
          {label && (
            <div className="ash-field-label-group">
              <label className="ash-field-label" htmlFor={id}>
                {label}
              </label>
              {required && (
                <span
                  className="ash-field-required-dot"
                  aria-label="필수 입력 항목"
                  title="필수 항목"
                />
              )}
            </div>
          )}
          {displayCount !== null && (
            <span
              className={cx('ash-field-counter', isOverflow && 'ash-counter-overflow')}
              aria-live="polite"
            >
              {displayCount}
            </span>
          )}
        </div>
      )}

      <div className="ash-field-control">{children}</div>

      {(error || success || helperText) && (
        <div className="ash-field-footer">
          {error && errorMessage ? (
            <span className="ash-field-error" role="alert">
              {errorMessage}
            </span>
          ) : success && successMessage ? (
            <span className="ash-field-success">{successMessage}</span>
          ) : helperText ? (
            <span className="ash-field-helper">{helperText}</span>
          ) : null}
        </div>
      )}
    </div>
  );
});

Field.displayName = 'Field';
(Field as any).spec = FieldSpec;
export default Field;

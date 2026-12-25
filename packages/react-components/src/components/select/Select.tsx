import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type SelectProps as WebSelectProps,
  type SelectOption,
  SelectSpec,
} from 'asharyu-design-web';

export type { WebSelectProps, SelectOption };
export { SelectSpec };

export interface SelectProps
  extends Omit<WebSelectProps, 'children' | 'defaultValue' | 'onChange' | 'value'>,
    Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size' | 'onChange'> {
  children?: React.ReactNode;
  style?: React.CSSProperties;
  onChange?: (value: string) => void;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>((props, ref) => {
  const {
    value,
    defaultValue = SelectSpec.defaultProps?.defaultValue ?? '',
    placeholder = SelectSpec.defaultProps?.placeholder ?? '',
    options = SelectSpec.defaultProps?.options ?? [],
    size = SelectSpec.defaultProps?.size ?? 'md',
    variant = SelectSpec.defaultProps?.variant ?? 'byeok',
    hasError = SelectSpec.defaultProps?.hasError ?? false,
    disabled = SelectSpec.defaultProps?.disabled ?? false,
    id,
    name,
    onChange,
    className,
    style,
    children,
    ...rest
  } = props;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div
      className={cx(
        'ash-select-root',
        `ash-size-${size}`,
        `ash-variant-${variant}`,
        hasError && 'ash-select-error',
        disabled && 'ash-select-disabled',
        className
      )}
      style={style}
    >
      <select
        ref={ref}
        id={id}
        name={name}
        className={cx('ash-select', `ash-size-${size}`)}
        disabled={disabled}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        {...rest}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.length > 0
          ? options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))
          : children}
      </select>
      <div className="ash-select-arrow" aria-hidden="true">
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 4.5 6 7.5 9 4.5" />
        </svg>
      </div>
    </div>
  );
});

Select.displayName = 'Select';
(Select as any).spec = SelectSpec;
export default Select;

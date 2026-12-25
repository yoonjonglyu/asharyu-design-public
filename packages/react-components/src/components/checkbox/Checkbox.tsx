import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type CheckboxProps as WebCheckboxProps,
  CheckboxSpec,
} from 'asharyu-design-web';

export type { WebCheckboxProps };
export { CheckboxSpec };

export interface CheckboxProps
  extends Omit<WebCheckboxProps, 'label' | 'onChange' | 'value'>,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  label?: React.ReactNode;
  style?: React.CSSProperties;
  onChange?: (checked: boolean) => void;
}

export const Checkbox = forwardRef<HTMLLabelElement, CheckboxProps>((props, ref) => {
  const {
    checked: controlledChecked,
    defaultChecked = CheckboxSpec.defaultProps?.defaultChecked ?? false,
    indeterminate = CheckboxSpec.defaultProps?.indeterminate ?? false,
    label,
    size = CheckboxSpec.defaultProps?.size ?? 'md',
    variant = CheckboxSpec.defaultProps?.variant ?? 'byeok',
    disabled = CheckboxSpec.defaultProps?.disabled ?? false,
    hasError = CheckboxSpec.defaultProps?.hasError ?? false,
    name,
    value,
    id,
    onChange,
    className,
    style,
    ...rest
  } = props;

  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);
  const isChecked = controlledChecked !== undefined ? controlledChecked : uncontrolledChecked;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const next = e.target.checked;
    if (controlledChecked === undefined) {
      setUncontrolledChecked(next);
    }
    onChange?.(next);
  };

  return (
    <label
      ref={ref}
      className={cx(
        'ash-checkbox-root',
        `ash-size-${size}`,
        `ash-variant-${variant}`,
        isChecked && 'ash-checkbox-checked',
        indeterminate && 'ash-checkbox-indeterminate',
        hasError && 'ash-checkbox-error',
        disabled && 'ash-checkbox-disabled',
        className
      )}
      style={style}
    >
      <input
        type="checkbox"
        id={id}
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        className="ash-checkbox-input"
        onChange={handleChange}
        {...rest}
      />
      <span className="ash-checkbox-box" aria-hidden="true">
        {indeterminate ? (
          <svg className="ash-checkbox-icon" viewBox="0 0 16 16" fill="currentColor">
            <rect x="3" y="7" width="10" height="2" rx="0.5" />
          </svg>
        ) : (
          <svg
            className="ash-checkbox-icon"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
          </svg>
        )}
      </span>
      {label && <span className="ash-checkbox-label">{label}</span>}
    </label>
  );
});

Checkbox.displayName = 'Checkbox';
(Checkbox as any).spec = CheckboxSpec;
export default Checkbox;

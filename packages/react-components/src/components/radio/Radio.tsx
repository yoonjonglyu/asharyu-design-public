import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type RadioProps as WebRadioProps,
  RadioSpec,
} from 'asharyu-design-web';

export type { WebRadioProps };
export { RadioSpec };

export interface RadioProps
  extends Omit<WebRadioProps, 'label' | 'onChange' | 'value'>,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  label?: React.ReactNode;
  style?: React.CSSProperties;
  onChange?: (checked: boolean) => void;
}

export const Radio = forwardRef<HTMLLabelElement, RadioProps>((props, ref) => {
  const {
    checked: controlledChecked,
    defaultChecked = RadioSpec.defaultProps?.defaultChecked ?? false,
    label,
    name,
    value,
    size = RadioSpec.defaultProps?.size ?? 'md',
    variant = RadioSpec.defaultProps?.variant ?? 'byeok',
    disabled = RadioSpec.defaultProps?.disabled ?? false,
    hasError = RadioSpec.defaultProps?.hasError ?? false,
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
        'ash-radio-root',
        `ash-size-${size}`,
        `ash-variant-${variant}`,
        isChecked && 'ash-radio-checked',
        hasError && 'ash-radio-error',
        disabled && 'ash-radio-disabled',
        className
      )}
      style={style}
    >
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        className="ash-radio-input"
        onChange={handleChange}
        {...rest}
      />
      <span className="ash-radio-circle" aria-hidden="true">
        <span className="ash-radio-dot" />
      </span>
      {label && <span className="ash-radio-label">{label}</span>}
    </label>
  );
});

Radio.displayName = 'Radio';
(Radio as any).spec = RadioSpec;
export default Radio;

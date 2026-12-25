import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type SwitchProps as WebSwitchProps,
  SwitchSpec,
} from 'asharyu-design-web';

export type { WebSwitchProps };
export { SwitchSpec };

export interface SwitchProps
  extends Omit<WebSwitchProps, 'label' | 'onChange' | 'value'>,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  label?: React.ReactNode;
  style?: React.CSSProperties;
  onChange?: (checked: boolean) => void;
}

export const Switch = forwardRef<HTMLLabelElement, SwitchProps>((props, ref) => {
  const {
    checked: controlledChecked,
    defaultChecked = SwitchSpec.defaultProps?.defaultChecked ?? false,
    label,
    size = SwitchSpec.defaultProps?.size ?? 'md',
    variant = SwitchSpec.defaultProps?.variant ?? 'byeok',
    disabled = SwitchSpec.defaultProps?.disabled ?? false,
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
        'ash-switch-root',
        `ash-size-${size}`,
        `ash-variant-${variant}`,
        isChecked && 'ash-switch-checked',
        disabled && 'ash-switch-disabled',
        className
      )}
      style={style}
    >
      <input
        type="checkbox"
        role="switch"
        id={id}
        name={name}
        value={value}
        checked={isChecked}
        disabled={disabled}
        className="ash-switch-input"
        onChange={handleChange}
        {...rest}
      />
      <span className="ash-switch-track" aria-hidden="true">
        <span className="ash-switch-thumb" />
      </span>
      {label && <span className="ash-switch-label">{label}</span>}
    </label>
  );
});

Switch.displayName = 'Switch';
(Switch as any).spec = SwitchSpec;
export default Switch;

import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type SliderProps as WebSliderProps,
  SliderSpec,
} from 'asharyu-design-web';

export type { WebSliderProps };
export { SliderSpec };

export interface SliderProps
  extends Omit<WebSliderProps, 'onChange' | 'onInput' | 'defaultValue' | 'value'>,
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'onInput' | 'min' | 'max' | 'step' | 'value'> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  style?: React.CSSProperties;
  onChange?: (value: number) => void;
  onInput?: (value: number) => void;
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>((props, ref) => {
  const {
    value: controlledValue,
    defaultValue,
    min = SliderSpec.defaultProps?.min ?? 0,
    max = SliderSpec.defaultProps?.max ?? 100,
    step = SliderSpec.defaultProps?.step ?? 1,
    variant = SliderSpec.defaultProps?.variant ?? 'byeok',
    disabled = SliderSpec.defaultProps?.disabled ?? false,
    name,
    id,
    onChange,
    onInput,
    className,
    style,
    ...rest
  } = props;

  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue ?? min);
  const val = controlledValue !== undefined ? controlledValue : uncontrolledValue;
  const numericVal = Number(val ?? min);
  const percentage = Math.max(0, Math.min(100, ((numericVal - min) / (max - min)) * 100));

  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    const next = parseFloat((e.target as HTMLInputElement).value);
    if (controlledValue === undefined) {
      setUncontrolledValue(next);
    }
    onInput?.(next);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = parseFloat(e.target.value);
    onChange?.(next);
  };

  return (
    <div
      ref={ref}
      className={cx(
        'ash-slider-root',
        `ash-variant-${variant}`,
        disabled && 'ash-slider-disabled',
        className
      )}
      style={style}
    >
      <input
        type="range"
        id={id}
        name={name}
        min={min}
        max={max}
        step={step}
        value={val}
        disabled={disabled}
        className="ash-slider-input"
        onInput={handleInput}
        onChange={handleChange}
        {...rest}
      />
      <div className="ash-slider-track">
        <div className="ash-slider-progress" style={{ width: `${percentage}%` }} />
      </div>
      <div className="ash-slider-thumb" style={{ left: `${percentage}%` }} />
    </div>
  );
});

Slider.displayName = 'Slider';
(Slider as any).spec = SliderSpec;
export default Slider;

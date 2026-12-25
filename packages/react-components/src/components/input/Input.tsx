import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type InputProps as WebInputProps,
  InputSpec,
} from 'asharyu-design-web';

export type { WebInputProps };
export { InputSpec };

export interface InputProps
  extends Omit<WebInputProps, 'prefix' | 'suffix' | 'onChange' | 'onInput' | 'onClear'> {
  defaultValue?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onInput?: (e: React.FormEvent<HTMLInputElement> | any) => void;
  onChange?: (val: any) => void;
  onClear?: () => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    value,
    defaultValue,
    placeholder = InputSpec.defaultProps?.placeholder ?? '',
    size = InputSpec.defaultProps?.size ?? 'md',
    prefix,
    suffix,
    clearable = InputSpec.defaultProps?.clearable ?? false,
    hasError = InputSpec.defaultProps?.hasError ?? false,
    isSuccess = false,
    disabled = InputSpec.defaultProps?.disabled ?? false,
    readOnly = InputSpec.defaultProps?.readOnly ?? false,
    type = 'text',
    id,
    name,
    required,
    ariaLabel,
    className,
    style,
    onInput,
    onChange,
    onClear,
    onFocus,
    onBlur,
    onKeyDown,
  } = props;

  // React restores a controlled field after each change event. Mirroring the
  // prop in an effect can restore the previous keystroke during rapid input.
  const [localValue, setLocalValue] = useState(() => String(defaultValue ?? ''));
  const currentVal = value === undefined ? localValue : String(value);

  const createHybridValue = (rawVal: string, originalEvent?: any) => {
    // Return an enhanced string object that satisfies both:
    // 1) e.target.value (for (e) => setVal(e.target.value))
    // 2) string primitives (for (v) => setVal(v) or direct callback setVal)
    const hybrid = new String(rawVal) as any;
    hybrid.target = { value: rawVal };
    hybrid.currentTarget = { value: rawVal };
    if (originalEvent) {
      hybrid.nativeEvent = originalEvent.nativeEvent;
      hybrid.preventDefault = () => originalEvent.preventDefault?.();
      hybrid.stopPropagation = () => originalEvent.stopPropagation?.();
    } else {
      hybrid.preventDefault = () => {};
      hybrid.stopPropagation = () => {};
    }
    return hybrid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (value === undefined) {
      setLocalValue(val);
    }
    const hybrid = createHybridValue(val, e);
    onChange?.(hybrid);
  };

  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    const val = (e.target as HTMLInputElement).value;
    const hybrid = createHybridValue(val, e);
    onInput?.(hybrid);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (value === undefined) {
      setLocalValue('');
    }
    e.currentTarget.closest('.ash-input-root')?.querySelector('input')?.focus();
    const hybrid = createHybridValue('', e);
    onChange?.(hybrid);
    onClear?.();
  };

  const canClear = clearable && Boolean(currentVal) && !disabled && !readOnly;

  return (
    <div
      className={cx(
        'ash-input-root',
        `ash-size-${size}`,
        hasError && 'ash-error',
        isSuccess && 'ash-success',
        disabled && 'ash-disabled',
        className
      )}
      style={style}
    >
      {prefix && <span className="ash-input-prefix">{prefix}</span>}
      <input
        ref={ref}
        id={id}
        name={name}
        required={required}
        aria-label={ariaLabel}
        aria-invalid={hasError || undefined}
        type={type}
        className="ash-input-field"
        value={currentVal}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        onChange={handleChange}
        onInput={handleInput}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
      />
      {(canClear || suffix) && (
        <span className="ash-input-suffix">
          {canClear && (
            <button
              type="button"
              className="ash-input-clear-btn"
              onClick={handleClear}
              aria-label="입력 내용 지우기"
            >
              ✕
            </button>
          )}
          {suffix}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
(Input as any).spec = InputSpec;
export default Input;

import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type TextFieldProps as WebTextFieldProps,
  TextFieldSpec,
} from 'asharyu-design-web';
import { Field } from '../field/Field';
import { Input } from '../input/Input';
import { Textarea } from '../textarea/Textarea';

export type { WebTextFieldProps };
export { TextFieldSpec };

export interface TextFieldProps
  extends Omit<WebTextFieldProps, 'prefix' | 'suffix' | 'count'> {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  count?: { current?: number; max?: number } | string | number;
  className?: string;
  style?: React.CSSProperties;
}

export const TextField = forwardRef<HTMLDivElement, TextFieldProps>((props, ref) => {
  const {
    value,
    defaultValue = TextFieldSpec.defaultProps?.defaultValue ?? '',
    placeholder = TextFieldSpec.defaultProps?.placeholder ?? '',
    label,
    required = TextFieldSpec.defaultProps?.required ?? false,
    size = TextFieldSpec.defaultProps?.size ?? 'md',
    prefix,
    suffix,
    clearable = TextFieldSpec.defaultProps?.clearable ?? false,
    disabled = TextFieldSpec.defaultProps?.disabled ?? false,
    readOnly = TextFieldSpec.defaultProps?.readOnly ?? false,
    error = TextFieldSpec.defaultProps?.error ?? false,
    helperText,
    errorMessage,
    successMessage,
    count,
    multiline = TextFieldSpec.defaultProps?.multiline ?? false,
    rows = TextFieldSpec.defaultProps?.rows ?? 3,
    resize = TextFieldSpec.defaultProps?.resize ?? 'vertical',
    variant = TextFieldSpec.defaultProps?.variant ?? 'byeok',
    onChange,
    onInput,
    onClear,
    className,
    style,
    ...rest
  } = props;

  return (
    <div ref={ref} className={cx('ash-textfield-root', className)} style={style} {...rest}>
      <Field
        label={label}
        required={required}
        helperText={helperText}
        errorMessage={errorMessage}
        successMessage={successMessage}
        error={error}
        count={count}
        disabled={disabled}
      >
        {multiline ? (
          <Textarea
            value={value}
            defaultValue={defaultValue}
            placeholder={placeholder}
            rows={rows}
            size={size}
            variant={variant}
            resize={resize}
            hasError={error}
            disabled={disabled}
            readOnly={readOnly}
            onInput={onInput}
            onChange={(e) => onChange?.(e.target.value)}
          />
        ) : (
          <Input
            value={value}
            defaultValue={defaultValue}
            placeholder={placeholder}
            size={size}
            variant={variant}
            prefix={prefix}
            suffix={suffix}
            clearable={clearable}
            hasError={error}
            disabled={disabled}
            readOnly={readOnly}
            onInput={onInput as any}
            onChange={(e: any) => {
              const nextVal = typeof e === 'object' && e?.target ? e.target.value : String(e);
              onChange?.(nextVal);
            }}
            onClear={onClear}
          />
        )}
      </Field>
    </div>
  );
});

TextField.displayName = 'TextField';
(TextField as any).spec = TextFieldSpec;
export default TextField;

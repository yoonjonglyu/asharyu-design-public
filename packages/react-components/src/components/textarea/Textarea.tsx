import React, { forwardRef } from 'react';
import { cx } from 'isa-util';
import {
  type TextareaProps as WebTextareaProps,
  TextareaSpec,
} from 'asharyu-design-web';

export type { WebTextareaProps };
export { TextareaSpec };

export interface TextareaProps
  extends Omit<WebTextareaProps, 'defaultValue' | 'onChange' | 'onInput' | 'value'>,
    Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size' | 'onChange' | 'onInput'> {
  className?: string;
  style?: React.CSSProperties;
  onInput?: (value: string) => void;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>((props, ref) => {
  const {
    value,
    defaultValue = TextareaSpec.defaultProps?.defaultValue ?? '',
    placeholder = TextareaSpec.defaultProps?.placeholder ?? '',
    rows = TextareaSpec.defaultProps?.rows ?? 4,
    cols,
    size = TextareaSpec.defaultProps?.size ?? 'md',
    variant = TextareaSpec.defaultProps?.variant ?? 'byeok',
    resize = TextareaSpec.defaultProps?.resize ?? 'vertical',
    maxLength,
    hasError = TextareaSpec.defaultProps?.hasError ?? false,
    disabled = TextareaSpec.defaultProps?.disabled ?? false,
    readOnly = TextareaSpec.defaultProps?.readOnly ?? false,
    id,
    name,
    onInput,
    onChange,
    className,
    style,
    ...rest
  } = props;

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    onInput?.((e.target as HTMLTextAreaElement).value);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e);
  };

  return (
    <div
      className={cx(
        'ash-textarea-root',
        `ash-variant-${variant}`,
        hasError && 'ash-textarea-error',
        disabled && 'ash-textarea-disabled',
        className
      )}
      style={style}
    >
      <textarea
        ref={ref}
        id={id}
        name={name}
        className={cx('ash-textarea', `ash-size-${size}`, `ash-textarea-resize-${resize}`)}
        rows={rows}
        cols={cols}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        disabled={disabled}
        readOnly={readOnly}
        onInput={handleInput}
        onChange={handleChange}
        {...rest}
      />
    </div>
  );
});

Textarea.displayName = 'Textarea';
(Textarea as any).spec = TextareaSpec;
export default Textarea;

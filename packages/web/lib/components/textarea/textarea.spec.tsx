import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './textarea.css';

export interface TextareaProps {
  /** 텍스트 영역 값 */
  value?: string;
  /** 기본값 */
  defaultValue?: string;
  /** 플레이스홀더 */
  placeholder?: string;
  /** 행 수 (높이) */
  rows?: number;
  /** 열 수 */
  cols?: number;
  /** 크기 규격 (sm, md, lg) */
  size?: 'sm' | 'md' | 'lg';
  /** 포커스 시 잉크 번짐 기운 (byeok: 청록, ja: 보라) */
  variant?: 'byeok' | 'ja';
  /** 리사이즈 옵션 ('none' | 'vertical' | 'horizontal' | 'both') */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  /** 최대 입력 문자수 */
  maxLength?: number;
  required?: boolean;
  ariaLabel?: string;
  /** 에러 상태 여부 */
  hasError?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 읽기 전용 여부 */
  readOnly?: boolean;
  /** HTML id 속성 */
  id?: string;
  /** HTML name 속성 */
  name?: string;
  /** 입력 이벤트 콜백 */
  onInput?: (value: string, event?: Event) => void;
  /** 변경 완료 이벤트 콜백 */
  onChange?: (value: string, event?: Event) => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface TextareaState {
  currentValue: string;
}

/**
 * Asharyu Textarea - Universal Component Spec
 * 여러 줄 텍스트 입력을 위한 기본 프리미티브 컴포넌트
 * 0.5px 예리한 묵선, 한지 배경 질감, 리사이즈 제어 및 번짐(Bleed) 포커스 지원
 */
export const TextareaSpec: ComponentSpec<TextareaProps, TextareaState> = {
  name: 'ash-textarea',
  defaultProps: {
    defaultValue: '',
    placeholder: '',
    rows: 4,
    size: 'md',
    variant: 'byeok',
    resize: 'vertical',
    hasError: false,
    disabled: false,
    readOnly: false,
    className: '',
  },

  observedAttributes: ['value', 'placeholder', 'rows', 'size', 'variant', 'resize', 'maxlength', 'disabled', 'readonly'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'rows') return parseInt(value, 10);
    if (name === 'maxlength') return parseInt(value, 10);
    if (name === 'disabled') return value !== 'false';
    if (name === 'readonly') return value !== 'false';
    return value;
  },

  getInitialState(props: TextareaProps): TextareaState {
    return {
      currentValue: props.value ?? props.defaultValue ?? '',
    };
  },

  render(props, state, context) {
    const val = props.value !== undefined ? props.value : (state?.currentValue ?? '');
    const size = props.size || 'md';
    const variant = props.variant || 'byeok';
    const resize = props.resize || 'vertical';

    const handleInput = (e: any) => {
      const target = e.target as HTMLTextAreaElement;
      const nextValue = target.value;
      if (context.element) e.stopPropagation();
      if (context?.setState) {
        context.setState({ currentValue: nextValue }, { render: false });
      }
      if (props.onInput) {
        props.onInput(nextValue, e);
      }
      if (context?.emit) {
        context.emit('input', { value: nextValue });
      }
    };

    const handleChange = (e: any) => {
      const target = e.target as HTMLTextAreaElement;
      const nextValue = target.value;
      if (context.element) e.stopPropagation();
      if (props.onChange) {
        props.onChange(nextValue, e);
      }
      if (context?.emit) {
        context.emit('change', { value: nextValue });
      }
    };

    return (
      <div
        className={cx(
          'ash-textarea-root',
          `ash-variant-${variant}`,
          props.hasError && 'ash-textarea-error',
          props.disabled && 'ash-textarea-disabled',
          props.className
        )}
      >
        <textarea
          id={props.id}
          name={props.name}
          className={cx(
            'ash-textarea',
            `ash-size-${size}`,
            `ash-textarea-resize-${resize}`
          )}
          rows={props.rows}
          cols={props.cols}
          placeholder={props.placeholder}
          value={val}
          maxLength={props.maxLength}
          disabled={props.disabled}
          readOnly={props.readOnly}
          required={props.required}
          aria-label={props.ariaLabel}
          aria-invalid={props.hasError || undefined}
          onInput={handleInput}
          onChange={handleChange}
        />
      </div>
    );
  },
};

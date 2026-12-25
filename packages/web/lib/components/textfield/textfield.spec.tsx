import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import { Field } from '../field/Field';
import { Input } from '../input/Input';
import { Textarea } from '../textarea/Textarea';
import './textfield.css';

export interface TextFieldProps {
  /** 입력 필드 값 */
  value?: string;
  /** 기본값 */
  defaultValue?: string;
  /** 플레이스홀더 */
  placeholder?: string;
  /** 상단 라벨 */
  label?: string;
  id?: string;
  name?: string;
  /** 필수 입력 항목 여부 (화 火 붉은 점 표시) */
  required?: boolean;
  /** 크기 규격 (sm: 32px, md: 40px, lg: 48px) */
  size?: 'sm' | 'md' | 'lg';
  /** 앞쪽 장식/아이콘 (단행 입력 시) */
  prefix?: JSX.Children;
  /** 뒤쪽 장식/단위 (단행 입력 시) */
  suffix?: JSX.Children;
  /** 즉시 비우기 ✕ 버튼 */
  clearable?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 읽기 전용 여부 */
  readOnly?: boolean;
  /** 오류 상태 여부 */
  error?: boolean;
  /** 안내/도움말 텍스트 */
  helperText?: string;
  /** 오류 메시지 */
  errorMessage?: string;
  /** 성공 메시지 */
  successMessage?: string;
  /** 문자수 카운터 (예: "0 / 100") */
  count?: string;
  /** 다행(Multiline / Textarea) 입력 모드 여부 */
  multiline?: boolean;
  /** 다행 입력 시 표시할 기본 행 수 */
  rows?: number;
  /** 다행 입력 시 리사이즈 허용 방향 */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  /** 포커스 번짐 기운 (byeok: 청록, ja: 보라) */
  variant?: 'byeok' | 'ja';
  /** 값 변경 완료 이벤트 콜백 */
  onChange?: (value: string) => void;
  /** 실시간 입력 이벤트 콜백 */
  onInput?: (value: string) => void;
  /** 지우기 클릭 이벤트 콜백 */
  onClear?: () => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface TextFieldState {
  currentValue: string;
}

/**
 * Asharyu TextField - Composite Component Spec (Molecule)
 * 폼 필드 레이아웃(Field)과 입력 컨트롤(Input / Textarea)을 결합하여
 * 라벨, 필수 표시, 안내/에러 문구, 글자 수 세기 등을 한 번에 제공하는 통합 편의 컴포넌트입니다.
 */
export const TextFieldSpec: ComponentSpec<TextFieldProps, TextFieldState> = {
  name: 'ash-textfield',
  defaultProps: {
    defaultValue: '',
    placeholder: '',
    size: 'md',
    variant: 'byeok',
    multiline: false,
    rows: 3,
    resize: 'vertical',
    disabled: false,
    readOnly: false,
    error: false,
    required: false,
    clearable: false,
    className: '',
  },

  observedAttributes: [
    'value',
    'placeholder',
    'label',
    'size',
    'variant',
    'disabled',
    'readonly',
    'error',
    'required',
    'clearable',
    'multiline',
    'rows',
    'count',
    'helper-text',
    'error-message',
  ],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'disabled' || name === 'readonly' || name === 'error' || name === 'required' || name === 'clearable' || name === 'multiline') {
      return value !== 'false';
    }
    if (name === 'rows') return parseInt(value, 10);
    return value;
  },

  getInitialState(props: TextFieldProps): TextFieldState {
    return {
      currentValue: props.value ?? props.defaultValue ?? '',
    };
  },

  render(props, state, ctx) {
    const error = Boolean(props.error);
    const disabled = Boolean(props.disabled);
    const readOnly = Boolean(props.readOnly);
    const multiline = Boolean(props.multiline);
    const currentValue = props.value !== undefined ? props.value : (state?.currentValue ?? '');

    const handleInput = (val: string, event?: Event) => {
      if (ctx.element) event?.stopPropagation();
      if (ctx?.setState) {
        ctx.setState({ currentValue: val }, { render: false });
      }
      props.onInput?.(val);
      if (ctx?.emit) {
        ctx.emit('input', { value: val });
      }
    };

    const handleChange = (val: string, event?: Event) => {
      if (ctx.element) event?.stopPropagation();
      props.onChange?.(val);
      if (ctx?.emit) {
        ctx.emit('change', { value: val });
      }
    };

    const handleClear = () => {
      if (ctx?.setState) {
        ctx.setState({ currentValue: '' }, { render: false });
      }
      props.onClear?.();

      if (ctx?.emit) {
        ctx.emit('clear', {});

      }
    };

    return (
      <div className={cx('ash-textfield-root', props.className)}>
        <Field
          label={props.label}
          id={props.id}
          required={props.required}
          helperText={props.helperText}
          errorMessage={props.errorMessage}
          successMessage={props.successMessage}
          hasError={error}
          count={props.count}
          disabled={disabled}
        >
          {multiline ? (
            <Textarea
              value={currentValue}
              id={props.id}
              name={props.name}
              ariaLabel={props.label}
              required={props.required}
              placeholder={props.placeholder}
              rows={props.rows}
              size={props.size}
              variant={props.variant}
              resize={props.resize}
              hasError={error}
              disabled={disabled}
              readOnly={readOnly}
              onInput={handleInput}
              onChange={handleChange}
            />
          ) : (
            <Input
              value={currentValue}
              id={props.id}
              name={props.name}
              ariaLabel={props.label}
              required={props.required}
              placeholder={props.placeholder}
              size={props.size}
              variant={props.variant}
              prefix={props.prefix}
              suffix={props.suffix}
              clearable={props.clearable}
              hasError={error}
              disabled={disabled}
              readOnly={readOnly}
              onInput={handleInput}
              onChange={handleChange}
              onClear={handleClear}
            />
          )}
        </Field>
      </div>
    );
  },
};

import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './input.css';

export interface InputProps {
  /** 입력 필드 값 */
  value?: string;
  defaultValue?: string;
  required?: boolean;
  ariaLabel?: string;
  /** 플레이스홀더 */
  placeholder?: string;
  /** 크기 규격 (sm: 32px, md: 40px, lg: 48px) */
  size?: 'sm' | 'md' | 'lg';
  /** 앞쪽 요소 (아이콘, 단위 기호 등) */
  prefix?: JSX.Children;
  /** 뒤쪽 요소 (단위 텍스트, 액션 버튼 등) */
  suffix?: JSX.Children;
  /** 내용이 있을 때 즉시 비울 수 있는 ✕ 버튼 표시 여부 */
  clearable?: boolean;
  /** 에러 상태 여부 (화(火)의 붉은 묵선) */
  hasError?: boolean;
  /** 성공 상태 여부 (목(木)의 푸른 묵선) */
  isSuccess?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 읽기 전용 여부 */
  readOnly?: boolean;
  /** 입력 타입 ('text', 'password', 'search', 'email', 'number' 등) */
  type?: string;
  /** HTML id 속성 */
  id?: string;
  /** HTML name 속성 */
  name?: string;
  /** 입력 이벤트 콜백 */
  onInput?: (value: string, event?: Event) => void;
  /** 변경 완료 이벤트 콜백 */
  onChange?: (value: string, event?: Event) => void;
  /** 클리어 버튼 클릭 콜백 */
  onClear?: () => void;
  /** 변형 (테마/색상) */
  variant?: string;
  /** 추가 클래스명 */
  className?: string;
  /** 추가 인라인 스타일 */
  style?: any;
}

export interface InputState {
  currentValue: string;
}

/**
 * Asharyu Input - Universal Component Spec
 * 순수 1행 입력 컨트롤 (Primitive Atom)
 * Prefix/Suffix 슬롯, 0.5px 예리한 묵선, 엄격한 높이 규격 및 잉크 번짐 포커스 효과
 */
export const InputSpec: ComponentSpec<InputProps, InputState> = {
  name: 'ash-input',
  defaultProps: {
    defaultValue: '',
    placeholder: '',
    size: 'md',
    hasError: false,
    isSuccess: false,
    clearable: false,
    disabled: false,
    readOnly: false,
    type: 'text',
    className: '',
  },
  initialState: (props) => ({
    currentValue: props.value ?? props.defaultValue ?? '',
  }),
  lifecycle: {
    onMount: (ctx) => {
      if (ctx.props.value !== undefined) {
        ctx.setState({ currentValue: ctx.props.value }, { render: false });
      }
    },
    onUpdate: (prev, next, ctx) => {
      if (next.value !== undefined && next.value !== prev.value) {
        ctx.setState({ currentValue: next.value }, { render: false });
      }
      if (prev.hasError !== next.hasError) {
        ctx.emit('error-state-change', { hasError: next.hasError });
      }
    },
  },
  render: (props, state, ctx) => {
    const disabled = Boolean(props.disabled);
    const readOnly = Boolean(props.readOnly);
    const hasError = Boolean(props.hasError);
    const isSuccess = Boolean(props.isSuccess);
    const size = props.size || 'md';
    const currentValue = state?.currentValue ?? props.value ?? '';
    const canClear = Boolean(props.clearable && !disabled && !readOnly);

    const rootClasses = cx([
      'ash-input-root',
      `ash-size-${size}`,
      hasError ? 'ash-error' : '',
      isSuccess ? 'ash-success' : '',
      disabled ? 'ash-disabled' : '',
      props.className || '',
    ]);

    const handleInput = (e: any) => {
      const val = e.target.value;
      if (ctx.element) e.stopPropagation();
      const clear = e.target.closest('.ash-input-root')?.querySelector('.ash-input-clear-btn');
      if (clear) clear.hidden = !val;
      ctx.setState({ currentValue: val }, { render: false });
      ctx.emit('input', val);
      props.onInput?.(val, e);
    };

    const handleChange = (e: any) => {
      const val = e.target.value;
      if (ctx.element) e.stopPropagation();
      ctx.emit('change', val);
      props.onChange?.(val, e);
    };

    const handleClear = (e: any) => {
      e.stopPropagation();
      const input = e.currentTarget.closest(".ash-input-root")?.querySelector("input");
      if (input) { input.value = ''; input.focus(); }
      e.currentTarget.hidden = true;
      ctx.setState({ currentValue: '' }, { render: false });
      ctx.emit('input', '');
      ctx.emit('change', '');
      props.onInput?.('', e);
      props.onChange?.('', e);
      props.onClear?.();
    };

    return (
      <div className={rootClasses}>
        {props.prefix && <span className="ash-input-prefix">{props.prefix as any}</span>}
        <input
          id={props.id}
          name={props.name}
          type={props.type || 'text'}
          className="ash-input-field"
          value={currentValue}
          placeholder={props.placeholder || ''}
          disabled={disabled}
          readOnly={readOnly}
          required={props.required}
          aria-label={props.ariaLabel}
          aria-invalid={hasError || undefined}
          onInput={handleInput}
          onChange={handleChange}
        />
        {(canClear || props.suffix) && (
          <span className="ash-input-suffix">
            {canClear && (
              <button
                type="button"
                className="ash-input-clear-btn"
                onClick={handleClear}
                aria-label="입력 내용 지우기"
                hidden={!currentValue}
              >
                ✕
              </button>
            )}
            {props.suffix as any}
          </span>
        )}
      </div>
    );
  },
};

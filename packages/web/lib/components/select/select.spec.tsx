import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './select.css';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps {
  /** 현재 선택된 값 */
  value?: string;
  /** 기본 선택 값 */
  defaultValue?: string;
  /** 미선택 시 표시할 플레이스홀더 */
  placeholder?: string;
  /** 옵션 목록 */
  options?: SelectOption[];
  /** 크기 규격 (sm: 32px, md: 40px, lg: 48px) */
  size?: 'sm' | 'md' | 'lg';
  /** 포커스 시 잉크 번짐 기운 (byeok: 청록, ja: 보라) */
  variant?: 'byeok' | 'ja';
  /** 에러 상태 여부 (화(火)의 붉은 묵선) */
  hasError?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** HTML id 속성 */
  id?: string;
  /** HTML name 속성 */
  name?: string;
  /** 변경 이벤트 콜백 */
  onChange?: (value: string) => void;
  /** 직접 넘기는 option 자식 노드 */
  children?: JSX.Children;
  /** 추가 클래스명 */
  className?: string;
}

export interface SelectState {
  currentValue: string;
}

/**
 * Asharyu Select - Universal Component Spec
 * 0.5px 예리한 묵선과 한지 질감 배경, 절제된 먹선 드롭다운 화살표와 번짐(Bleed) 포커스를 제공하는 선택 프리미티브
 */
export const SelectSpec: ComponentSpec<SelectProps, SelectState> = {
  name: 'ash-select',
  defaultProps: {
    defaultValue: '',
    placeholder: '',
    options: [],
    size: 'md',
    variant: 'byeok',
    hasError: false,
    disabled: false,
    className: '',
  },

  observedAttributes: ['value', 'placeholder', 'size', 'variant', 'disabled'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'disabled') return value !== 'false';
    return value;
  },

  getInitialState(props: SelectProps): SelectState {
    return {
      currentValue: props.value ?? props.defaultValue ?? '',
    };
  },

  render(props, state, context) {
    const val = props.value !== undefined ? props.value : (state?.currentValue ?? '');
    const size = props.size || 'md';
    const variant = props.variant || 'byeok';
    const options = props.options || [];

    const handleChange = (e: Event) => {
      const target = e.target as HTMLSelectElement;
      const nextValue = target.value;
      if (context.element) e.stopPropagation();
      if (context?.setState) {
        context.setState({ currentValue: nextValue });
      }
      if (props.onChange) {
        props.onChange(nextValue);
      }
      if (context?.emit) {
        context.emit('change', { value: nextValue });
      }
    };

    return (
      <div
        className={cx(
          'ash-select-root',
          `ash-size-${size}`,
          `ash-variant-${variant}`,
          props.hasError && 'ash-select-error',
          props.disabled && 'ash-select-disabled',
          props.className
        )}
      >
        <select
          id={props.id}
          name={props.name}
          className={cx('ash-select', `ash-size-${size}`)}
          disabled={props.disabled}
          value={val}
          onChange={handleChange}
        >
          {props.placeholder && (
            <option value="" disabled selected={!val}>
              {props.placeholder}
            </option>
          )}
          {options.length > 0
            ? options.map((opt) => (
                <option value={opt.value} disabled={opt.disabled} selected={opt.value === val}>
                  {opt.label}
                </option>
              ))
            : props.children}
        </select>
        <div className="ash-select-arrow" aria-hidden="true">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 4.5 6 7.5 9 4.5" />
          </svg>
        </div>
      </div>
    );
  },
};

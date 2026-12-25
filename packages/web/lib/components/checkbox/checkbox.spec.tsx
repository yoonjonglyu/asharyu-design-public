import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './checkbox.css';

export interface CheckboxProps {
  /** 체크 여부 */
  checked?: boolean;
  /** 기본 체크 여부 */
  defaultChecked?: boolean;
  /** 중간(일부 선택) 상태 여부 */
  indeterminate?: boolean;
  /** 텍스트 라벨 */
  label?: JSX.Children;
  /** 크기 규격 (sm: 16px, md: 20px, lg: 24px) */
  size?: 'sm' | 'md' | 'lg';
  /** 체크 색상 계열 (byeok: 목(木) 담청, muk: 심묵) */
  variant?: 'byeok' | 'muk';
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 오류 상태 여부 */
  hasError?: boolean;
  /** HTML name 속성 */
  name?: string;
  /** HTML value 속성 */
  value?: string;
  /** HTML id 속성 */
  id?: string;
  /** 상태 변경 콜백 */
  onChange?: (checked: boolean) => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface CheckboxState {
  isChecked: boolean;
}

/**
 * Asharyu Checkbox - Universal Component Spec
 * 0.5px 예리한 묵선 프레임과 한지 질감, 절제된 기운생동 체크 인디케이터
 */
export const CheckboxSpec: ComponentSpec<CheckboxProps, CheckboxState> = {
  name: 'ash-checkbox',
  defaultProps: {
    checked: undefined,
    defaultChecked: false,
    indeterminate: false,
    size: 'md',
    variant: 'byeok',
    disabled: false,
    hasError: false,
    className: '',
  },

  observedAttributes: ['checked', 'indeterminate', 'size', 'variant', 'disabled', 'name', 'value'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'checked' || name === 'indeterminate' || name === 'disabled') {
      return value !== 'false';
    }
    return value;
  },

  getInitialState(props: CheckboxProps): CheckboxState {
    return {
      isChecked: props.checked ?? props.defaultChecked ?? false,
    };
  },

  render(props, state, context) {
    const isChecked = props.checked !== undefined ? props.checked : (state?.isChecked ?? false);
    const size = props.size || 'md';
    const variant = props.variant || 'byeok';
    const indeterminate = Boolean(props.indeterminate);

    const handleChange = (e: Event) => {
      if (props.disabled) return;
      const target = e.target as HTMLInputElement;
      const nextChecked = target.checked;
      if (context?.setState) {
        context.setState({ isChecked: nextChecked });
      }
      if (props.onChange) {
        props.onChange(nextChecked);
      }
      if (context?.emit) {
        context.emit('change', { checked: nextChecked });
      }
    };

    return (
      <label
        className={cx(
          'ash-checkbox-root',
          `ash-size-${size}`,
          `ash-variant-${variant}`,
          isChecked && 'ash-checkbox-checked',
          indeterminate && 'ash-checkbox-indeterminate',
          props.hasError && 'ash-checkbox-error',
          props.disabled && 'ash-checkbox-disabled',
          props.className
        )}
      >
        <input
          type="checkbox"
          id={props.id}
          name={props.name}
          value={props.value}
          checked={isChecked}
          disabled={props.disabled}
          className="ash-checkbox-input"
          onChange={handleChange}
        />
        <span className="ash-checkbox-box" aria-hidden="true">
          {indeterminate ? (
            <svg className="ash-checkbox-icon" viewBox="0 0 16 16" fill="currentColor">
              <rect x="3" y="7" width="10" height="2" rx="0.5" />
            </svg>
          ) : (
            <svg
              className="ash-checkbox-icon"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="3.5 8.5 6.5 11.5 12.5 4.5" />
            </svg>
          )}
        </span>
        {props.label && <span className="ash-checkbox-label">{props.label}</span>}
      </label>
    );
  },
};

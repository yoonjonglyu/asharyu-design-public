import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './radio.css';

export interface RadioProps {
  /** 선택 여부 */
  checked?: boolean;
  /** 기본 선택 여부 */
  defaultChecked?: boolean;
  /** 텍스트 라벨 */
  label?: JSX.Children;
  /** 라디오 그룹 이름 */
  name?: string;
  /** 라디오 항목 값 */
  value?: string;
  /** 크기 규격 (sm: 16px, md: 20px, lg: 24px) */
  size?: 'sm' | 'md' | 'lg';
  /** 색상 계열 (byeok: 목 담청, muk: 심묵) */
  variant?: 'byeok' | 'muk';
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 오류 상태 여부 */
  hasError?: boolean;
  /** HTML id 속성 */
  id?: string;
  /** 상태 변경 콜백 */
  onChange?: (checked: boolean) => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface RadioState {
  isChecked: boolean;
}

/**
 * Asharyu Radio - Universal Component Spec
 * 0.5px 예리한 묵선 원형 프레임과 수묵 묵심(墨心) 도트 애니메이션
 */
export const RadioSpec: ComponentSpec<RadioProps, RadioState> = {
  name: 'ash-radio',
  defaultProps: {
    checked: undefined,
    defaultChecked: false,
    size: 'md',
    variant: 'byeok',
    disabled: false,
    hasError: false,
    className: '',
  },

  observedAttributes: ['checked', 'name', 'value', 'size', 'variant', 'disabled'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'checked' || name === 'disabled') {
      return value !== 'false';
    }
    return value;
  },

  getInitialState(props: RadioProps): RadioState {
    return {
      isChecked: props.checked ?? props.defaultChecked ?? false,
    };
  },

  render(props, state, context) {
    const isChecked = props.checked !== undefined ? props.checked : (state?.isChecked ?? false);
    const size = props.size || 'md';
    const variant = props.variant || 'byeok';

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
          'ash-radio-root',
          `ash-size-${size}`,
          `ash-variant-${variant}`,
          isChecked && 'ash-radio-checked',
          props.hasError && 'ash-radio-error',
          props.disabled && 'ash-radio-disabled',
          props.className
        )}
      >
        <input
          type="radio"
          id={props.id}
          name={props.name}
          value={props.value}
          checked={isChecked}
          disabled={props.disabled}
          className="ash-radio-input"
          onChange={handleChange}
        />
        <span className="ash-radio-circle" aria-hidden="true">
          <span className="ash-radio-dot" />
        </span>
        {props.label && <span className="ash-radio-label">{props.label}</span>}
      </label>
    );
  },
};

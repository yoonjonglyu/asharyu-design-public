import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './switch.css';

export interface SwitchProps {
  /** 켜짐 여부 */
  checked?: boolean;
  /** 기본 켜짐 여부 */
  defaultChecked?: boolean;
  /** 텍스트 라벨 */
  label?: JSX.Children;
  /** 크기 규격 (sm, md, lg) */
  size?: 'sm' | 'md' | 'lg';
  /** 색상 계열 (byeok: 목 담청, muk: 심묵) */
  variant?: 'byeok' | 'muk';
  /** 비활성화 여부 */
  disabled?: boolean;
  /** HTML name 속성 */
  name?: string;
  /** HTML value 속성 */
  value?: string;
  /** HTML id 속성 */
  id?: string;
  /** 변경 이벤트 콜백 */
  onChange?: (checked: boolean) => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface SwitchState {
  isChecked: boolean;
}

/**
 * Asharyu Switch - Universal Component Spec
 * 음양(陰陽) 전환의 미학을 담은 0.5px 묵선 트랙과 한지 썸 토글 스위치
 */
export const SwitchSpec: ComponentSpec<SwitchProps, SwitchState> = {
  name: 'ash-switch',
  defaultProps: {
    checked: undefined,
    defaultChecked: false,
    size: 'md',
    variant: 'byeok',
    disabled: false,
    className: '',
  },

  observedAttributes: ['checked', 'size', 'variant', 'disabled', 'name', 'value'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'checked' || name === 'disabled') {
      return value !== 'false';
    }
    return value;
  },

  getInitialState(props: SwitchProps): SwitchState {
    return {
      isChecked: props.checked ?? props.defaultChecked ?? false,
    };
  },

  render(props, state, context) {
    const isChecked = props.checked !== undefined ? props.checked : (state?.isChecked ?? false);
    const size = props.size || 'md';
    const variant = props.variant || 'byeok';

    const handleChange = (e: any) => {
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
          'ash-switch-root',
          `ash-size-${size}`,
          `ash-variant-${variant}`,
          isChecked && 'ash-switch-checked',
          props.disabled && 'ash-switch-disabled',
          props.className
        )}
      >
        <input
          type="checkbox"
          role="switch"
          id={props.id}
          name={props.name}
          value={props.value}
          checked={isChecked}
          disabled={props.disabled}
          className="ash-switch-input"
          onChange={handleChange}
        />
        <span className="ash-switch-track" aria-hidden="true">
          <span className="ash-switch-thumb" />
        </span>
        {props.label && <span className="ash-switch-label">{props.label}</span>}
      </label>
    );
  },
};

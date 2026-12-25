import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './slider.css';

export interface SliderProps {
  /** 현재 값 */
  value?: number;
  /** 기본값 */
  defaultValue?: number;
  /** 최소값 */
  min?: number;
  /** 최대값 */
  max?: number;
  /** 증감 단계 */
  step?: number;
  /** 색상 계열 (byeok: 목 담청, muk: 수묵 농담) */
  variant?: 'byeok' | 'muk';
  /** 비활성화 여부 */
  disabled?: boolean;
  /** HTML name 속성 */
  name?: string;
  /** HTML id 속성 */
  id?: string;
  /** 값 변경 콜백 */
  onChange?: (value: number) => void;
  /** 실시간 입력 콜백 */
  onInput?: (value: number) => void;
  /** 추가 클래스명 */
  className?: string;
}

export interface SliderState {
  currentValue: number;
}

/**
 * Asharyu Slider - Universal Component Spec
 * 담묵에서 농묵으로 번져가는 수묵 그라디언트 트랙과 0.5px 묵선 슬라이더
 */
export const SliderSpec: ComponentSpec<SliderProps, SliderState> = {
  name: 'ash-slider',
  defaultProps: {
    min: 0,
    max: 100,
    step: 1,
    variant: 'byeok',
    disabled: false,
    className: '',
  },

  observedAttributes: ['value', 'min', 'max', 'step', 'variant', 'disabled'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'value' || name === 'min' || name === 'max' || name === 'step') {
      return parseFloat(value);
    }
    if (name === 'disabled') return value !== 'false';
    return value;
  },

  getInitialState(props: SliderProps): SliderState {
    return {
      currentValue: props.value ?? props.defaultValue ?? props.min ?? 0,
    };
  },

  render(props, state, context) {
    const min = props.min ?? 0;
    const max = props.max ?? 100;
    const step = props.step ?? 1;
    const variant = props.variant || 'byeok';
    const val = props.value !== undefined ? props.value : (state?.currentValue ?? min);

    const percentage = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));

    const handleInput = (e: any) => {
      const target = e.target as HTMLInputElement;
      const nextVal = parseFloat(target.value);
      if (context?.setState) {
        context.setState({ currentValue: nextVal });
      }
      if (props.onInput) {
        props.onInput(nextVal);
      }
      if (context?.emit) {
        context.emit('input', { value: nextVal });
      }
    };

    const handleChange = (e: any) => {
      const target = e.target as HTMLInputElement;
      const nextVal = parseFloat(target.value);
      if (props.onChange) {
        props.onChange(nextVal);
      }
      if (context?.emit) {
        context.emit('change', { value: nextVal });
      }
    };

    return (
      <div
        className={cx(
          'ash-slider-root',
          `ash-variant-${variant}`,
          props.disabled && 'ash-slider-disabled',
          props.className
        )}
      >
        <input
          type="range"
          id={props.id}
          name={props.name}
          min={min}
          max={max}
          step={step}
          value={val}
          disabled={props.disabled}
          className="ash-slider-input"
          onInput={handleInput}
          onChange={handleChange}
        />
        <div className="ash-slider-track">
          <div className="ash-slider-progress" style={{ width: `${percentage}%` }} />
        </div>
        <div className="ash-slider-thumb" style={{ left: `${percentage}%` }} />
      </div>
    );
  },
};

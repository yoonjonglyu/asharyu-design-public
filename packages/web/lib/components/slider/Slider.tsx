import { registerWebComponent } from '../../core/createWebComponent';
import { SliderProps, SliderState, SliderSpec } from './slider.spec';

export type { SliderProps, SliderState };
export { SliderSpec };

/**
 * W3C 표준 Custom Element (<ash-slider>) 등록
 * HTML에서 `<ash-slider min="0" max="100" value="50"></ash-slider>` 형태로 직접 사용 가능합니다.
 */
export const AshSlider = registerWebComponent(SliderSpec);

/**
 * Slider 컴포넌트: 담묵에서 농묵으로 번져가는 수묵 그라디언트 트랙과 0.5px 묵선 슬라이더입니다.
 *
 * JSX 함수형 호출 및 <ash-slider> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Slider: JSX.Component<SliderProps> = (props) => {
  return SliderSpec.render(
    props,
    { currentValue: props.value ?? props.defaultValue ?? props.min ?? 0 },
    {
      element: null,
      props,
      state: { currentValue: props.value ?? props.defaultValue ?? props.min ?? 0 },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Slider;

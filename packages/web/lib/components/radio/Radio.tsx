import { registerWebComponent } from '../../core/createWebComponent';
import { RadioProps, RadioState, RadioSpec } from './radio.spec';

export type { RadioProps, RadioState };
export { RadioSpec };

/**
 * W3C 표준 Custom Element (<ash-radio>) 등록
 * HTML에서 `<ash-radio label="옵션 1"></ash-radio>` 형태로 직접 사용 가능합니다.
 */
export const AshRadio = registerWebComponent(RadioSpec);

/**
 * Radio 컴포넌트: 0.5px 묵선 원형 테두리와 수묵 묵심(墨心) 도트 애니메이션을 지원하는 라디오 버튼입니다.
 *
 * JSX 함수형 호출 및 <ash-radio> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Radio: JSX.Component<RadioProps> = (props) => {
  return RadioSpec.render(
    props,
    { isChecked: props.checked ?? props.defaultChecked ?? false },
    {
      element: null,
      props,
      state: { isChecked: props.checked ?? props.defaultChecked ?? false },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Radio;

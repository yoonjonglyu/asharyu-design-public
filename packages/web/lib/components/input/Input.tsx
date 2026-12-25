import { registerWebComponent } from '../../core/createWebComponent';
import { InputProps, InputState, InputSpec } from './input.spec';

export type { InputProps, InputState };
export { InputSpec };

/**
 * W3C 표준 Custom Element (<ash-input>) 등록
 * HTML에서 `<ash-input label="사용자명" placeholder="입력하세요"></ash-input>` 형태로 직접 사용 가능합니다.
 */
export const AshInput = registerWebComponent(InputSpec);

/**
 * Input 컴포넌트: Docs의 0.5px 예리한 묵선과 bleed 번짐 포커스, 에러/성공 상태를 구현한 입력 필드입니다.
 *
 * JSX 함수형 호출 및 <ash-input> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Input: JSX.Component<InputProps> = (props) => {
  return InputSpec.render(
    props,
    { currentValue: props.value ?? props.defaultValue ?? '' },
    {
      element: null,
      props,
      state: { currentValue: props.value ?? props.defaultValue ?? '' },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Input;

import { registerWebComponent } from '../../core/createWebComponent';
import { ButtonProps, ButtonState, ButtonSpec } from './button.spec';

export type { ButtonProps, ButtonState };
export { ButtonSpec };

/**
 * W3C 표준 Custom Element (<ash-button>) 등록
 * HTML에서 `<ash-button variant="primary" size="md">확인</ash-button>` 형태로 사용 가능합니다.
 */
export const AshButton = registerWebComponent(ButtonSpec);

/**
 * Button 컴포넌트: Docs의 세련된 수묵 및 담채 미학과 필압/번짐 모션을 구현한 버튼입니다.
 *
 * JSX 함수형 호출 및 <ash-button> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Button: JSX.Component<ButtonProps> = (props) => {
  return ButtonSpec.render(
    props,
    { isPressed: false },
    {
      element: null,
      props,
      state: { isPressed: false },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Button;

import { registerWebComponent } from '../../core/createWebComponent';
import { TextFieldProps, TextFieldState, TextFieldSpec } from './textfield.spec';

export type { TextFieldProps, TextFieldState };
export { TextFieldSpec };

/**
 * W3C 표준 Custom Element (<ash-textfield>) 등록
 * HTML에서 `<ash-textfield label="설명" multiline="true" rows="4"></ash-textfield>` 형태로 직접 사용 가능합니다.
 */
export const AshTextField = registerWebComponent(TextFieldSpec);

/**
 * TextField 컴포넌트: Docs의 0.5px 예리한 묵선과 bleed 번짐 포커스, 에러 상태, textarea를 지원하는 텍스트 필드입니다.
 *
 * JSX 함수형 호출 및 <ash-textfield> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const TextField: JSX.Component<TextFieldProps> = (props) => {
  return TextFieldSpec.render(
    props,
    { currentValue: props.value || '' },
    {
      element: null,
      props,
      state: { currentValue: props.value || '' },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default TextField;

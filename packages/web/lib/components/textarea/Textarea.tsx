import { registerWebComponent } from '../../core/createWebComponent';
import { TextareaProps, TextareaState, TextareaSpec } from './textarea.spec';

export type { TextareaProps, TextareaState };
export { TextareaSpec };

/**
 * W3C 표준 Custom Element (<ash-textarea>) 등록
 * HTML에서 `<ash-textarea placeholder="서술하십시오..."></ash-textarea>` 형태로 직접 사용 가능합니다.
 */
export const AshTextarea = registerWebComponent(TextareaSpec);

/**
 * Textarea 컴포넌트: 0.5px 예리한 묵선, 한지 배경 질감, 리사이즈 제어 및 번짐(Bleed) 포커스를 지원하는 다행 입력 프리미티브입니다.
 *
 * JSX 함수형 호출 및 <ash-textarea> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Textarea: JSX.Component<TextareaProps> = (props) => {
  return TextareaSpec.render(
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

export default Textarea;

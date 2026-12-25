import { registerWebComponent } from '../../core/createWebComponent';
import { CheckboxProps, CheckboxState, CheckboxSpec } from './checkbox.spec';

export type { CheckboxProps, CheckboxState };
export { CheckboxSpec };

/**
 * W3C 표준 Custom Element (<ash-checkbox>) 등록
 * HTML에서 `<ash-checkbox label="동의함"></ash-checkbox>` 형태로 직접 사용 가능합니다.
 */
export const AshCheckbox = registerWebComponent(CheckboxSpec);

/**
 * Checkbox 컴포넌트: 0.5px 예리한 묵선 프레임과 한지 질감, 목(木) 담청/심묵 인디케이터를 지원하는 체크박스입니다.
 *
 * JSX 함수형 호출 및 <ash-checkbox> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Checkbox: JSX.Component<CheckboxProps> = (props) => {
  return CheckboxSpec.render(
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

export default Checkbox;

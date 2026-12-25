import { registerWebComponent } from '../../core/createWebComponent';
import { SelectProps, SelectState, SelectOption, SelectSpec } from './select.spec';

export type { SelectProps, SelectState, SelectOption };
export { SelectSpec };

/**
 * W3C 표준 Custom Element (<ash-select>) 등록
 * HTML에서 `<ash-select placeholder="선택하십시오"></ash-select>` 형태로 직접 사용 가능합니다.
 */
export const AshSelect = registerWebComponent(SelectSpec);

/**
 * Select 컴포넌트: 0.5px 예리한 묵선, 한지 배경 질감, 절제된 먹선 드롭다운 화살표와 번짐(Bleed) 포커스를 제공하는 선택 프리미티브입니다.
 *
 * JSX 함수형 호출 및 <ash-select> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Select: JSX.Component<SelectProps> = (props) => {
  return SelectSpec.render(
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

export default Select;

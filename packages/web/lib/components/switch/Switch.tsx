import { registerWebComponent } from '../../core/createWebComponent';
import { SwitchProps, SwitchState, SwitchSpec } from './switch.spec';

export type { SwitchProps, SwitchState };
export { SwitchSpec };

/**
 * W3C 표준 Custom Element (<ash-switch>) 등록
 * HTML에서 `<ash-switch label="야간 모드"></ash-switch>` 형태로 직접 사용 가능합니다.
 */
export const AshSwitch = registerWebComponent(SwitchSpec);

/**
 * Switch 컴포넌트: 음양(陰陽) 전환의 미학을 담은 0.5px 묵선 트랙과 한지 썸 토글 스위치입니다.
 *
 * JSX 함수형 호출 및 <ash-switch> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Switch: JSX.Component<SwitchProps> = (props) => {
  return SwitchSpec.render(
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

export default Switch;

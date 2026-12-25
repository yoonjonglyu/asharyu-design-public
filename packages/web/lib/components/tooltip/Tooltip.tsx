import { registerWebComponent } from '../../core/createWebComponent';
import { TooltipProps, TooltipState, TooltipSpec } from './tooltip.spec';

export type { TooltipProps, TooltipState };
export { TooltipSpec };

/**
 * W3C 표준 Custom Element (<ash-tooltip>) 등록
 * HTML에서 `<ash-tooltip content="도움말">내용</ash-tooltip>` 형태로 직접 사용 가능합니다.
 */
export const AshTooltip = registerWebComponent(TooltipSpec);

/**
 * Tooltip 컴포넌트: 정보의 실마리를 담아내는 작은 주석입니다.
 * 상생(相生)의 흐름에 따라 부드럽게 나타나며, 예리한 묵선으로 경계를 긋습니다.
 *
 * JSX 함수형 호출 및 <ash-tooltip> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Tooltip: JSX.Component<TooltipProps> = (props) => {
  return TooltipSpec.render(
    props,
    { isVisible: false },
    {
      element: null,
      props,
      state: { isVisible: false },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Tooltip;

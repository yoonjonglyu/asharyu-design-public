import { registerWebComponent } from '../../core/createWebComponent';
import { PopoverProps, PopoverState, PopoverSpec } from './popover.spec';

export type { PopoverProps, PopoverState };
export { PopoverSpec };

/**
 * W3C 표준 Custom Element (<ash-popover>) 등록
 * HTML에서 `<ash-popover position="bottom">...</ash-popover>` 형태로 직접 사용 가능합니다.
 */
export const AshPopover = registerWebComponent(PopoverSpec);

/**
 * Popover 컴포넌트: 트리거를 통해 나타나는 정보의 확장 공간입니다.
 * 토(土)의 안정적인 배경 위에 정보가 조화롭게 배치됩니다.
 *
 * JSX 함수형 호출 및 <ash-popover> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Popover: JSX.Component<PopoverProps> = (props) => {
  return PopoverSpec.render(
    props,
    { isOpen: Boolean(props.isOpen) },
    {
      element: null,
      props,
      state: { isOpen: Boolean(props.isOpen) },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Popover;

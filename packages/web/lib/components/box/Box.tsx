import { registerWebComponent } from '../../core/createWebComponent';
import { BoxProps, BoxSpec } from './box.spec';

export type { BoxProps };
export { BoxSpec };

/**
 * W3C 표준 Custom Element (<ash-box>) 등록
 * HTML에서 `<ash-box void="large" pressure="bold">내용</ash-box>` 형태로 직접 사용 가능합니다.
 */
export const AshBox = registerWebComponent(BoxSpec);

/**
 * Box 컴포넌트: 모든 정보의 근간이 되는 '한지'와 같은 컨테이너입니다.
 * 음양의 질서 중 양(陽)의 여백을 관리하며 정보가 숨 쉴 수 있는 공간을 제공합니다.
 *
 * JSX 함수형 호출 및 <ash-box> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Box: JSX.Component<BoxProps> = (props) => {
  return BoxSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Box;

import { registerWebComponent } from '../../core/createWebComponent';
import { NavigationProps, NavigationSpec } from './navigation.spec';

export type { NavigationProps };
export { NavigationSpec };

/**
 * W3C 표준 Custom Element (<ash-navigation>) 등록
 * HTML에서 `<ash-navigation placement="top">...</ash-navigation>` 형태로 직접 사용 가능합니다.
 */
export const AshNavigation = registerWebComponent(NavigationSpec);

/**
 * Navigation 컴포넌트: 수(水)의 기운을 담아 정보의 흐름을 관리하는 통로입니다.
 * 배치 위치에 따라 수평적인 흐름이나 수직적인 계층을 형성합니다.
 *
 * JSX 함수형 호출 및 <ash-navigation> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Navigation: JSX.Component<NavigationProps> = (props) => {
  return NavigationSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Navigation;

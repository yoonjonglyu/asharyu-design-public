import { registerWebComponent } from '../../core/createWebComponent';
import { NavigationItemProps, NavigationItemSpec } from './navigation.spec';

export type { NavigationItemProps };
export { NavigationItemSpec };

/**
 * W3C 표준 Custom Element (<ash-nav-item>) 등록
 * HTML에서 `<ash-nav-item label="홈" active="true"></ash-nav-item>` 형태로 직접 사용 가능합니다.
 */
export const AshNavigationItem = registerWebComponent(NavigationItemSpec);

/**
 * NavigationItem 컴포넌트: 개별적인 정보의 지점입니다.
 * 활성화 시 자(紫)의 기운으로 심화되며 예리한 묵선이 나타납니다.
 *
 * JSX 함수형 호출 및 <ash-nav-item> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const NavigationItem: JSX.Component<NavigationItemProps> = (props) => {
  return NavigationItemSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default NavigationItem;

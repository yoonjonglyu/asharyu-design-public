import { registerWebComponent } from '../../core/createWebComponent';
import { LayoutProps, LayoutSpec } from './layout.spec';

export type { LayoutProps };
export { LayoutSpec };

/**
 * W3C 표준 Custom Element (<ash-layout>) 등록
 * HTML에서 `<ash-layout direction="column" gap="large">내용</ash-layout>` 형태로 직접 사용 가능합니다.
 */
export const AshLayout = registerWebComponent(LayoutSpec);

/**
 * Layout 컴포넌트: 요소들의 구도(Composition)를 정교하게 관리합니다.
 * 복잡한 정보를 질서 정연하게 배치하여 사용자에게 편안한 기운을 전달합니다.
 *
 * JSX 함수형 호출 및 <ash-layout> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Layout: JSX.Component<LayoutProps> = (props) => {
  return LayoutSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Layout;

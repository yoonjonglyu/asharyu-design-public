import { registerWebComponent } from '../../core/createWebComponent';
import { SurfaceProps, SurfaceSpec } from './surface.spec';

export type { SurfaceProps };
export { SurfaceSpec };

/**
 * W3C 표준 Custom Element (<ash-surface>) 등록
 * HTML에서 `<ash-surface variant="primary" void="large">내용</ash-surface>` 형태로 직접 사용 가능합니다.
 */
export const AshSurface = registerWebComponent(SurfaceSpec);

/**
 * Surface 컴포넌트: 토(土)의 기운을 담아 요소들이 조화롭게 머무를 수 있는 대지를 제공합니다.
 * 정보의 배경이 되어 안정감을 부여하고 시각적 계층을 형성합니다.
 *
 * JSX 함수형 호출 및 <ash-surface> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Surface: JSX.Component<SurfaceProps> = (props) => {
  return SurfaceSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Surface;

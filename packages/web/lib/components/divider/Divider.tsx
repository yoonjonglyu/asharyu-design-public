import { registerWebComponent } from '../../core/createWebComponent';
import { DividerProps, DividerState, DividerSpec } from './divider.spec';

export type { DividerProps, DividerState };
export { DividerSpec };

/**
 * W3C 표준 Custom Element (<ash-divider>) 등록
 * HTML에서 `<ash-divider orientation="horizontal"></ash-divider>` 형태로 직접 사용 가능합니다.
 */
export const AshDivider = registerWebComponent(DividerSpec);

/**
 * Divider 컴포넌트: 0.5px 예리한 묵선으로 한지의 여백을 분할하는 농담 구분선입니다.
 *
 * JSX 함수형 호출 및 <ash-divider> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Divider: JSX.Component<DividerProps> = (props) => {
  return DividerSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Divider;

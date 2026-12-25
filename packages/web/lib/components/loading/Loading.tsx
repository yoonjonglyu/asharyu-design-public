import { registerWebComponent } from '../../core/createWebComponent';
import { LoadingProps, LoadingSpec, LoadingType, LoadingSpeed } from './loading.spec';

export type { LoadingProps, LoadingType, LoadingSpeed };
export { LoadingSpec };

/**
 * W3C 표준 Custom Element (<ash-loading>) 등록
 * HTML에서 `<ash-loading variant="water" size="medium" label="불러오는 중..."></ash-loading>` 형태로 직접 사용 가능합니다.
 */
export const AshLoading = registerWebComponent(LoadingSpec);

/**
 * Loading 컴포넌트: 시스템이 기운을 가다듬는 상태를 표현합니다.
 * 원형의 묵선이 회전하며 수묵의 번짐 효과를 통해 살아있는 호흡을 시각화합니다.
 *
 * JSX 함수형 호출 및 <ash-loading> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Loading: JSX.Component<LoadingProps> = (props) => {
  return LoadingSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Loading;

import { registerWebComponent } from '../../core/createWebComponent';
import { ProgressProps, ProgressSpec } from './progress.spec';

export type { ProgressProps };
export { ProgressSpec };

/**
 * W3C 표준 Custom Element (<ash-progress>) 등록
 * HTML에서 `<ash-progress value="60" max="100" variant="wood"></ash-progress>` 형태로 직접 사용 가능합니다.
 */
export const AshProgress = registerWebComponent(ProgressSpec);

/**
 * Progress 컴포넌트: 기운이 차오르는 과정을 시각화합니다.
 * 예리한 묵선 궤적과 필압이 담긴 채움, 그리고 끝단의 번짐 효과가 특징입니다.
 *
 * JSX 함수형 호출 및 <ash-progress> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Progress: JSX.Component<ProgressProps> = (props) => {
  return ProgressSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Progress;

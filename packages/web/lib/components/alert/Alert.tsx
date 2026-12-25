import { registerWebComponent } from '../../core/createWebComponent';
import { AlertProps, AlertState, AlertSpec } from './alert.spec';

export type { AlertProps, AlertState };
export { AlertSpec };

/**
 * W3C 표준 Custom Element (<ash-alert>) 등록
 * HTML에서 `<ash-alert variant="fire" title="주의">내용</ash-alert>` 형태로 직접 사용 가능합니다.
 */
export const AshAlert = registerWebComponent(AlertSpec);

/**
 * Alert 컴포넌트: 사용자에게 중요한 정보를 전달하는 알림창입니다.
 * 0.5px 예리한 묵선과 오행(五行)의 기운을 담아 상태를 표현합니다.
 *
 * JSX 함수형 호출 및 <ash-alert> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Alert: JSX.Component<AlertProps> = (props) => {
  return AlertSpec.render(
    props,
    { isVisible: true },
    {
      element: null,
      props,
      state: { isVisible: true },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Alert;

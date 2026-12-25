import { registerWebComponent } from '../../core/createWebComponent';
import { BadgeProps, BadgeSpec } from './badge.spec';

export type { BadgeProps };
export { BadgeSpec };

/**
 * W3C 표준 Custom Element (<ash-badge>) 등록
 * HTML에서 직접 `<ash-badge variant="wood">대나무</ash-badge>` 형태로 사용할 수 있습니다.
 */
export const AshBadge = registerWebComponent(BadgeSpec);

/**
 * Badge 컴포넌트: 정보의 조각에 오행의 성질을 부여하여 시각적 위계와 상태를 표현합니다.
 * 예리한 묵선과 은은한 담채의 조화가 특징입니다.
 *
 * JSX 함수형 호출 및 <ash-badge> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Badge: JSX.Component<BadgeProps> = (props) => {
  return BadgeSpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Badge;

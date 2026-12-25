import { registerWebComponent } from '../../core/createWebComponent';
import {
  TypographyProps,
  TypographyVariant,
  TypographyAs,
  TypographySpec,
} from './typography.spec';

export type { TypographyProps, TypographyVariant, TypographyAs };
export { TypographySpec };

/**
 * W3C 표준 Custom Element (<ash-typography>) 등록
 * HTML에서 `<ash-typography variant="h2">제목</ash-typography>` 형태로 직접 사용 가능합니다.
 */
export const AshTypography = registerWebComponent(TypographySpec);

/**
 * Typography 컴포넌트: 시스템의 '목소리'를 담아 정보의 계층과 예리한 획의 미학을 전달합니다.
 * 심연의 묵빛(陰)을 기본으로 하여 콘텐츠에 명확한 존재감을 부여합니다.
 *
 * JSX 함수형 호출 및 <ash-typography> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Typography: JSX.Component<TypographyProps> = (props) => {
  return TypographySpec.render(props, {}, {
    element: null,
    props,
    state: {},
    setState: () => {},
    emit: () => {},
  });
};

export default Typography;

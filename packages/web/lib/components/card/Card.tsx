import { registerWebComponent } from '../../core/createWebComponent';
import { CardProps, CardState, CardSpec } from './card.spec';

export type { CardProps, CardState };
export { CardSpec };

/**
 * W3C 표준 Custom Element (<ash-card>) 등록
 * HTML에서 `<ash-card elevation="jung-muk" title="서화" subtitle="화폭">내용</ash-card>` 형태로 직접 사용 가능합니다.
 */
export const AshCard = registerWebComponent(CardSpec);

/**
 * Card 컴포넌트: Docs의 세련된 농담(濃淡) 엘리베이션과 한지 화폭 구조를 구현한 카드입니다.
 *
 * JSX 함수형 호출 및 <ash-card> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Card: JSX.Component<CardProps> = (props) => {
  return CardSpec.render(
    props,
    { isHovered: false },
    {
      element: null,
      props,
      state: { isHovered: false },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Card;

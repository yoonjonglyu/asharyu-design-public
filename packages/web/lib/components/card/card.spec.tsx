import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './card.css';

export interface CardProps {
  children?: JSX.Children;
  /** 카드 제목 */
  title?: string;
  /** 상단 태그 형태의 서브타이틀 */
  subtitle?: string;
  /** 상단 미디어(이미지, 일러스트 등) */
  media?: JSX.Children;
  /** 하단 액션 및 메타 정보 영역 */
  footer?: JSX.Children;
  /** 농담(濃淡)의 깊이에 따른 그림자 단계 (Docs 정규 규격) */
  elevation?: 'dam-muk' | 'jung-muk' | 'nong-muk';
  /** 클릭 핸들러 */
  onClick?: () => void;
  /** 추가 클래스명 */
  className?: string;
  /** 추가 인라인 스타일 */
  style?: any;
}

export interface CardState {
  isHovered: boolean;
}

/**
 * Asharyu Card - Universal Component Spec
 * Docs의 화폭 미학(농담의 그림자 3단계, 0.5px 예리한 묵선, Mono 태그 서브타이틀, Serif 제목)을 구현한 카드 스펙
 */
export const CardSpec: ComponentSpec<CardProps, CardState> = {
  name: 'ash-card',
  defaultProps: {
    elevation: 'dam-muk',
    className: '',
  },
  initialState: () => ({
    isHovered: false,
  }),
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('card-mounted', { elevation: ctx.props.elevation });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.elevation !== next.elevation) {
        ctx.emit('elevation-change', { from: prev.elevation, to: next.elevation });
      }
    },
  },
  render: (props, _state, ctx) => {
    const isClickable = Boolean(props.onClick);
    const elevation = props.elevation || 'dam-muk';

    const classNames = cx([
      'ash-card',
      `ash-elevation-${elevation}`,
      isClickable ? 'ash-clickable' : '',
      props.className || '',
    ]);

    const handleClick = (e: any) => {
      if (isClickable) {
        ctx.emit('click', e);
        props.onClick?.();
      }
    };

    return (
      <div className={classNames} onClick={handleClick}>
        {props.media && <div className="ash-card-media">{props.media}</div>}
        {props.subtitle && <span className="ash-card-subtitle">{props.subtitle}</span>}
        {props.title && <h3 className="ash-card-title">{props.title}</h3>}
        {props.children && <div className="ash-card-body">{props.children}</div>}
        {props.footer && <div className="ash-card-footer">{props.footer}</div>}
      </div>
    );
  },
};

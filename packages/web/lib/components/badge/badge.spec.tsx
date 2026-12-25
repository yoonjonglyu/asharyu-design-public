import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './badge.css';

export interface BadgeProps {
  children?: JSX.Children;
  /** 오행(五行) 및 시맨틱 상태 색상 */
  variant?:
    | 'wood'
    | 'fire'
    | 'earth'
    | 'metal'
    | 'water'
    | 'nok'
    | 'primary'
    | 'secondary'
    | 'danger'
    | 'info'
    | 'success';
  /** 배지 크기 */
  size?: 'sm' | 'md' | 'small' | 'medium';
  /** 추가 클래스명 */
  className?: string;
  /** 둥근 모서리 옵션 */
  rounded?: boolean;
}

/**
 * Asharyu Badge - Universal Component Spec
 * Docs의 모노스페이스 서체(Mono)와 0.5px 예리한 묵선, 한지 카드 배경을 구현한 배지 스펙
 */
export const BadgeSpec: ComponentSpec<BadgeProps> = {
  name: 'ash-badge',
  defaultProps: {
    variant: 'wood',
    size: 'md',
    className: '',
    rounded: false,
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('badge-mounted', { variant: ctx.props.variant || 'wood' });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const classNames = cx([
      'ash-badge',
      `ash-variant-${props.variant || 'wood'}`,
      `ash-size-${props.size || 'md'}`,
      props.className || '',
      props.rounded ? 'ash-rounded' : '',
    ]);

    return <span className={classNames}>{props.children}</span>;
  },
};

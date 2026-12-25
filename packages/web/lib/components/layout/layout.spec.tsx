import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './layout.css';

export interface LayoutProps {
  children?: JSX.Children;
  /** 흐름의 방향을 결정합니다 (목(木)의 수직 성장 또는 수(水)의 수평 흐름). */
  direction?: 'row' | 'column';
  /** 요소들을 정렬하는 방식입니다. */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
  /** 교차 축 정렬 방식입니다. */
  align?: 'start' | 'center' | 'end' | 'stretch';
  /** 요소 사이의 기운(간격)의 크기입니다. */
  gap?: 'none' | 'small' | 'medium' | 'large' | 'huge';
  /** 줄 바꿈 여부를 결정합니다. */
  wrap?: boolean;
  /** 추가적인 클래스명입니다. */
  className?: string;
}

/**
 * Asharyu Layout - Universal Component Spec
 * 요소들의 구도(Composition)를 정교하게 관리합니다.
 * 복잡한 정보를 질서 정연하게 배치하여 사용자에게 편안한 기운을 전달합니다.
 */
export const LayoutSpec: ComponentSpec<LayoutProps> = {
  name: 'ash-layout',
  defaultProps: {
    direction: 'row',
    justify: 'start',
    align: 'stretch',
    gap: 'medium',
    wrap: false,
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('layout-mounted', { direction: ctx.props.direction, gap: ctx.props.gap });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.direction !== next.direction || prev.gap !== next.gap) {
        ctx.emit('layout-change', { direction: next.direction, gap: next.gap });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const classNames = cx([
      'ash-layout',
      `ash-direction-${props.direction || 'row'}`,
      `ash-justify-${props.justify || 'start'}`,
      `ash-align-${props.align || 'stretch'}`,
      `ash-gap-${props.gap || 'medium'}`,
      props.wrap ? 'ash-wrap' : '',
      props.className || '',
    ]);

    return <div className={classNames}>{props.children}</div>;
  },
};

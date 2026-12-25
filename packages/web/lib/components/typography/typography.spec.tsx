import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './typography.css';

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'subtitle1'
  | 'subtitle2'
  | 'subtitle3'
  | 'body1'
  | 'body2'
  | 'body3'
  | 'button'
  | 'caption'
  | 'overline';

export type TypographyAs =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'p'
  | 'span'
  | 'div'
  | 'label';

export interface TypographyProps {
  children?: JSX.Children;
  /** 텍스트의 정보 계층(Hierarchy)을 정의합니다. */
  variant?: TypographyVariant;
  /** 텍스트를 렌더링할 HTML 요소를 지정합니다. */
  as?: TypographyAs;
  /** 추가적인 클래스명을 부여합니다. */
  className?: string;
}

/**
 * Asharyu Typography - Universal Component Spec
 * 시스템의 '목소리'를 담아 정보의 계층과 예리한 획의 미학을 전달합니다.
 * 심연의 묵빛(陰)을 기본으로 하여 콘텐츠에 명확한 존재감을 부여합니다.
 */
export const TypographySpec: ComponentSpec<TypographyProps> = {
  name: 'ash-typography',
  defaultProps: {
    variant: 'body1',
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('typography-mounted', { variant: ctx.props.variant });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const variant = props.variant || 'body1';
    const isHeading = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(variant);
    const Component = (props.as || (isHeading ? variant : 'p')) as any;

    const classNames = cx([
      'ash-typography',
      `ash-typography-variant-${variant}`,
      props.className || '',
    ]);

    return <Component className={classNames}>{props.children}</Component>;
  },
};

import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './surface.css';

export interface SurfaceProps {
  children?: JSX.Children;
  /** 토(土)의 기운 강도를 결정합니다. */
  variant?: 'subtle' | 'soft' | 'primary' | 'deep' | 'sharp';
  /** 정보가 숨 쉴 수 있는 여백(Void)의 크기입니다. */
  void?: 'none' | 'small' | 'medium' | 'large';
  /** 묵선의 예리함을 결정합니다. */
  pressure?: 'none' | 'fine' | 'medium';
  /** 담채의 번짐(Bleed) 효과 여부입니다. */
  bleed?: boolean;
  /** 추가적인 클래스명입니다. */
  className?: string;
}

/**
 * Asharyu Surface - Universal Component Spec
 * 토(土)의 기운을 담아 요소들이 조화롭게 머무를 수 있는 대지를 제공합니다.
 * 정보의 배경이 되어 안정감을 부여하고 시각적 계층을 형성합니다.
 */
export const SurfaceSpec: ComponentSpec<SurfaceProps> = {
  name: 'ash-surface',
  defaultProps: {
    variant: 'subtle',
    void: 'medium',
    pressure: 'fine',
    bleed: false,
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('surface-mounted', { variant: ctx.props.variant });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const classNames = cx([
      'ash-surface',
      `ash-variant-${props.variant || 'subtle'}`,
      `ash-void-${props.void || 'medium'}`,
      `ash-pressure-${props.pressure || 'fine'}`,
      props.bleed ? 'ash-bleed' : '',
      props.className || '',
    ]);

    return <div className={classNames}>{props.children}</div>;
  },
};

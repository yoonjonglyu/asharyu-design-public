import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './loading.css';
import {
  renderEnsoIndicator,
  renderCycleIndicator,
  renderRippleIndicator,
  renderYinYangIndicator,
  renderPulseIndicator,
} from './indicators';

export type LoadingType = 'enso' | 'cycle' | 'ripple' | 'yinyang' | 'pulse';
export type LoadingSpeed = 'gentle' | 'normal' | 'fast';

export interface LoadingProps {
  children?: JSX.Children;
  /**
   * 로딩 인디케이터 종류
   * - 'enso': 수묵 원환 (圓環) 단일 호 스피너 (기본)
   * - 'cycle': 오행 상생 5구 순환 (五行 相生 循環)
   * - 'ripple': 수묵 동심원 파장 (墨波)
   * - 'yinyang': 음양 태극 유영 (陰陽 太極 氣運)
   * - 'pulse': 수평 묵점 호흡 (墨息)
   */
  type?: LoadingType;
  /** 크기를 결정합니다. (sm/md/lg 및 small/medium/large 모두 지원) */
  size?: 'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large';
  /** 오행(五行)의 기운을 담은 색상을 선택합니다. (기본: 수(水) - 정보의 흐름) */
  variant?: 'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'nok';
  /** 회전/동작 속도 (기본: 'normal') */
  speed?: LoadingSpeed;
  /** 오행 순환(cycle) 시 5가지 전통 오행색(목·화·토·금·수) 적용 여부 */
  multiColor?: boolean;
  /** 기다림의 의미를 전달할 텍스트입니다. children으로도 지정 가능합니다. */
  label?: string;
  /** 추가적인 클래스명입니다. */
  className?: string;
}

/**
 * Asharyu Loading - Universal Component Spec
 * 음양오행과 수묵화의 미학을 담은 다형성(Polymorphic) 로딩 컴포넌트
 */
export const LoadingSpec: ComponentSpec<LoadingProps> = {
  name: 'ash-loading',
  defaultProps: {
    type: 'enso',
    size: 'md',
    variant: 'water',
    speed: 'normal',
    multiColor: false,
    label: '',
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('loading-start', {
        type: ctx.props.type || 'enso',
        variant: ctx.props.variant || 'water',
      });
      return () => {
        ctx.emit('loading-end');
      };
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.type !== next.type) {
        ctx.emit('type-change', { from: prev.type, to: next.type });
      }
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
      if (prev.size !== next.size) {
        ctx.emit('size-change', { from: prev.size, to: next.size });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const type = props.type || 'enso';
    const size = props.size || 'md';
    const variant = props.variant || 'water';
    const speed = props.speed || 'normal';
    const labelContent = props.label || props.children;

    const classNames = cx([
      'ash-loading',
      `ash-type-${type}`,
      `ash-size-${size}`,
      `ash-variant-${variant}`,
      `ash-speed-${speed}`,
      props.className || '',
    ]);

    let indicatorElement: any;
    switch (type) {
      case 'cycle':
        indicatorElement = renderCycleIndicator({ multiColor: props.multiColor || false });
        break;
      case 'ripple':
        indicatorElement = renderRippleIndicator();
        break;
      case 'yinyang':
        indicatorElement = renderYinYangIndicator();
        break;
      case 'pulse':
        indicatorElement = renderPulseIndicator();
        break;
      case 'enso':
      default:
        indicatorElement = renderEnsoIndicator();
        break;
    }

    return (
      <div className={classNames} role="status" aria-live="polite">
        {indicatorElement}
        {labelContent && (
          <span className="ash-loading-label">
            {labelContent}
          </span>
        )}
      </div>
    );
  },
};

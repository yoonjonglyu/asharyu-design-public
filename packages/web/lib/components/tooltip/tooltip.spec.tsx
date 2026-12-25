import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './tooltip.css';

export interface TooltipProps {
  children?: JSX.Children;
  /** 툴팁 내부에 표시될 내용입니다. */
  content: string | JSX.Children;
  /** 툴팁이 나타날 위치를 결정합니다. */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** 기운의 성격을 결정합니다. (water: 수(水), wood: 목(木), fire: 화(火), ja: 자(紫), dark: 흑묵) */
  variant?: 'water' | 'wood' | 'fire' | 'ja' | 'dark';
  /** 추가적인 클래스명입니다. */
  className?: string;
}

export interface TooltipState {
  isVisible: boolean;
}

/**
 * Asharyu Tooltip - Universal Component Spec
 * 정보의 실마리를 담아내는 작은 주석입니다.
 * 상생(相生)의 흐름에 따라 부드럽게 나타나며, 0.5px 예리한 묵선으로 경계를 긋습니다.
 */
export const TooltipSpec: ComponentSpec<TooltipProps, TooltipState> = {
  name: 'ash-tooltip',
  defaultProps: {
    position: 'top',
    variant: 'water',
    className: '',
  },
  initialState: () => ({
    isVisible: false,
  }),
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('tooltip-ready');
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.position !== next.position) {
        ctx.emit('position-change', { position: next.position });
      }
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { variant: next.variant });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const position = props.position || 'top';
    const variant = props.variant || 'water';

    const classNames = cx([
      'ash-tooltip-container',
      `ash-position-${position}`,
      `ash-variant-${variant}`,
      props.className || '',
    ]);

    return (
      <div className={classNames} tabIndex={0}>
        {props.children as any}
        <div className="ash-tooltip-content" role="tooltip">
          <span className="ash-tooltip-text">{props.content}</span>
          <div className="ash-tooltip-arrow" aria-hidden="true" />
        </div>
      </div>
    );
  },
};

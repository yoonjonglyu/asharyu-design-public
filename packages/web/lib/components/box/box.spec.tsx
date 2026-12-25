import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './box.css';

export interface BoxProps {
  children?: JSX.Children;
  /** 여백(Void)의 정도를 결정합니다. */
  void?: 'none' | 'small' | 'medium' | 'large' | 'huge';
  /** 묵선(Stroke)의 강도를 결정합니다. */
  pressure?: 'none' | 'fine' | 'bold';
  /** 담채의 번짐(Bleed) 효과를 적용합니다. */
  bleed?: boolean;
  /** 추가적인 클래스명을 부여합니다. */
  className?: string;
  onClick?: () => void;
}

/**
 * Asharyu Box - Universal Component Spec
 * 모든 정보의 근간이 되는 '한지'와 같은 컨테이너입니다.
 * 양(陽)의 여백을 관리하며 정보가 숨 쉴 수 있는 공간을 제공합니다.
 */
export const BoxSpec: ComponentSpec<BoxProps> = {
  name: 'ash-box',
  defaultProps: {
    void: 'medium',
    pressure: 'fine',
    bleed: false,
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('box-mounted', { void: ctx.props.void, pressure: ctx.props.pressure });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.void !== next.void || prev.pressure !== next.pressure) {
        ctx.emit('box-change', { void: next.void, pressure: next.pressure });
      }
    },
  },
  render: (props, _state, ctx) => {
    const classNames = cx([
      'ash-box',
      `ash-void-${props.void || 'medium'}`,
      `ash-pressure-${props.pressure || 'fine'}`,
      props.bleed ? 'ash-bleed' : '',
      props.className || '',
    ]);

    const handleClick = () => {
      ctx.emit('click');
      props.onClick?.();
    };

    return (
      <div className={classNames} onClick={handleClick}>
        {props.children}
      </div>
    );
  },
};

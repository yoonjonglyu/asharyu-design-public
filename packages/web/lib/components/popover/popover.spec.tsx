import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './popover.css';
import Box from '../box/Box';

export interface PopoverProps {
  /** 팝오버를 트리거할 요소입니다. */
  trigger: JSX.Children;
  /** 팝오버 내부에 표시될 콘텐츠입니다. */
  children?: JSX.Children;
  /** 팝오버가 나타날 위치를 결정합니다. */
  position?: 'top' | 'bottom' | 'left' | 'right';
  /** 기운의 성격을 결정합니다. (토: 머무름, 수: 정보의 흐름) */
  variant?: 'earth' | 'water';
  /** 추가적인 클래스명입니다. */
  className?: string;
  /** 현재 열림 상태 (제어용) */
  isOpen?: boolean;
}

export interface PopoverState {
  isOpen: boolean;
}

/**
 * Asharyu Popover - Universal Component Spec
 * 트리거를 통해 나타나는 정보의 확장 공간입니다.
 * 토(土)의 안정적인 배경 위에 정보가 조화롭게 배치됩니다.
 */
export const PopoverSpec: ComponentSpec<PopoverProps, PopoverState> = {
  name: 'ash-popover',
  defaultProps: {
    position: 'bottom',
    variant: 'earth',
    isOpen: false,
    className: '',
  },
  initialState: (props) => ({
    isOpen: Boolean(props.isOpen),
  }),
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('popover-mounted');
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.isOpen !== next.isOpen) {
        ctx.setState({ isOpen: Boolean(next.isOpen) });
        ctx.emit(next.isOpen ? 'open' : 'close');
      }
    },
  },
  render: (props, state, _ctx) => {
    const isOpen = state?.isOpen ?? props.isOpen ?? false;

    const classNames = cx([
      'ash-popover-wrapper',
      `ash-position-${props.position || 'bottom'}`,
      `ash-variant-${props.variant || 'earth'}`,
      isOpen ? 'ash-open' : '',
      props.className || '',
    ]);

    return (
      <div className={classNames}>
        <div className="ash-popover-trigger">{props.trigger}</div>
        <div className="ash-popover-content" role="dialog">
          <Box void="medium" pressure="fine" bleed className="ash-popover-inner">
            {props.children}
          </Box>
        </div>
      </div>
    );
  },
};

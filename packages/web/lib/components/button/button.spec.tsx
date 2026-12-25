import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './button.css';

export interface ButtonProps {
  children?: JSX.Children;
  /** 버튼 변형 (Docs 시맨틱 및 오행 테마) */
  variant?:
    | 'primary'
    | 'secondary'
    | 'danger'
    | 'ghost'
    | 'wood'
    | 'fire'
    | 'earth'
    | 'metal'
    | 'water';
  /** 버튼 크기 */
  size?: 'sm' | 'md' | 'lg' | 'small' | 'medium' | 'large';
  /** 필압(Pressure): 버튼의 굵기와 무게감 */
  pressure?: 'light' | 'heavy' | 'dynamic';
  /** 기운생동(Kiun): 버튼의 모션과 전이 감각 */
  kiun?: 'gentle' | 'sharp' | 'spread';
  /** 번짐(Bleed) 효과 강제 활성화 여부 */
  bleed?: boolean;
  /** 둥근 알약형 모서리 옵션 */
  rounded?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 클릭 핸들러 */
  onClick?: (event: any) => void;
}

export interface ButtonState {
  isPressed: boolean;
}

/**
 * Asharyu Button - Universal Component Spec
 * Docs의 버튼 미학(담청색 Action, 한지 묵선 Secondary, 연적색 Danger, 투명 Ghost)과
 * 수묵화의 필압(Pressure) 및 번짐(Bleed)을 구현한 버튼 스펙
 */
export const ButtonSpec: ComponentSpec<ButtonProps, ButtonState> = {
  name: 'ash-button',
  defaultProps: {
    variant: 'primary',
    size: 'md',
    pressure: 'light',
    kiun: 'gentle',
    bleed: false,
    rounded: false,
    disabled: false,
  },
  initialState: () => ({
    isPressed: false,
  }),
  lifecycle: {
    onMount: (ctx) => {
      // 컴포넌트 마운트 시 필요에 따라 초기화 처리
      // 주의: mousedown/mouseup 시 setState를 호출하면 replaceChildren으로 인해
      // 클릭 도중 DOM이 파괴/재생성되어 포커스 손실 및 레이아웃 조정(Layout Shift)이 발생하므로
      // 눌림 상태는 CSS의 :active 의사 클래스로 100% 네이티브 하드웨어 가속 처리합니다.
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
      if (prev.size !== next.size) {
        ctx.emit('size-change', { from: prev.size, to: next.size });
      }
    },
  },
  render: (props, state, ctx) => {
    const variant = props.variant || 'primary';
    const size = props.size || 'md';
    const pressure = props.pressure || 'light';
    const kiun = props.kiun || 'gentle';
    const bleed = props.bleed;
    const rounded = props.rounded;
    const disabled = props.disabled;

    const classNames = cx([
      'ash-btn',
      `ash-variant-${variant}`,
      `ash-size-${size}`,
      `ash-pressure-${pressure}`,
      `ash-kiun-${kiun}`,
      bleed ? 'ash-bleed' : '',
      rounded ? 'ash-rounded' : '',
      state?.isPressed ? 'ash-pressed' : '',
    ]);

    const handleClick = (e: any) => {
      if (disabled) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      ctx.emit('click', e);
      props.onClick?.(e);
    };

    return (
      <button
        type="button"
        className={classNames}
        disabled={disabled}
        onClick={handleClick}>
        {props.children}
      </button>
    );
  },
};

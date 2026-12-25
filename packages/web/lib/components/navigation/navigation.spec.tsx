import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './navigation.css';

export interface NavigationProps {
  children?: JSX.Children;
  /** 추가 클래스명 */
  className?: string;
}

export interface NavigationItemProps {
  label: string;
  /** 현재 활성화 여부 */
  active?: boolean;
  /** 클릭 핸들러 */
  onClick?: () => void;
  icon?: JSX.Children;
}

/**
 * Asharyu Navigation - Universal Component Spec
 * Docs의 네비게이션 컨테이너 규격(한지 배경, 0.5px 예리한 묵선, dam-muk 그림자, gentle 라운디드)을 구현한 스펙
 */
export const NavigationSpec: ComponentSpec<NavigationProps> = {
  name: 'ash-navigation',
  defaultProps: {
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('navigation-mounted');
    },
  },
  render: (props, _state, _ctx) => {
    const classNames = cx(['ash-navigation', props.className || '']);

    return (
      <nav className={classNames}>
        <div className="ash-nav-inner">{props.children}</div>
      </nav>
    );
  },
};

/**
 * Asharyu NavigationItem - Universal Component Spec
 * Docs의 네비게이션 아이템 규격(아이콘, 캡션 라벨, 활성 시 action-primary 강조 및 하단 묵선)을 구현한 스펙
 */
export const NavigationItemSpec: ComponentSpec<NavigationItemProps> = {
  name: 'ash-nav-item',
  defaultProps: {
    active: false,
  },
  lifecycle: {
    onMount: (ctx) => {
      if (ctx.props.active) {
        ctx.emit('active-change', { active: true });
      }
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.active !== next.active) {
        ctx.emit('active-change', { active: next.active });
      }
    },
  },
  render: (props, _state, ctx) => {
    const classNames = cx(['ash-nav-item', props.active ? 'ash-active' : '']);

    const handleClick = () => {
      ctx.emit('select', { label: props.label });
      props.onClick?.();
    };

    return (
      <button type="button" className={classNames} onClick={handleClick}>
        {props.icon && <span className="ash-nav-icon">{props.icon}</span>}
        <span className="ash-nav-label">{props.label}</span>
        <div className="ash-nav-ink-line" />
      </button>
    );
  },
};

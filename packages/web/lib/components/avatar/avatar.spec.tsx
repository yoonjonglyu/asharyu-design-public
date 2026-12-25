import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './avatar.css';

export interface AvatarProps {
  /** 이미지 URL */
  src?: string;
  /** 이미지 대체 텍스트 */
  alt?: string;
  /** 이니셜 또는 낙관 명칭 (예: "秋史", "김") */
  name?: string;
  /** 크기 규격 ('sm' | 'md' | 'lg' | 'xl') */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** 스타일 형태 ('circle' 원형, 'square' 사각, 'seal' 낙관 인장) */
  variant?: 'circle' | 'square' | 'seal';
  /** 자식 요소 (커스텀 아이콘 등) */
  children?: JSX.Children;
  /** 추가 클래스명 */
  className?: string;
}

export interface AvatarState {
  hasError: boolean;
}

/**
 * Asharyu Avatar - Universal Component Spec
 * 0.5px 예리한 묵선 테두리와 붉은 인주 낙관(落款) 인장 미학을 담은 아바타
 */
export const AvatarSpec: ComponentSpec<AvatarProps, AvatarState> = {
  name: 'ash-avatar',
  defaultProps: {
    size: 'md',
    variant: 'circle',
    alt: '',
    className: '',
  },

  observedAttributes: ['src', 'alt', 'name', 'size', 'variant'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    return value;
  },

  getInitialState(): AvatarState {
    return { hasError: false };
  },

  render(props, state, context) {
    const size = props.size || 'md';
    const variant = props.variant || 'circle';
    const showImage = Boolean(props.src) && !state?.hasError;

    const handleError = () => {
      if (context?.setState) {
        context.setState({ hasError: true });
      }
    };

    const getInitials = (text?: string) => {
      if (!text) return '';
      const trimmed = text.trim();
      if (trimmed.length <= 2) return trimmed;
      return trimmed.slice(0, 2);
    };

    return (
      <div
        className={cx(
          'ash-avatar-root',
          `ash-avatar-size-${size}`,
          `ash-avatar-${variant}`,
          props.className
        )}
        role="img"
        aria-label={props.alt || props.name || 'avatar'}
      >
        {showImage ? (
          <img
            src={props.src}
            alt={props.alt || props.name || ''}
            className="ash-avatar-img"
            onError={handleError}
          />
        ) : (
          <span className="ash-avatar-fallback">
            {props.children || getInitials(props.name)}
          </span>
        )}
      </div>
    );
  },
};

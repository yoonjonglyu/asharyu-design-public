import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './tag.css';

export interface TagProps {
  children?: JSX.Children;
  /** 오행(五行)의 기운을 선택하여 태그의 성격을 정의합니다. */
  variant?: 'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'nok';
  /** 태그의 크기를 조절합니다. */
  size?: 'small' | 'medium';
  /** 삭제 기능이 있을 경우 호출되는 콜백입니다. */
  onRemove?: () => void;
  /** 추가적인 클래스명입니다. */
  className?: string;
}

/**
 * Asharyu Tag - Universal Component Spec
 * 정보의 분류와 흐름을 나타내는 '기운의 흔적'입니다.
 * 예리한 묵선 경계와 삭제 시의 동적 필압 변화가 특징입니다.
 */
export const TagSpec: ComponentSpec<TagProps> = {
  name: 'ash-tag',
  defaultProps: {
    variant: 'metal',
    size: 'medium',
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('tag-mounted', { variant: ctx.props.variant });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
    },
  },
  render: (props, _state, ctx) => {
    const classNames = cx([
      'ash-tag',
      `ash-variant-${props.variant || 'metal'}`,
      `ash-size-${props.size || 'medium'}`,
      props.onRemove ? 'ash-removable' : '',
      props.className || '',
    ]);

    const handleRemove = (e: any) => {
      e.stopPropagation();
      ctx.emit('remove');
      props.onRemove?.();
    };

    return (
      <span className={classNames}>
        <span className="ash-tag-text">{props.children}</span>
        {props.onRemove && (
          <button
            type="button"
            className="ash-tag-remove"
            onClick={handleRemove}
            aria-label="Remove tag">
            <span className="ash-tag-remove-icon" />
          </button>
        )}
      </span>
    );
  },
};

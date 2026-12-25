import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './divider.css';

export interface DividerProps {
  /** 방향 ('horizontal' | 'vertical') */
  orientation?: 'horizontal' | 'vertical';
  /** 묵선의 농담 ('dam': 담묵 연한선, 'jung': 중묵 보통선, 'nong': 농묵 깊은선) */
  nongdam?: 'dam' | 'jung' | 'nong';
  /** 가운데 삽입할 라벨 텍스트/요소 */
  children?: JSX.Children;
  /** 추가 클래스명 */
  className?: string;
}

export interface DividerState {}

/**
 * Asharyu Divider - Universal Component Spec
 * 한지의 여백을 분할하는 0.5px 예리한 묵선 구분선
 */
export const DividerSpec: ComponentSpec<DividerProps, DividerState> = {
  name: 'ash-divider',
  defaultProps: {
    orientation: 'horizontal',
    nongdam: 'dam',
    className: '',
  },

  observedAttributes: ['orientation', 'nongdam'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    return value;
  },

  getInitialState(): DividerState {
    return {};
  },

  render(props) {
    const orientation = props.orientation || 'horizontal';
    const nongdam = props.nongdam || 'dam';
    const hasLabel = orientation === 'horizontal' && Boolean(props.children);

    return (
      <div
        role="separator"
        aria-orientation={orientation}
        className={cx(
          'ash-divider-root',
          `ash-divider-${orientation}`,
          `ash-divider-nongdam-${nongdam}`,
          hasLabel && 'ash-divider-with-label',
          props.className
        )}
      >
        {hasLabel && <span className="ash-divider-label">{props.children}</span>}
      </div>
    );
  },
};

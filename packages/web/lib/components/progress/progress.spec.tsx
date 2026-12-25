import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './progress.css';
import Typography from '../typography/Typography';

export interface ProgressProps {
  /** 현재 진행 값입니다. */
  value?: number;
  /** 최대 값입니다. (기본값: 100) */
  max?: number;
  /** 오행(五行)의 기운을 선택하여 진행의 성격을 정의합니다. (기본: 목(木) - 성장) */
  variant?: 'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'nok';
  /** 진행 바의 두께를 결정합니다. */
  size?: 'small' | 'medium' | 'large';
  /** 상단에 표시될 진행 정보 라벨입니다. */
  label?: string;
  /** 백분율 수치를 표시할지 여부입니다. */
  showValue?: boolean;
  /** 추가적인 클래스명입니다. */
  className?: string;
}

/**
 * Asharyu Progress - Universal Component Spec
 * 기운이 차오르는 과정을 시각화합니다.
 * 예리한 묵선 궤적과 필압이 담긴 채움, 그리고 끝단의 번짐 효과가 특징입니다.
 */
export const ProgressSpec: ComponentSpec<ProgressProps> = {
  name: 'ash-progress',
  defaultProps: {
    value: 0,
    max: 100,
    variant: 'wood',
    size: 'medium',
    showValue: false,
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('progress-mounted', { value: ctx.props.value, max: ctx.props.max });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.value !== next.value) {
        ctx.emit('value-change', { from: prev.value, to: next.value });
      }
    },
  },
  render: (props, _state, _ctx) => {
    const value = props.value ?? 0;
    const max = props.max || 100;
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    const classNames = cx([
      'ash-progress',
      `ash-size-${props.size || 'medium'}`,
      `ash-variant-${props.variant || 'wood'}`,
      props.className || '',
    ]);

    return (
      <div className={classNames} role="progressbar" aria-valuenow={value} aria-valuemax={max}>
        {(props.label || props.showValue) && (
          <div className="ash-progress-info">
            {props.label && <Typography variant="caption">{props.label}</Typography>}
            {props.showValue && (
              <Typography variant="overline">{Math.round(percentage)}%</Typography>
            )}
          </div>
        )}
        <div className="ash-progress-track">
          <div className="ash-progress-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    );
  },
};

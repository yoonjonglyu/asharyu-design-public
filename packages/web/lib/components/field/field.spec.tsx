import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './field.css';

export interface FieldProps {
  children?: JSX.Children;
  /** 필드 상단 라벨 문구 */
  label?: string;
  /** 필수 입력 여부 (화(火)의 붉은 묵점 인디케이터 표시) */
  required?: boolean;
  /** 라벨과 폼 컨트롤을 연결하기 위한 ID (htmlFor) */
  id?: string;
  /** 보조 안내 문구 (Helper Text) */
  helperText?: string;
  /** 에러 안내 문구 (에러 발생 시 표시) */
  errorMessage?: string;
  /** 성공 안내 문구 */
  successMessage?: string;
  /** 에러 상태 활성화 여부 */
  error?: boolean;
  /** 에러 상태 활성화 여부 (별칭) */
  hasError?: boolean;
  /** 성공 상태 활성화 여부 */
  success?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 추가 인라인 스타일 */
  style?: any;
  /** 글자 수 카운터 { current: 현재 글자수, max: 최대 한도 } */
  count?:
    | {
        current?: number;
        max?: number;
      }
    | string
    | number;
  /** 추가 클래스명 */
  className?: string;
}

/**
 * Asharyu Field - Universal Component Spec
 * 라벨, 필수점, 에러/도움말 메시지 및 글자 수 카운터를 총괄하는 서식 레이아웃 컨테이너
 */
export const FieldSpec: ComponentSpec<FieldProps> = {
  name: 'ash-field',
  defaultProps: {
    label: '',
    required: false,
    error: false,
    success: false,
    className: '',
  },
  render: (props, _state, _ctx) => {
    const hasError = Boolean(props.error);
    const isSuccess = Boolean(props.success);
    let displayCount: any = null;
    let isOverflow = false;

    if (props.count !== undefined && props.count !== null) {
      if (typeof props.count === 'object') {
        const current = props.count.current ?? 0;
        const max = props.count.max;
        displayCount = `${current}${max !== undefined ? ` / ${max}` : ''}`;
        if (max !== undefined && current > max) {
          isOverflow = true;
        }
      } else if (typeof props.count === 'string') {
        displayCount = props.count;
        if (props.count.includes('/')) {
          const parts = props.count.split('/').map((s) => parseInt(s.trim(), 10));
          if (!isNaN(parts[0]!) && !isNaN(parts[1]!) && parts[0]! > parts[1]!) {
            isOverflow = true;
          }
        }
      } else if (typeof props.count === 'number') {
        displayCount = String(props.count);
      }
    }

    const hasHeader = Boolean(props.label || displayCount !== null);

    const classNames = cx([
      'ash-field',
      hasError ? 'ash-has-error' : '',
      isSuccess ? 'ash-has-success' : '',
      props.className || '',
    ]);

    return (
      <div className={classNames}>
        {hasHeader && (
          <div className="ash-field-header">
            {props.label && (
              <div className="ash-field-label-group">
                <label className="ash-field-label" htmlFor={props.id}>
                  {props.label}
                </label>
                {props.required && (
                  <span
                    className="ash-field-required-dot"
                    aria-label="필수 입력 항목"
                    title="필수 항목"
                  />
                )}
              </div>
            )}
            {displayCount !== null && (
              <span
                className={cx([
                  'ash-field-counter',
                  isOverflow ? 'ash-counter-overflow' : '',
                ])}
                aria-live="polite"
              >
                {displayCount}
              </span>
            )}
          </div>
        )}

        <div className="ash-field-control">{props.children as any}</div>

        {(hasError || isSuccess || props.helperText) && (
          <div className="ash-field-footer">
            {hasError && props.errorMessage ? (
              <span className="ash-field-error" role="alert">
                {props.errorMessage}
              </span>
            ) : isSuccess && props.successMessage ? (
              <span className="ash-field-success">{props.successMessage}</span>
            ) : props.helperText ? (
              <span className="ash-field-helper">{props.helperText}</span>
            ) : null}
          </div>
        )}
      </div>
    );
  },
};

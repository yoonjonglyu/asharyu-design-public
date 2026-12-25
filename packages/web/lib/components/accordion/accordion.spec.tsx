import { cx } from 'isa-util';
import { ComponentSpec } from '../../core/spec';
import './accordion.css';

export interface AccordionItemData {
  id: string;
  title: string;
  content: JSX.Children;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  /** 아코디언 아이템 배열 */
  items: AccordionItemData[];
  /** 다중 확장 허용 여부 (기본 false: 하나만 열림) */
  multiple?: boolean;
  /** 추가 클래스명 */
  className?: string;
  /** 열림/닫힘 변경 콜백 */
  onChange?: (openIds: string[]) => void;
}

export interface AccordionState {
  openIds: string[];
}

/**
 * Asharyu Accordion - Universal Component Spec
 * 족자(掛軸)와 병풍의 개폐 미학을 담은 0.5px 묵선 아코디언
 */
export const AccordionSpec: ComponentSpec<AccordionProps, AccordionState> = {
  name: 'ash-accordion',
  defaultProps: {
    items: [],
    multiple: false,
    className: '',
  },

  observedAttributes: ['multiple'],

  parseAttribute(name: string, value: string | null) {
    if (value === null) return undefined;
    if (name === 'multiple') return value !== 'false';
    return value;
  },

  getInitialState(props: AccordionProps): AccordionState {
    const defaultOpen = (props.items || [])
      .filter((item) => item.defaultOpen)
      .map((item) => item.id);
    return {
      openIds: props.multiple ? defaultOpen : defaultOpen.slice(0, 1),
    };
  },

  render(props, state, context) {
    const items = props.items || [];
    const openIds = state?.openIds || [];
    const multiple = Boolean(props.multiple);

    const toggleItem = (id: string) => {
      let nextOpenIds: string[];
      if (multiple) {
        nextOpenIds = openIds.includes(id)
          ? openIds.filter((item) => item !== id)
          : [...openIds, id];
      } else {
        nextOpenIds = openIds.includes(id) ? [] : [id];
      }

      if (context?.setState) {
        context.setState({ openIds: nextOpenIds });
      }
      if (props.onChange) {
        props.onChange(nextOpenIds);
      }
      if (context?.emit) {
        context.emit('change', { openIds: nextOpenIds });
      }
    };

    return (
      <div className={cx('ash-accordion-root', props.className)}>
        {items.map((item) => {
          const isOpen = openIds.includes(item.id);
          return (
            <div
              key={item.id}
              className={cx('ash-accordion-item', isOpen && 'ash-accordion-open')}
            >
              <button
                type="button"
                className="ash-accordion-header"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
              >
                <span>{item.title}</span>
                <span className="ash-accordion-chevron" aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3.5 5.25 7 8.75 10.5 5.25" />
                  </svg>
                </span>
              </button>
              <div className="ash-accordion-panel" role="region">
                {item.content}
              </div>
            </div>
          );
        })}
      </div>
    );
  },
};

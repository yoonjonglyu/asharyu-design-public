import React, { forwardRef, useState } from 'react';
import { cx } from 'isa-util';
import {
  type AccordionProps as WebAccordionProps,
  type AccordionItemData as WebAccordionItemData,
  AccordionSpec,
} from 'asharyu-design-web';

export type { WebAccordionProps, WebAccordionItemData };
export { AccordionSpec };

export interface AccordionItemData extends Omit<WebAccordionItemData, 'content'> {
  content: React.ReactNode;
}

export interface AccordionProps
  extends Omit<WebAccordionProps, 'items' | 'onChange'>,
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: AccordionItemData[];
  multiple?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onChange?: (openIds: string[]) => void;
}

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>((props, ref) => {
  const {
    items = AccordionSpec.defaultProps?.items ?? [],
    multiple = AccordionSpec.defaultProps?.multiple ?? false,
    className,
    style,
    onChange,
    ...rest
  } = props;

  const [openIds, setOpenIds] = useState<string[]>(() => {
    const defaultOpen = items.filter((i) => i.defaultOpen).map((i) => i.id);
    return multiple ? defaultOpen : defaultOpen.slice(0, 1);
  });

  const toggleItem = (id: string) => {
    let next: string[];
    if (multiple) {
      next = openIds.includes(id)
        ? openIds.filter((item) => item !== id)
        : [...openIds, id];
    } else {
      next = openIds.includes(id) ? [] : [id];
    }
    setOpenIds(next);
    onChange?.(next);
  };

  return (
    <div ref={ref} className={cx('ash-accordion-root', className)} style={style} {...rest}>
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
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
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
});

Accordion.displayName = 'Accordion';
(Accordion as any).spec = AccordionSpec;
export default Accordion;

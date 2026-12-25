import { registerWebComponent } from '../../core/createWebComponent';
import { AccordionProps, AccordionState, AccordionItemData, AccordionSpec } from './accordion.spec';

export type { AccordionProps, AccordionState, AccordionItemData };
export { AccordionSpec };

/**
 * W3C 표준 Custom Element (<ash-accordion>) 등록
 */
export const AshAccordion = registerWebComponent(AccordionSpec);

/**
 * Accordion 컴포넌트: 족자(掛軸)와 병풍의 개폐 미학을 담은 0.5px 묵선 아코디언입니다.
 *
 * JSX 함수형 호출 및 <ash-accordion> 웹 컴포넌트 양쪽 모두와 호환됩니다.
 */
export const Accordion: JSX.Component<AccordionProps> = (props) => {
  const defaultOpen = (props.items || [])
    .filter((item) => item.defaultOpen)
    .map((item) => item.id);

  return AccordionSpec.render(
    props,
    { openIds: props.multiple ? defaultOpen : defaultOpen.slice(0, 1) },
    {
      element: null,
      props,
      state: { openIds: props.multiple ? defaultOpen : defaultOpen.slice(0, 1) },
      setState: () => {},
      emit: () => {},
    }
  );
};

export default Accordion;

import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import {
  MultiSelectSpec, type MultiSelectElement, type MultiSelectEvents,
  type MultiSelectProps as WebMultiSelectProps,
} from 'asharyu-design-web';

export { MultiSelectSpec, type MultiSelectElement, type MultiSelectEvents, type WebMultiSelectProps };
export type { MultiSelectFilter, MultiSelectOption, MultiSelectLabels } from 'asharyu-design-web';

export interface MultiSelectProps extends WebMultiSelectProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  onSelectionChange?: (values: MultiSelectEvents['selection-change']) => void;
  onQueryChange?: (query: MultiSelectEvents['query-change']) => void;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const MultiSelect = forwardRef<MultiSelectElement, MultiSelectProps>(({
  id, className, style, label, options, selectedValues, filter, labels, disabled, placeholder, onSelectionChange, onQueryChange,
}, ref) => {
  const host = useRef<MultiSelectElement>(null);
  useImperativeHandle(ref, () => host.current!, []);
  useHostEffect(() => {
    host.current!.setProps({ label, options, selectedValues, filter, labels, disabled, placeholder });
  }, [label, options, selectedValues, filter, labels, disabled, placeholder]);

  useHostEffect(() => {
    const element = host.current!;
    function listen<K extends keyof MultiSelectEvents>(name: K, callback?: (value: MultiSelectEvents[K]) => void) {
      const handle = (event: Event) => {
        if (event.target === element) callback?.((event as CustomEvent<MultiSelectEvents[K]>).detail);
      };
      element.addEventListener(name, handle);
      return () => element.removeEventListener(name, handle);
    }
    const cleanups = [
      listen('selection-change', onSelectionChange), listen('query-change', onQueryChange),
    ];
    return () => cleanups.forEach(cleanup => cleanup());
  }, [onSelectionChange, onQueryChange]);

  return React.createElement(MultiSelectSpec.name, { ref: host, id, class: className, style });
});

MultiSelect.displayName = 'MultiSelect';
export default MultiSelect;

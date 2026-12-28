import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import { TreeViewSpec, type TreeViewElement, type TreeViewProps as WebTreeViewProps } from 'asharyu-design-web';

export { TreeViewSpec, type TreeViewElement, type WebTreeViewProps };
export type { TreeViewNode } from 'asharyu-design-web';

export interface TreeViewProps extends WebTreeViewProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  onExpandChange?: (keys: string[]) => void;
  onSelectionChange?: (key: string) => void;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const TreeView = forwardRef<TreeViewElement, TreeViewProps>(({
  id, className, style, label, nodes, expandedKeys, selectedKey, emptyText, invalidText,
  onExpandChange, onSelectionChange,
}, ref) => {
  const host = useRef<TreeViewElement>(null);
  useImperativeHandle(ref, () => host.current!, []);

  useHostEffect(() => {
    host.current!.setProps({ label, nodes, expandedKeys, selectedKey, emptyText, invalidText });
  }, [label, nodes, expandedKeys, selectedKey, emptyText, invalidText]);

  useHostEffect(() => {
    const element = host.current!;
    const expand = (event: Event) => {
      if (event.target === element) onExpandChange?.((event as CustomEvent<string[]>).detail);
    };
    const select = (event: Event) => {
      if (event.target === element) onSelectionChange?.((event as CustomEvent<string>).detail);
    };
    element.addEventListener('expand-change', expand);
    element.addEventListener('selection-change', select);
    return () => {
      element.removeEventListener('expand-change', expand);
      element.removeEventListener('selection-change', select);
    };
  }, [onExpandChange, onSelectionChange]);

  return React.createElement(TreeViewSpec.name, { ref: host, id, class: className, style });
});

TreeView.displayName = 'TreeView';
export default TreeView;

import type { ComponentSpec } from '../../core/spec';
import { focusRow, treeAction, treeModel, type TreeRow, type TreeViewNode } from './model';
import './tree-view.css';

export interface TreeViewProps {
  label: string;
  nodes: readonly TreeViewNode[];
  expandedKeys: readonly string[];
  selectedKey: string | null;
  emptyText?: string;
  invalidText?: string;
}

interface TreeState {
  current?: TreeRow;
  restoring?: boolean;
}

function caption(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export const TreeViewSpec: ComponentSpec<TreeViewProps, TreeState> = {
  name: 'ash-tree-view',
  defaultProps: {
    label: 'Tree', nodes: [], expandedKeys: [], selectedKey: null,
    emptyText: 'No items', invalidText: 'Invalid tree data',
  },
  lifecycle: {
    onUpdate(_, __, ctx) {
      const host: HTMLElement = ctx.element;
      const active = host.ownerDocument.activeElement;
      if (active && host.contains(active) && active.matches('[role="treeitem"]')) {
        // Opt out of the shared renderer's positional focus restoration.
        active.removeAttribute('tabindex');
        ctx.setState({ restoring: true }, { render: false });
      }
    },
  },
  render(props, state, ctx) {
    const root = document.createElement('div');
    root.className = 'ash-tree-view';
    const model = treeModel(props.nodes, props.expandedKeys, props.selectedKey);
    if (!model?.visible.length) {
      root.setAttribute('role', 'status');
      root.textContent = model ? caption(props.emptyText, 'No items') : caption(props.invalidText, 'Invalid tree data');
      ctx.setState({ current: undefined, restoring: false }, { render: false });
      return root;
    }
    root.setAttribute('role', 'tree');
    root.setAttribute('aria-label', caption(props.label, 'Tree'));
    const items = new Map<string, HTMLElement>();
    const groups = new Map<TreeRow, HTMLElement>();
    let current = focusRow(model, state.current);
    ctx.setState({ current }, { render: false });

    function rove(row: TreeRow) {
      if (current) items.get(current.node.id)!.tabIndex = -1;
      current = row;
      items.get(row.node.id)!.tabIndex = 0;
      ctx.setState({ current: row, restoring: false }, { render: false });
    }

    for (const row of model.visible) {
      const { node, branch, open, parent } = row;
      const item = document.createElement('div');
      items.set(node.id, item);
      item.setAttribute('role', 'treeitem');
      item.setAttribute('aria-label', node.label);
      item.setAttribute('aria-selected', String(node.id === props.selectedKey));
      item.setAttribute('aria-disabled', String(!!node.disabled));
      if (branch) item.setAttribute('aria-expanded', String(open));
      const line = document.createElement('div');
      line.className = 'ash-tree-row';
      const marker = document.createElement('span');
      marker.setAttribute('aria-hidden', 'true');
      marker.textContent = branch ? (open ? '▾' : '▸') : '';
      line.append(marker, node.label);
      item.append(line);
      if (open) {
        const group = document.createElement('div');
        group.setAttribute('role', 'group');
        groups.set(row, group);
        item.append(group);
      }
      (parent ? groups.get(parent)! : root).append(item);
      // A pointer press on a nested disabled row must not focus its parent.
      line.addEventListener('mousedown', event => {
        if (event.button === 0) event.preventDefault();
      });
      if (node.disabled) continue;
      item.tabIndex = row === current ? 0 : -1;
      item.addEventListener('focus', () => rove(row));

      const handle = (key: string, event: Event) => {
        const action = treeAction(model, node.id, key);
        if (!action) return;
        event.preventDefault();
        if (action.focus) items.get(action.focus.node.id)!.focus();
        if (action.expand) ctx.emit('expand-change', action.expand);
        if (action.select) ctx.emit('selection-change', action.select);
      };
      item.addEventListener('keydown', event => {
        if (event.target !== item || event.defaultPrevented || event.isComposing ||
            event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        handle(event.key, event);
      });
      item.addEventListener('click', event => {
        if (event.target !== item && event.target !== line && event.target !== marker) return;
        item.focus();
        if (item.isConnected) handle(branch && event.target === marker
          ? (open ? 'ArrowLeft' : 'ArrowRight') : 'Enter', event);
      });
    }

    if (state.restoring) queueMicrotask(() => {
      if (!root.isConnected || !ctx.state.restoring) return;
      ctx.setState({ restoring: false }, { render: false });
      if (current && root.ownerDocument.activeElement === root.ownerDocument.body) {
        items.get(current.node.id)!.focus({ preventScroll: true });
      }
    });
    return root;
  },
};

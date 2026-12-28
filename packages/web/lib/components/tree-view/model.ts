export interface TreeViewNode {
  readonly id: string;
  readonly label: string;
  readonly disabled?: boolean;
  readonly children?: readonly TreeViewNode[];
}

export interface TreeRow {
  node: TreeViewNode;
  parent?: TreeRow;
  branch: boolean;
  open: boolean;
}

const validKey = (key: unknown): key is string => typeof key === 'string' && !!key.trim();

/** Validate even closed subtrees before exposing any interactive rows. */
export function treeModel(nodes: readonly TreeViewNode[], expandedKeys: readonly string[], selectedKey: string | null) {
  if (!Array.isArray(expandedKeys) || expandedKeys.length > 5000 ||
      (selectedKey !== null && !validKey(selectedKey))) return null;
  const expanded = new Set<string>();
  for (const key of expandedKeys) {
    if (!validKey(key)) return null;
    expanded.add(key);
  }
  const seen = new Set<TreeViewNode>();
  const ids = new Set<string>();
  const visible: TreeRow[] = [];
  const enabled = new Map<string, TreeRow>();

  function visit(list: readonly TreeViewNode[], depth: number, shown: boolean, parent?: TreeRow): boolean {
    if (!Array.isArray(list) || depth > 32 || list.length > 5000 - seen.size) return false;
    for (const node of list) {
      if (!node || typeof node !== 'object' || Array.isArray(node) || seen.has(node) ||
          seen.size >= 5000 || !validKey(node.id) || ids.has(node.id) || !validKey(node.label) ||
          (node.disabled !== undefined && typeof node.disabled !== 'boolean') ||
          (node.children !== undefined && !Array.isArray(node.children))) return false;
      seen.add(node);
      ids.add(node.id);
      const branch = !!node.children?.length;
      const row = { node, parent, branch, open: branch && expanded.has(node.id) };
      if (shown) {
        visible.push(row);
        if (!node.disabled) enabled.set(node.id, row);
      }
      if (branch && !visit(node.children!, depth + 1, shown && row.open, row)) return false;
    }
    return true;
  }
  return visit(nodes, 1, true) ? { visible, enabled, expanded, selectedKey } : null;
}

export type TreeModel = NonNullable<ReturnType<typeof treeModel>>;

export function focusRow(model: TreeModel, previous?: TreeRow) {
  for (let row = previous; row; row = row.parent) {
    const match = model.enabled.get(row.node.id);
    if (match) return match;
  }
  return model.enabled.get(model.selectedKey ?? '') ?? model.enabled.values().next().value;
}

export function treeAction(model: TreeModel, id: string, key: string) {
  const row = model.enabled.get(id);
  if (!row) return;
  const rows = Array.from(model.enabled.values());
  const index = rows.indexOf(row);
  switch (key) {
    case 'Home': return { focus: rows[0] };
    case 'End': return { focus: rows[rows.length - 1] };
    case 'ArrowDown': return { focus: rows[index + 1] };
    case 'ArrowUp': return { focus: rows[index - 1] };
    case 'ArrowRight':
      if (!row.branch) return {};
      if (!row.open) return { expand: [...model.expanded, id] };
      return { focus: rows.find(child => child.parent === row) };
    case 'ArrowLeft': {
      if (row.open) return { expand: [...model.expanded].filter(key => key !== id) };
      let parent = row.parent;
      while (parent?.node.disabled) parent = parent.parent;
      return { focus: parent };
    }
    case 'Enter':
    case ' ': return { select: id };
  }
}

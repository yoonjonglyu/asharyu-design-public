export type NotificationFilter = 'all' | 'unread';

export interface NotificationItem {
  readonly id: string;
  readonly title: string;
  readonly read: boolean;
  readonly body?: string;
  readonly time?: string;
  readonly category?: string;
  readonly dismissible?: boolean;
  readonly action?: { readonly id: string; readonly label: string };
}

const nonblank = (value: unknown) => typeof value === 'string' && !!value.trim();

export function notificationModel(items: readonly NotificationItem[], filter: NotificationFilter) {
  if (!Array.isArray(items) || (filter !== 'all' && filter !== 'unread')) return null;
  const ids = new Set<string>();
  const visible: NotificationItem[] = [];
  let unread = 0;
  for (const item of items) {
    if (!item || !nonblank(item.id) || ids.has(item.id) || !nonblank(item.title) ||
        typeof item.read !== 'boolean' ||
        [item.body, item.time, item.category].some(v => v !== undefined && typeof v !== 'string') ||
        (item.dismissible !== undefined && typeof item.dismissible !== 'boolean') ||
        (item.action !== undefined && (!nonblank(item.action?.id) || !nonblank(item.action?.label)))) {
      return null;
    }
    ids.add(item.id);
    if (!item.read) unread++;
    if (!item.read || filter === 'all') visible.push(item);
  }
  return { visible, unread };
}

// Prefer the next surviving sibling in the old reading order, then the previous one.
export function focusId(previous: readonly string[], current: readonly string[], id: string) {
  const remaining = new Set(current);
  if (remaining.has(id)) return id;
  const index = previous.indexOf(id);
  return previous.slice(index + 1).find(key => remaining.has(key))
    ?? previous.slice(0, index).reverse().find(key => remaining.has(key))
    ?? current[0];
}

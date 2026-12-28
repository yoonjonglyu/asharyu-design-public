import type { ComponentSpec } from '../../core/spec';
import { focusId, notificationModel, type NotificationFilter, type NotificationItem } from './model';
import './notification-list.css';

const defaults = {
  all: 'All', unread: 'Unread', read: 'Read', markRead: 'Mark as read',
  markUnread: 'Mark as unread', dismiss: 'Dismiss', empty: 'No notifications',
  emptyUnread: 'No unread notifications', invalid: 'Invalid notification data',
};

export type NotificationLabels = typeof defaults;
export interface NotificationListProps {
  label: string;
  items: readonly NotificationItem[];
  filter: NotificationFilter;
  labels?: Partial<NotificationLabels>;
}

export interface NotificationEvents {
  'filter-change': NotificationFilter;
  'read-change': { id: string; read: boolean };
  dismiss: string;
  action: { id: string; actionId: string };
}

interface ListState {
  pending?: { order: string[]; id?: string; control: string };
}

function caption(value: unknown, fallback: string) {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export const NotificationListSpec: ComponentSpec<NotificationListProps, ListState> = {
  name: 'ash-notification-list',
  defaultProps: { label: 'Notifications', items: [], filter: 'all' },
  lifecycle: {
    onUpdate(_, __, ctx) {
      const host: HTMLElement = ctx.element;
      const active = host.ownerDocument.activeElement;
      if (!(active instanceof HTMLButtonElement) || !host.contains(active) || !active.dataset.control) return;
      const order = Array.from(host.querySelectorAll<HTMLElement>('li[data-id]'), li => li.dataset.id!);
      const id = active.closest('li[data-id]')?.getAttribute('data-id') ?? undefined;
      ctx.setState({ pending: { order, id, control: active.dataset.control } }, { render: false });
      // Avoid the shared renderer focusing an unrelated button by index.
      active.blur();
    },
  },
  render(props, state, ctx) {
    const labels = { ...defaults };
    for (const key of Object.keys(defaults) as (keyof NotificationLabels)[]) {
      labels[key] = caption(props.labels?.[key], defaults[key]);
    }
    const root = document.createElement('div');
    root.className = 'ash-notification-list';
    const model = notificationModel(props.items, props.filter);
    if (!model) {
      root.textContent = labels.invalid;
      ctx.setState({ pending: undefined }, { render: false });
      return root;
    }

    function button<K extends keyof NotificationEvents>(
      control: string, text: string, event: K, detail: NotificationEvents[K], title?: string,
    ) {
      const el = document.createElement('button');
      el.type = 'button';
      el.dataset.control = control;
      el.textContent = text;
      if (title) el.setAttribute('aria-label', text + ' · ' + title);
      el.addEventListener('click', () => ctx.emit(event, detail));
      return el;
    }

    const label = caption(props.label, 'Notifications');
    const toolbar = document.createElement('div');
    toolbar.className = 'ash-notification-controls';
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', label);
    const count = document.createElement('strong');
    count.textContent = labels.unread + ' · ' + model.unread;
    toolbar.append(count);
    const filters = new Map<string, HTMLButtonElement>();
    for (const key of ['all', 'unread'] as const) {
      const filter = button(key, labels[key], 'filter-change', key);
      filter.setAttribute('aria-pressed', String(props.filter === key));
      filters.set(key, filter);
      toolbar.append(filter);
    }
    root.append(toolbar);
    const list = document.createElement('ul');
    list.setAttribute('aria-label', label);
    list.setAttribute('role', 'list'); // Preserve list semantics in Safari with markers hidden.
    root.append(list);
    if (!model.visible.length) {
      const message = document.createElement('p');
      message.textContent = props.filter === 'all' ? labels.empty : labels.emptyUnread;
      root.append(message);
    }

    const pending = state.pending;
    const targetId = pending?.id && focusId(pending.order, model.visible.map(item => item.id), pending.id);
    let target = filters.get(pending?.control ?? '') ?? filters.get(props.filter)!;
    for (const { id, title, body, category, time, read, action, dismissible } of model.visible) {
      const row = document.createElement('li');
      row.dataset.id = id;
      const metadata = document.createElement('div');
      metadata.textContent = [read ? labels.read : labels.unread, category, time].filter(Boolean).join(' · ');
      const heading = document.createElement(read ? 'span' : 'strong');
      heading.textContent = title;
      row.append(metadata, heading);
      if (body) {
        const description = document.createElement('p');
        description.textContent = body;
        row.append(description);
      }
      const controls = document.createElement('div');
      controls.className = 'ash-notification-controls';
      const toggle = button('toggle', read ? labels.markUnread : labels.markRead, 'read-change', { id, read: !read }, title);
      const buttons = [toggle];
      if (action) buttons.push(button('action', action.label, 'action', { id, actionId: action.id }, title));
      if (dismissible) buttons.push(button('dismiss', labels.dismiss, 'dismiss', id, title));
      controls.append(...buttons);
      row.append(controls);
      list.append(row);
      if (id === targetId) target = buttons.find(b => b.dataset.control === pending?.control) ?? toggle;
    }
    // Consecutive synchronous updates may replace this render before focus settles.
    if (pending) queueMicrotask(() => {
      if (!root.isConnected || ctx.state.pending !== pending) return;
      ctx.setState({ pending: undefined }, { render: false });
      if (root.ownerDocument.activeElement === root.ownerDocument.body) target.focus();
    });
    return root;
  },
};

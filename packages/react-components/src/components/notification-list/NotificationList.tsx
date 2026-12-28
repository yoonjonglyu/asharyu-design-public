import React, { forwardRef, useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react';
import {
  NotificationListSpec, type NotificationListElement, type NotificationEvents,
  type NotificationListProps as WebNotificationListProps,
} from 'asharyu-design-web';

export { NotificationListSpec, type NotificationListElement, type NotificationEvents, type WebNotificationListProps };
export type { NotificationFilter, NotificationItem, NotificationLabels } from 'asharyu-design-web';

export interface NotificationListProps extends WebNotificationListProps {
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  onFilterChange?: (filter: NotificationEvents['filter-change']) => void;
  onReadChange?: (change: NotificationEvents['read-change']) => void;
  onDismiss?: (id: string) => void;
  onAction?: (action: NotificationEvents['action']) => void;
}

const useHostEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const NotificationList = forwardRef<NotificationListElement, NotificationListProps>(({
  id, className, style, label, items, filter, labels, onFilterChange, onReadChange, onDismiss, onAction,
}, ref) => {
  const host = useRef<NotificationListElement>(null);
  useImperativeHandle(ref, () => host.current!, []);
  useHostEffect(() => {
    host.current!.setProps({ label, items, filter, labels });
  }, [label, items, filter, labels]);

  useHostEffect(() => {
    const element = host.current!;
    function listen<K extends keyof NotificationEvents>(name: K, callback?: (value: NotificationEvents[K]) => void) {
      const handle = (event: Event) => {
        if (event.target === element) callback?.((event as CustomEvent<NotificationEvents[K]>).detail);
      };
      element.addEventListener(name, handle);
      return () => element.removeEventListener(name, handle);
    }
    const cleanups = [
      listen('filter-change', onFilterChange), listen('read-change', onReadChange),
      listen('dismiss', onDismiss), listen('action', onAction),
    ];
    return () => cleanups.forEach(cleanup => cleanup());
  }, [onFilterChange, onReadChange, onDismiss, onAction]);

  return React.createElement(NotificationListSpec.name, { ref: host, id, class: className, style });
});

NotificationList.displayName = 'NotificationList';
export default NotificationList;

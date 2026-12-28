import { registerWebComponent } from '../../core/createWebComponent';
import { NotificationListSpec, type NotificationListProps } from './notification-list.spec';

export { NotificationListSpec, type NotificationListProps };
export type { NotificationLabels, NotificationEvents } from './notification-list.spec';
export type { NotificationItem, NotificationFilter } from './model';
export const AshNotificationList = registerWebComponent(NotificationListSpec);

export interface NotificationListElement extends HTMLElement {
  setProps(props: Partial<NotificationListProps>): void;
}

export const NotificationList: JSX.Component<NotificationListProps> = props => {
  const element = document.createElement(NotificationListSpec.name) as NotificationListElement;
  element.setProps(props);
  return element;
};

export default NotificationList;

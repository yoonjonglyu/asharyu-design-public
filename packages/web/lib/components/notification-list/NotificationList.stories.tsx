import type { Meta, StoryObj } from '@storybook/html-vite';
import NotificationList, { type NotificationListProps, type NotificationListElement } from './NotificationList';

const meta: Meta<NotificationListProps> = {
  title: 'Asharyu/NotificationList',
  tags: ['autodocs'],
  render: args => {
    const element = NotificationList(args) as NotificationListElement;
    element.addEventListener('filter-change', event => element.setProps({filter:(event as CustomEvent).detail}));
    let items = [...args.items]; element.addEventListener('read-change', event => { const {id,read}=(event as CustomEvent).detail; items=items.map(item=>item.id===id?{...item,read}:item);element.setProps({items});}); element.addEventListener('dismiss',event=>{items=items.filter(item=>item.id!==(event as CustomEvent).detail);element.setProps({items});});
    return element;
  },
};
export default meta;
export const Default: StoryObj<NotificationListProps> = {args: {label:'Studio notifications',filter:'all',items:[{id:'a',title:'Draft reviewed',body:'Ready for your approval.',read:false,dismissible:true},{id:'b',title:'Archive saved',read:true,dismissible:true}]}};

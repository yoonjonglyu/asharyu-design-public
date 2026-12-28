import React, { useState } from 'react';
import styled from '@emotion/styled';
import { NotificationList, type NotificationFilter, type NotificationItem } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const notificationListCopy = {
  en: {
    title: 'Notification List', intro: 'Keep notifications available until dismissed. Your app decides which changes to save.',
    demo: 'Choose Unread, then mark the first item as read. Focus moves to the next notification.',
    proof: 'Print proof ready', note: 'Check the margins on page 3.', open: 'Show note',
    reply: 'New comment on the cover', saved: 'Draft saved',
    labels: { all: 'All', unread: 'Unread', read: 'Read', markRead: 'Mark as read', markUnread: 'Mark as unread',
      dismiss: 'Dismiss', empty: 'No notifications', emptyUnread: 'No unread notifications', invalid: 'Invalid notification data' },
    api: ['List name', 'Items with unique, stable IDs', 'Active filter', 'Translated controls and messages', 'Proposed changes', 'Item ID and action ID'],
  },
  ko: {
    title: '알림 목록', intro: '닫기 전까지 알림을 목록에 유지합니다. 변경 사항의 저장 여부는 앱이 결정합니다.',
    demo: '안 읽음을 선택하고 첫 알림을 읽음으로 표시해 보세요. 다음 알림으로 초점이 이동합니다.',
    proof: '인쇄 교정본이 준비되었습니다', note: '3쪽의 여백을 확인해 주세요.', open: '메모 보기',
    reply: '표지에 새 댓글이 달렸습니다', saved: '초안이 저장되었습니다',
    labels: { all: '전체', unread: '안 읽음', read: '읽음', markRead: '읽음으로 표시', markUnread: '안 읽음으로 표시',
      dismiss: '닫기', empty: '알림이 없습니다', emptyUnread: '안 읽은 알림이 없습니다', invalid: '알림 데이터가 잘못되었습니다' },
    api: ['목록 이름', '고유하고 변하지 않는 ID가 있는 항목', '현재 필터', '버튼과 메시지 번역', '변경 요청', '항목 ID와 동작 ID'],
  },
  'zh-TW': {
    title: '通知清單', intro: '通知會保留到手動關閉為止。應用程式決定要儲存哪些變更。',
    demo: '選取未讀，再將第一則通知標為已讀。焦點會移到下一則通知。',
    proof: '校樣已備妥', note: '請確認第 3 頁的邊界。', open: '顯示備註',
    reply: '封面有新留言', saved: '草稿已儲存',
    labels: { all: '全部', unread: '未讀', read: '已讀', markRead: '標為已讀', markUnread: '標為未讀',
      dismiss: '關閉', empty: '沒有通知', emptyUnread: '沒有未讀通知', invalid: '通知資料無效' },
    api: ['清單名稱', '具有唯一且固定 ID 的項目', '目前的篩選條件', '按鈕及訊息翻譯', '變更請求', '項目 ID 和動作 ID'],
  },
  ja: {
    title: '通知一覧', intro: '閉じるまで通知を一覧に残します。どの変更を保存するかはアプリが決めます。',
    demo: '未読を選び、最初の通知を既読にしてください。次の通知にフォーカスが移ります。',
    proof: '校正刷りができました', note: '3ページの余白をご確認ください。', open: 'メモを表示',
    reply: '表紙に新しいコメントがあります', saved: '下書きを保存しました',
    labels: { all: 'すべて', unread: '未読', read: '既読', markRead: '既読にする', markUnread: '未読にする',
      dismiss: '閉じる', empty: '通知はありません', emptyUnread: '未読の通知はありません', invalid: '通知データが無効です' },
    api: ['一覧の名前', '固有で固定の ID を持つ項目', '現在のフィルター', 'ボタンとメッセージの翻訳', '変更のリクエスト', '項目 ID と操作 ID'],
  },
};

const Page = styled.div`
  max-width: 1040px;
  min-width: 0;
  overflow-wrap: anywhere;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  h1, h2 { font-family: var(--asharyu-font-family-serif); }
  h1 { font-size: var(--asharyu-font-semantic-h1); }
  h2 { font-size: var(--asharyu-font-semantic-h2); }
  section { margin-block: var(--asharyu-spacing-vast); min-width: 0; max-width: 100%; }
  .props-scroll { max-width: 100%; min-width: 0; overflow-x: auto; }
  p { line-height: var(--asharyu-font-line-height-relaxed); }
`;

const data = `[{ id: 'proof', title: 'Print proof ready', read: false }]`;
const reactCode = `import { useState } from 'react';
import { NotificationList, type NotificationFilter } from 'asharyu-design-react';

export function Inbox() {
  const [items, setItems] = useState(${data});
  const [filter, setFilter] = useState<NotificationFilter>('all');
  return <NotificationList label="Studio" items={items} filter={filter}
    onFilterChange={setFilter}
    onReadChange={({ id, read }) => setItems(rows =>
      rows.map(row => row.id === id ? { ...row, read } : row))} />;
}`;
const webCode = `import 'asharyu-design-web';
const list = document.createElement('ash-notification-list');
let items = ${data};
list.setProps({ label: 'Studio', items, filter: 'all' });
list.addEventListener('filter-change', e => list.setProps({ filter: e.detail }));
list.addEventListener('read-change', ({ detail: { id, read } }) => {
  items = items.map(row => row.id === id ? { ...row, read } : row);
  list.setProps({ items });
});
document.body.append(list);`;

export default function NotificationListContents() {
  const { lang, t } = useI18n();
  const c = notificationListCopy[lang];
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const [readIds, setReadIds] = useState(['saved']);
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [showNote, setShowNote] = useState(false);
  const items: NotificationItem[] = [
    { id: 'proof', title: c.proof, action: { id: 'note', label: c.open }, body: showNote ? c.note : undefined },
    { id: 'reply', title: c.reply },
    { id: 'saved', title: c.saved },
  ].filter(row => !dismissed.includes(row.id))
    .map(row => ({ ...row, read: readIds.includes(row.id), dismissible: true }));

  return <Page>
    <header><h1>{c.title}</h1><p>{c.intro}</p></header>
    <section>
      <h2>{t.componentShowcase.sectionVariants}</h2>
      <p>{c.demo}</p>
      <NotificationList label={c.title} labels={c.labels} items={items} filter={filter}
        onFilterChange={setFilter}
        onReadChange={({ id, read }) => setReadIds(ids => read ? [...ids, id] : ids.filter(key => key !== id))}
        onDismiss={id => setDismissed(ids => [...ids, id])}
        onAction={() => setShowNote(true)} />
    </section>
    <section>
      <h2>{t.componentShowcase.sectionCode}</h2>
      <SpecCodeTabs componentName="NotificationList" reactCode={reactCode} webComponentCode={webCode}
        specCode={`import { NotificationListSpec } from 'asharyu-design-web';
console.log(NotificationListSpec.name); // ash-notification-list`} />
    </section>
    <section>
      <h2>{t.componentShowcase.sectionProps}</h2>
      <div className="props-scroll"><SpecTable items={[
        { name: 'label', type: 'string', required: true, description: c.api[0]! },
        { name: 'items', type: 'readonly NotificationItem[]', required: true, description: c.api[1]! },
        { name: 'filter', type: "'all' | 'unread'", required: true, description: c.api[2]! },
        { name: 'labels', type: 'Partial<NotificationLabels>', description: c.api[3]! },
        { name: 'onFilterChange', type: '(filter: NotificationFilter) => void', description: c.api[4]! },
        { name: 'onReadChange', type: '(change: { id: string, read: boolean }) => void', description: c.api[4]! },
        { name: 'onDismiss', type: '(id: string) => void', description: c.api[4]! },
        { name: 'onAction', type: '(action: { id: string, actionId: string }) => void', description: c.api[5]! },
      ]} /></div>
    </section>
  </Page>;
}

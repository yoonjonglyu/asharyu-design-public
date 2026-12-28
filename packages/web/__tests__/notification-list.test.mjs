import test from 'node:test';
import assert from 'node:assert/strict';
import { focusId, notificationModel } from '../lib/components/notification-list/model.ts';

const a = Object.freeze({ id: 'a', title: '<b>Proof</b>', read: false });
const b = Object.freeze({ id: 'b', title: 'Reply', read: true });
const items = Object.freeze([b, a]);

test('filter and count use immutable host values in host order', () => {
  assert.deepEqual(notificationModel(items, 'all'), { visible: [b, a], unread: 1 });
  assert.deepEqual(notificationModel(items, 'unread'), { visible: [a], unread: 1 });
  assert.deepEqual(notificationModel([b], 'unread'), { visible: [], unread: 0 });
  assert.deepEqual(notificationModel([], 'all'), { visible: [], unread: 0 });
});

test('reject malformed data including hidden records and duplicate IDs', () => {
  for (const input of [null, {}, [null], Array(1), [a, b, b], [a, { ...b, id: 'a' }]]) {
    assert.equal(notificationModel(input, 'unread'), null);
  }
  for (const fields of [{ id: ' ' }, { title: '' }, { read: 1 }, { category: {} }, { time: 0 },
    { body: null }, { dismissible: 'true' }, { action: null }, { action: { id: '', label: 'Go' } },
    { action: { id: 'go', label: 5 } }]) {
    assert.equal(notificationModel([a, { ...b, ...fields }], 'unread'), null);
  }
  assert.equal(notificationModel(items, 'read'), null);
});

test('focus follows ID, next or previous survivor in old order, then first replacement', () => {
  const previous = Object.freeze(['a', 'b', 'c', 'd']);
  for (const [current, expected] of [
    [['d', 'a', 'b'], 'b'], [['d', 'a', 'c'], 'c'], [['a', 'd'], 'd'],
    [['x', 'a'], 'a'], [['y', 'x'], 'y'], [[], undefined],
  ]) assert.equal(focusId(previous, current, 'b'), expected);
});

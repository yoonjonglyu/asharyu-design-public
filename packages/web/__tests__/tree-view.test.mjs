import test from 'node:test';
import assert from 'node:assert/strict';
import { focusRow, treeAction, treeModel } from '../lib/components/tree-view/model.ts';

const leaf = id => ({ id, label: id });
const nodes = Object.freeze([
  Object.freeze({ ...leaf('a'), children: Object.freeze([
    { ...leaf('off'), disabled: true }, leaf('b'), { ...leaf('c'), children: [leaf('d')] },
  ]) }),
  leaf('e'),
]);

test('invalid or repeated nodes fail even inside collapsed branches', () => {
  const cycle = leaf('cycle');
  cycle.children = [cycle];
  const shared = leaf('shared');
  for (const bad of [null, {}, [null], [cycle], [shared, shared], [nodes[0], leaf('d')],
    [leaf(' ')], [{ id: 'a', label: {} }], [{ ...leaf('a'), disabled: 1 }],
    [{ ...leaf('a'), children: null }], Array(3)]) {
    assert.equal(treeModel(bad, [], null), null);
  }
  assert.equal(treeModel(nodes, [1], null), null);
  assert.equal(treeModel(nodes, [], false), null);
  assert.deepEqual(treeModel([], [], null).visible, []);
});

test('bounded size and depth, including hidden nodes', () => {
  const wide = Array.from({ length: 5000 }, (_, i) => leaf(String(i)));
  assert.equal(treeModel(wide, [], null).visible.length, 5000);
  assert.equal(treeModel([{ ...leaf('root'), children: wide }], [], null), null);
  let deep = [];
  for (let i = 0; i < 32; i++) deep = [{ ...leaf(String(i)), children: deep }];
  assert.ok(treeModel(deep, [], null));
  assert.equal(treeModel([{ ...leaf('root'), children: deep }], [], null), null);
});

test('navigation and proposals use only enabled visible nodes and preserve host values', () => {
  const keys = Object.freeze(['a', 'c']);
  const model = treeModel(nodes, keys, 'b');
  const move = (id, key) => treeAction(model, id, key)?.focus?.node.id;
  assert.equal(move('a', 'ArrowDown'), 'b');
  assert.equal(move('a', 'ArrowRight'), 'b');
  assert.equal(move('b', 'ArrowLeft'), 'a');
  assert.equal(move('b', 'ArrowUp'), 'a');
  assert.equal(move('b', 'End'), 'e');
  assert.equal(move('e', 'Home'), 'a');
  assert.equal(move('e', 'ArrowDown'), undefined);
  assert.equal(treeAction(model, 'off', 'Enter'), undefined);
  assert.equal(treeAction(model, 'b', 'Tab'), undefined);
  for (const key of [' ', 'Enter']) assert.deepEqual(treeAction(model, 'c', key), { select: 'c' });
  assert.deepEqual(treeAction(model, 'a', 'ArrowLeft'), { expand: ['c'] });
  assert.deepEqual([...model.expanded], ['a', 'c']);
  const closed = treeModel(nodes, ['c'], 'b');
  assert.equal(treeAction(closed, 'b', 'Enter'), undefined);
  assert.deepEqual(treeAction(closed, 'a', 'ArrowRight'), { expand: ['c', 'a'] });
});

test('focus follows identity, then a visible ancestor, selection or first enabled row', () => {
  const model = treeModel(nodes, ['a', 'c'], 'b');
  const previous = model.enabled.get('d');
  assert.equal(focusRow(model).node.id, 'b');
  assert.equal(focusRow(treeModel([...nodes].reverse(), ['a', 'c'], null), previous).node.id, 'd');
  assert.equal(focusRow(treeModel(nodes, ['a'], 'e'), previous).node.id, 'c');
  assert.equal(focusRow(treeModel(nodes, [], 'e'), previous).node.id, 'a');
  assert.equal(focusRow(treeModel([nodes[1]], [], null), previous).node.id, 'e');
  assert.equal(focusRow(treeModel([{ ...leaf('off'), disabled: true }], [], null)), undefined);
});

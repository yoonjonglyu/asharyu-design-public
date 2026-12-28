import test from 'node:test';
import assert from 'node:assert/strict';
import { heatmapModel, axisLimit } from '../lib/components/data-heatmap/model.ts';

const axis = n => Array.from({ length: n }, (_, i) => ({ key: String(i), label: 'Item ' + i }));
const line = (...values) => heatmapModel(axis(1), axis(values.length), [Object.freeze(values)]);
const levels = model => model.cells[0].map(cell => cell?.level ?? null);

test('one scale spans the entire matrix and boundaries belong to the higher band', () => {
  const model = heatmapModel(axis(2), axis(4), [[-2, -1, 0, null], [1, 2, 3, -2]]);
  assert.deepEqual(levels(model), [1, 2, 3, null]);
  assert.deepEqual(model.cells[1].map(cell => cell.level), [4, 5, 5, 1]);
  assert.deepEqual(model.bands.map(b => b.range), [
    '-2 ≤ x < -1', '-1 ≤ x < 0', '0 ≤ x < 1', '1 ≤ x < 2', '2 ≤ x ≤ 3',
  ]);
  assert.deepEqual(levels(line(0.1, 0.2, 0.3, 0.4, 0.5, 0.6)), [1, 2, 3, 4, 5, 5]);
});

test('equal, zero, all missing and empty are distinct', () => {
  for (const n of [0, -6, 12]) {
    assert.deepEqual(line(n, n, null).bands, [{ level: 3, range: 'x = ' + n }]);
    assert.deepEqual(levels(line(n, n, null)), [3, 3, null]);
  }
  assert.deepEqual(line(null).bands, []);
  assert.deepEqual(line(null).cells, [[null]]);
  assert.equal(heatmapModel([], axis(1), []).status, 'empty');
});

test('finite extremes and adjacent doubles retain exact text and valid ranges', () => {
  const m = Number.MAX_VALUE;
  const model = line(-m, 0, m);
  assert.deepEqual(levels(model), [1, 3, 5]);
  assert.ok(model.bands.every(b => !/Infinity|NaN/.test(b.range)));
  for (const pair of [[0, Number.MIN_VALUE], [1, 1 + Number.EPSILON]]) {
    const adjacent = line(...pair);
    assert.deepEqual(levels(adjacent), [1, 5]);
    assert.deepEqual(adjacent.cells[0].map(c => Number(c.text)), pair);
    assert.equal(adjacent.bands.length, 2);
  }
});

test('each axis requires unique nonblank keys and visible labels', () => {
  for (const item of [null, {}, { key: ' ', label: 'A' }, { key: 2, label: 'A' },
    { key: '1', label: ' ' }, { key: '1', label: 1 }, { key: ' 0', label: 'A' },
    { key: '1', label: ' Item  0 ' }]) {
    const bad = [...axis(1), item];
    assert.equal(heatmapModel(bad, axis(1), [[1], [2]]).status, 'invalid');
    assert.equal(heatmapModel(axis(1), bad, [[1, 2]]).status, 'invalid');
  }
});

test('reject malformed matrices, holes, coercion and nonfinite values', () => {
  for (const input of [null, {}, [], [null], [1], [[]], [[1, 2]], [[1], [2]], [Array(1)],
    ...[undefined, true, '', '2', {}, NaN, Infinity, -Infinity, 1n].map(v => [[v]])]) {
    assert.equal(heatmapModel(axis(1), axis(1), input).status, 'invalid');
  }
  assert.equal(heatmapModel(axis(1), [], [[]]).status, 'invalid');
  assert.equal(heatmapModel(null, [], []).status, 'invalid');
});

test('bounds apply independently', () => {
  const square = axis(axisLimit).map(() => Array(axisLimit).fill(1));
  assert.equal(heatmapModel(axis(axisLimit), axis(axisLimit), square).status, 'ready');
  const large = axis(axisLimit + 1);
  assert.equal(heatmapModel(large, axis(1), large.map(() => [1])).status, 'invalid');
  assert.equal(heatmapModel(axis(1), large, [large.map(() => 1)]).status, 'invalid');
});

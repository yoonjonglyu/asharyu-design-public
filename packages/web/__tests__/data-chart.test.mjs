import test from 'node:test';
import assert from 'node:assert/strict';
import { chartModel, pointLimit } from '../lib/components/data-chart/model.ts';

const point = (value, i = 0) => Object.freeze({ key: String(i), label: 'Item ' + i, value });
const model = (...values) => chartModel(Object.freeze(values.map(point)), 'en-US');

test('mixed signs share a linear scale and a real zero', () => {
  const chart = model(-4, 0, 12, -6);
  assert.deepEqual(chart.ticks, ['-12', '0', '12']);
  assert.equal(chart.zero, 50);
  assert.deepEqual(chart.rows.slice(1).map(r => [r.start, r.width]), [[50, 0], [50, 50], [25, 25]]);
  assert.deepEqual(chart.rows.map(r => r.key), ['0', '1', '2', '3']);
});

test('one-sided ranges include zero even for constant values', () => {
  const negative = model(-8, -2);
  assert.deepEqual(negative.ticks, ['-8', '-4', '0']);
  assert.deepEqual(negative.rows.map(r => r.start), [0, 75]);
  assert.deepEqual(model(5, 5).ticks, ['0', '2.5', '5']);
  assert.deepEqual(model(-3, -3).rows.map(r => r.width), [100, 100]);
});

test('zero, missing and empty are distinct', () => {
  const chart = model(null, -0, 0);
  assert.deepEqual(chart.rows.map(r => r.text), [null, '0', '0']);
  assert.deepEqual(chart.ticks, ['0']);
  assert.ok(chart.rows.every(r => r.width === 0));
  assert.deepEqual(model(null).ticks, []);
  assert.equal(model().status, 'empty');
});

test('rejects invalid rows, duplicate keys, bad locales and oversized input', () => {
  for (const points of [null, {}, [null], Array(1), [point(2), point(1)],
    [{ ...point(1), key: ' ' }], [{ ...point(1), label: '' }], Array(1e6)]) {
    assert.equal(chartModel(points).status, 'invalid');
  }
  for (const value of [NaN, Infinity, -Infinity, '3', false, undefined, {}]) {
    assert.equal(model(value).status, 'invalid');
  }
  assert.equal(chartModel([point(1)], 'bad_locale').status, 'invalid');
  assert.equal(model(...Array(pointLimit).fill(1)).status, 'ready');
  assert.equal(model(...Array(pointLimit + 1).fill(1)).status, 'invalid');
});

test('finite extreme magnitudes, tiny decimals and locale formatting', () => {
  const chart = model(-Number.MAX_VALUE, Number.MAX_VALUE, Number.MIN_VALUE);
  assert.deepEqual(chart.rows.map(r => r.width), [50, 50, 0]);
  assert.equal(chart.rows[2].text, '5E-324');
  assert.deepEqual(model(Number.MIN_VALUE).ticks, ['0', '5E-324']);
  assert.equal(model(-3 * Number.MIN_VALUE).ticks.length, 2);
  assert.equal(model(4 * Number.MIN_VALUE).ticks.length, 3);
  assert.equal(model(0.000012).rows[0].text, '1.2E-5');
  assert.equal(chartModel([point(1.25)], 'de').rows[0].text, '1,25');
});

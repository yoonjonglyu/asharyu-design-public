import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { selectionModel } from '../lib/components/multi-select/model.ts';
import { commandResults, activeCommand } from '../lib/components/command-palette/commands.ts';

const a = Object.freeze({ value: 'a"]', label: '<b>Ink</b>', group: 'Materials', keywords: ['Résumé'] });
const b = Object.freeze({ value: 'B', label: 'Brush', group: 'Tools' });
const locked = Object.freeze({ value: 'locked', label: 'Stone', disabled: true, group: 'Materials' });
const c = Object.freeze({ value: 'b', label: 'Brush', group: 'Materials' });
const options = Object.freeze([a, b, locked, c]);

test('proposals preserve exact identities and order until accepted by the host', () => {
  const values = Object.freeze(['missing', locked.value, b.value]);
  const model = selectionModel(options, values);
  const add = model.toggle(c.value);
  assert.deepEqual(add, [...values, 'b']);
  assert.deepEqual(model.toggle(c.value), add);
  assert.deepEqual([...model.selected], values);
  const accepted = selectionModel([...options].reverse(), add);
  assert.deepEqual(accepted.toggle(b.value), ['missing', 'locked', 'b']);
  assert.deepEqual(accepted.toggle('missing'), ['locked', 'B', 'b']);
  assert.equal(accepted.toggle('locked'), undefined);
  assert.equal(accepted.toggle('other'), undefined);
  assert.equal(selectionModel(options, []).toggle('locked'), undefined);
  assert.deepEqual(selectionModel([], ['missing']).toggle('missing'), []);
});

test('ambiguous and malformed data fail closed before search', () => {
  for (const bad of [null, {}, [null], Array(1), [a, a], ...[
    { value: ' ' }, { label: '' }, { group: 5 }, { keywords: 'word' }, { keywords: Array(1) },
    { keywords: [1] }, { disabled: 'true' },
  ].map(fields => [{ ...a, ...fields }])]) assert.equal(selectionModel(bad, []), null);
  for (const values of [null, 'a', Array(1), [0], [' '], ['a', 'a']]) {
    assert.equal(selectionModel(options, values), null);
  }
});

test('literal grouped search navigates only enabled rows without dropping hidden selections', () => {
  const model = selectionModel(options, ['B']);
  for (const text of ['  RÉSUMÉ '.normalize('NFD'), '<B>']) {
    assert.deepEqual(commandResults(options, text).enabled, [a]);
  }
  assert.deepEqual(commandResults(options, '.*').enabled, []);
  const { enabled } = commandResults(options, 'materials');
  assert.deepEqual(enabled, [a, c]);
  assert.equal(activeCommand(enabled, a.value, -1), c);
  assert.deepEqual(model.toggle(c.value), ['B', 'b']);
  assert.deepEqual(commandResults(options, ' B ', (o, q) => ' ' + o.value + ' ' === q).enabled, [b]);
});

test('semantic ink and paper meet AA in both token themes including reversed active options', t => {
  const css = readFileSync(new URL('../../design-token/dist/index.css', import.meta.url), 'utf8');
  const luminance = hex => hex.match(/../g).reduce((sum, pair, i) => {
    const x = parseInt(pair, 16) / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
  }, 0);
  const themes = new Set();
  for (const block of css.split('}')) {
    const fg = block.match(/--asharyu-color-semantic-text:\s*#([\da-f]{6});/i)?.[1];
    const bg = block.match(/--asharyu-color-semantic-background:\s*#([\da-f]{6});/i)?.[1];
    if (!fg || !bg) continue;
    const [low, high] = [luminance(fg), luminance(bg)].sort((x, y) => x - y);
    const ratio = (high + 0.05) / (low + 0.05);
    assert.ok(ratio >= 4.5);
    themes.add(luminance(bg) === high ? 'light' : 'dark');
    t.diagnostic(fg + ' on ' + bg + ' = ' + ratio.toFixed(2));
  }
  assert.deepEqual(themes, new Set(['light', 'dark']));
});

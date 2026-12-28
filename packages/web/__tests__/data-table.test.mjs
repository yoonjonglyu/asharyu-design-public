import test from 'node:test';
import assert from 'node:assert/strict';
import { cell, nextSort, tableRows, toggleSelection } from '../lib/components/data-table/model.ts';

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'amount', label: 'Amount', sortable: true, align: 'end' },
  { key: 'flag', label: 'Flag', filterable: false },
];
const rows = Object.freeze([
  { key: 'a', cells: { name: '[Été]', amount: 10, flag: true } },
  { key: 'b', cells: { name: '.*', amount: -2, hidden: 'private' } },
  { key: 'c', cells: { name: 'Echo', amount: -2 } },
  { key: 'd', cells: { amount: null } },
]);

test('filter searches only visible, enabled cells as literal text', () => {
  const filter = query => tableRows(rows, columns, query, null);
  assert.deepEqual(filter('[ÉTÉ'.normalize('NFD')), [rows[0]]);
  assert.deepEqual(filter('.*'), [rows[1]]);
  assert.deepEqual(filter('-2'), rows.slice(1, 3));
  for (const query of ['private', 'true', 'null', ' Echo']) assert.deepEqual(filter(query), []);
  assert.equal(cell(rows[0], 'constructor'), undefined);
});

test('numeric order is stable, missing values stay last and the source stays intact', () => {
  const ascending = nextSort(null, 'amount');
  const descending = nextSort(ascending, 'amount');
  assert.deepEqual(ascending, { key: 'amount', direction: 'ascending' });
  assert.equal(descending.direction, 'descending');
  const keys = sort => tableRows(rows, columns, '', sort).map(row => row.key);
  assert.deepEqual(keys(ascending), ['b', 'c', 'a', 'd']);
  assert.deepEqual(keys(descending), ['a', 'b', 'c', 'd']);
  assert.deepEqual(nextSort(ascending, 'name'), { key: 'name', direction: 'ascending' });
  for (const key of ['removed', 'flag']) assert.deepEqual(keys(nextSort(null, key)), keys(null));
});

test('selection proposals retain hidden keys and leave host state untouched', () => {
  const selected = Object.freeze(['hidden', 'c']);
  assert.deepEqual(toggleSelection(selected, 'b'), ['hidden', 'c', 'b']);
  assert.deepEqual(toggleSelection(selected, 'c'), ['hidden']);
});

test('mixed columns group numbers before text and compare embedded digits naturally', () => {
  const mixed = ['Box 10', -1, 'Box 2', -10, false, 0].map((name, index) =>
    ({ key: String(index), cells: { name } }));
  assert.deepEqual(tableRows(mixed, columns, '', nextSort(null, 'name')).map(row => row.cells.name),
    [-10, -1, 0, 'Box 2', 'Box 10', false]);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { activeCommand, commandResults } from '../lib/components/command-palette/commands.ts';

const options = [
  { value: 'a', label: 'Open [draft]', group: 'Files', keywords: ['Résumé'] },
  { value: 'b', label: 'Open', group: 'Tools' },
  { value: 'c', label: 'Locked', group: 'Files', disabled: true },
  { value: 'd', label: 'Open', group: 'Files' },
];

test('literal normalized search and host filtering', () => {
  for (const query of ['[', '  RÉSUMÉ  '.normalize('NFD'), 'draft']) {
    assert.deepEqual(commandResults(options, query).enabled, [options[0]]);
  }
  assert.equal(commandResults(options, '.*').groups.size, 0);
  assert.deepEqual(commandResults(options, 'tools').enabled, [options[1]]);
  assert.deepEqual(commandResults(options, 'd', (option, query) => option.value === query).enabled, [options[3]]);
});

test('navigation follows groups, skips disabled and wraps by value, even with repeated labels', () => {
  const { enabled, groups } = commandResults(options, '');
  assert.deepEqual(groups.get('Files'), [options[0], options[2], options[3]]);
  assert.equal(activeCommand(enabled, 'a', 1)?.value, 'd');
  assert.equal(activeCommand(enabled, 'd', 1)?.value, 'b');
  assert.equal(activeCommand(enabled, 'b', 1)?.value, 'a');
  assert.equal(activeCommand(enabled, 'a', -1)?.value, 'b');
  assert.equal(activeCommand(enabled, 'removed')?.value, 'a');
  assert.equal(activeCommand(commandResults(options, 'Locked').enabled), undefined);
});

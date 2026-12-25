// Offline drift check for a normalized export in the same format as dist/figma-variables.json.
// A Figma REST response is not that format; adapters must explicitly resolve modes and aliases.
import { readFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

export function compareFigma(expected, actual) {
  const drift = [];
  function index(snapshot) {
    const entries = new Map();
    function add(key, value) {
      if (entries.has(key)) throw new Error('Duplicate entry: ' + key);
      entries.set(key, value);
    }
    for (const c of snapshot.collections) {
      add(c.name, [...c.modes].sort());
      for (const v of c.variables) add(c.name + '/' + v.name, {
        type: v.type,
        ...(Object.hasOwn(v, 'value') ? { value: v.value } : { valuesByMode: v.valuesByMode }),
      });
    }
    return entries;
  }
  const a = index(expected), b = index(actual);
  for (const [key,value] of a) {
    if (!b.has(key)) drift.push({ key, issue: 'missing', expected: value });
    else if (!isDeepStrictEqual(value,b.get(key))) drift.push({ key, issue: 'changed', expected: value, actual: b.get(key) });
  }
  for (const [key,value] of b) if(!a.has(key)) drift.push({ key, issue: 'extra', actual: value });
  return drift;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const snapshot = process.argv[2];
  if (!snapshot) throw new Error('Usage: node checkFigma.js <normalized-figma-variables.json>');
  const expected = JSON.parse(await readFile(new URL('./dist/figma-variables.json', import.meta.url), 'utf8'));
  const actual = JSON.parse(await readFile(snapshot, 'utf8'));
  const drift = compareFigma(expected,actual);
  console.log(JSON.stringify(drift,null,2));
  if (drift.length) process.exitCode=1;
}

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

// Optional local React18/19 consumer package path. Do not install or fetch packages.
// The caller may point to any existing matching React + ReactDOM node_modules.
export function reactVariant() {
  const root = process.env.ASHARYU_REACT_NODE_MODULES;
  if (!root) return {};
  const react=resolve(root,'react'), reactDom=resolve(root,'react-dom');
  const reactVersion=JSON.parse(readFileSync(join(react,'package.json'),'utf8')).version;
  const domVersion=JSON.parse(readFileSync(join(reactDom,'package.json'),'utf8')).version;
  assert.equal(reactVersion,domVersion,'React and ReactDOM fixture versions must match');
  if(process.env.ASHARYU_REACT_MAJOR)assert.equal(reactVersion.split('.')[0],process.env.ASHARYU_REACT_MAJOR);
  console.log('Consumer React fixture',reactVersion);
  return {alias:{react,'react-dom':reactDom}};
}

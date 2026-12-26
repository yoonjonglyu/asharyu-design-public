import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const registry = new URL('../packages/docs/public/registry/', import.meta.url);
const read = file => readFileSync(new URL(file, registry), 'utf8');
const blocks = { 'still-hero': 'StillHero', 'clear-pricing': 'ClearPricing' };
const schema = 'https://ui.shadcn.com/schema/';

export function installFreeBlocks(work, dependencies) {
  const ids = Object.keys(blocks);
  assert.deepEqual(readdirSync(registry).sort(), ['llms.txt', 'registry.json', ...ids.map(id => id + '.json')].sort());
  const index = JSON.parse(read('registry.json'));
  const files = new Map();
  const items = ids.map(id => {
    const component = blocks[id];
    const item = JSON.parse(read(id + '.json'));
    const { title, description } = item;
    const expected = [component + '.tsx', component + '.module.css', 'foundation.module.css'].map(name => ({
      path: 'src/blocks/' + name, type: 'registry:file', target: '@components/asharyu/' + name,
    }));
    const metadata = { $schema: schema + 'registry-item.json', name: id, title, description, type: 'registry:block', dependencies };
    assert.deepEqual({ ...item, files: item.files.map(({ content, ...file }) => file) }, { ...metadata, files: expected });
    for (const { path: source, content } of item.files) {
      const name = path.basename(source);
      assert.ok(content.length);
      if (files.has(name)) assert.equal(files.get(name), content);
      if (name.endsWith('.tsx')) {
        assert.deepEqual([...content.matchAll(/\bfrom\s+['"]([^'"]+)['"]/g)].map(m => m[1]),
          ['react', 'asharyu-design-react', './foundation.module.css', './' + component + '.module.css']);
        assert.doesNotMatch(content, /\b(?:require|fetch|eval)\s*\(|\bimport\s*[('"]/);
      } else assert.doesNotMatch(content, /@import|url\s*\(/i);
      files.set(name, content);
    }
    return { ...metadata, files: expected };
  });
  assert.deepEqual(index, { $schema: schema + 'registry.json', name: 'asharyu-blocks',
    homepage: 'https://github.com/yoonjonglyu/asharyu-design-public', items });
  assert.deepEqual(read('llms.txt').split(/\r?\n/).filter(line => line.startsWith('- ')),
    items.map(item => `- ${item.name}: ${item.description} (${item.name}.json)`));
  for (const [name, content] of files) writeFileSync(path.join(work, name), content, { flag: 'wx' });
}

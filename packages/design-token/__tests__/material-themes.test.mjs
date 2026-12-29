import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = p=>readFileSync(new URL(p,import.meta.url));
const css=read('../dist/themes.css').toString('utf8');
test('optional material export leaves default token CSS independent',()=>{
  const manifest=JSON.parse(read('../package.json'));
  assert.equal(manifest.exports['./themes.css'],'./dist/themes.css');
  assert.doesNotMatch(read('../dist/index.css').toString('utf8'),/data-appearance/);
  for(const id of ['hanji','celadon','najeon','moonlit-ink','dancheong','maehwa','lotus']){
    assert.ok(css.includes('[data-appearance="'+id+'"]'));
    assert.ok(css.includes('[data-appearance="'+id+'"][data-theme="dark"]'));
  }
});
test('all seven original or converted original vectors are self-contained and included',()=>{
  const embedded = new Set([...css.matchAll(/url\("data:image\/svg\+xml;base64,([^"]+)"\)/g)].map(m=>m[1]));
  for(const name of ['porcelain.svg','shellwork.svg','night-crossing.svg','najeon-inlay.svg','dancheong.svg','maehwa.svg','lotus.svg']){
    const bytes=read('../src/material-assets/'+name);
    assert.deepEqual(read('../dist/material-assets/'+name),bytes);
    assert.ok(embedded.has(bytes.toString('base64')),name+' missing embedded artwork');
  }
  assert.equal(embedded.size,7);
});

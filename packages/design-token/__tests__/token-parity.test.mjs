import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import Token, { tokens } from '../dist/index.js';
import { createManifest, readManifest, renderAgentReference } from '../tokenManifest.js';

const manifest = await readManifest();
const json = async name => JSON.parse(await readFile(new URL('../dist/' + name, import.meta.url), 'utf8'));
const studio = await json('tokens.json');
const variables = await json('figma-variables.json');
const entries = manifest.entries;
const semantic = entries.filter(e => e.role);
const get = (o, keys) => keys.reduce((p,k) => p[k], o);
const remPx = v => String(v).endsWith('rem') ? Number.parseFloat(v) * 16 + 'px' : v;
const css = await readFile(new URL('../dist/index.css', import.meta.url), 'utf8');
function declarations(text) {
  const values = {};
  for (const [,name,value] of text.matchAll(/(--asharyu-[\w-]+): ([^;]+);/g)) {
    if (name in values) assert.equal(values[name], value, 'Conflicting duplicate: ' + name);
    values[name] = value;
  }
  return values;
}
function flattenStudio(obj, prefix = [], out = {}) {
  for (const [name, value] of Object.entries(obj)) {
    if ('$value' in value) out[[...prefix,name].join('/')] = [value.$type, value.$value];
    else flattenStudio(value,[...prefix,name],out);
  }
  return out;
}
test('manifest covers all active source paths, bridge and matching semantic modes', () => {
  assert.deepEqual(manifest, createManifest());
  const paths = [];
  function visit(obj,path=[]) {
    for (const [key,value] of Object.entries(obj)) {
      if (path.join('.') === 'color.semantic' && ['light','dark'].includes(key)) continue;
      if (value && typeof value === 'object') visit(value,[...path,key]);
      else paths.push([...path,key]);
    }
  }
  visit(Token);
  assert.equal(entries.length, paths.length);
  assert.deepEqual(entries.map(e=>e.path),paths);
  assert.equal(new Set(entries.map(e=>e.css)).size,entries.length);
  for (const e of entries) {
    assert.equal(get(tokens,e.path), 'var(' + e.css + ')');
    assert.equal(get(Token,e.path),e.role ? e.light : e.value);
    if (e.role) {
      assert.ok(e.use && e.avoid);
      assert.equal(get(Token.color.semantic.dark,e.path.slice(2)),e.dark);
    }
  }
  const broken = structuredClone(Token);
  delete broken.color.semantic.dark.background;
  assert.throws(()=>createManifest(broken),/Invalid semantic/);
});
test('CSS declarations match complete canonical root and dark values', () => {
  const [root, dark] = css.split('/* 🌙');
  assert.deepEqual(declarations(root), Object.fromEntries(entries.map(e=>[e.css,String(e.role ? e.light : e.value)])));
  assert.deepEqual(declarations(dark), Object.fromEntries(semantic.map(e=>[e.css,String(e.dark)])));
});
test('Tokens Studio supported keys, values, types and unit conversions match source', () => {
  const global = {};
  for (const e of entries) {
    if (e.role) continue;
    const [kind, sub, name] = e.path;
    let target, type, value=e.value;
    if (kind==='color' && sub==='raw') { target=e.path; type='color'; }
    if (kind==='spacing' || kind==='radius') { target=e.path; type=kind==='spacing'?'spacing':'borderRadius'; value=remPx(value); }
    if (kind==='font' && sub!=='rawRem') {
      const mapping={family:'fontFamilies',weight:'fontWeights',lineHeight:'lineHeights',letterSpacing:'letterSpacing',semantic:'fontSize'};
      target=['typography',mapping[sub],name.replace(/^\$/,'')]; type=sub==='semantic'?'fontSizes':mapping[sub];
      if(sub==='semantic') value=remPx(value);
    }
    if(kind==='stroke' && sub==='weight') {target=e.path;type='borderWidth';}
    if(kind==='zIndex') {target=e.path;type='other';}
    if(target) global[target.join('/')]=[type,value];
  }
  const actual = flattenStudio(studio.global);
  for(const key of Object.keys(actual).filter(k=>k.startsWith('elevation/'))) delete actual[key];
  assert.deepEqual(actual,global);
  for(const theme of ['light','dark']) {
    assert.deepEqual(flattenStudio(studio[theme].color.semantic),Object.fromEntries(semantic.map(e=>[e.path.slice(2).join('/'),['color',e[theme]]])));
  }
});
test('Figma Variables supported key set, modes, values and units match source', () => {
  assert.deepEqual(variables.collections.map(c=>[c.name,c.modes]),[['Color (Raw)',['Default']],['Color (Semantic)',['Light','Dark']],['Spacing & Radius',['Default']]]);
  const expected = [
    entries.filter(e=>e.path[0]==='color' && e.path[1]==='raw').map(e=>({name:e.path.join('/'),type:'COLOR',value:e.value})),
    semantic.map(e=>({name:e.path.join('/'),type:'COLOR',valuesByMode:{Light:e.light,Dark:e.dark}})),
    entries.filter(e=>['spacing','radius'].includes(e.path[0])).map(e=>({name:e.path.join('/'),type:'FLOAT',value:Number.parseFloat(remPx(e.value))})),
  ];
  for(let i=0;i<expected.length;i++) assert.deepEqual(variables.collections[i].variables,expected[i]);
});
test('Figma shadows derive exact source layer order, numbers and resolved theme colors', () => {
  for(const theme of ['light','dark']) {
    const elevation = studio[theme].elevation;
    const expectedKeys=Object.keys(Token.elevation).filter(k=>Token.elevation[k] !== 'none');
    assert.deepEqual(Object.keys(elevation),expectedKeys);
    for(const key of expectedKeys) {
      const resolved = Token.elevation[key].replace(/var\(([^)]+)\)/g,(_,name)=>semantic.find(e=>e.css===name)[theme]);
      const shadows=elevation[key].$value;
      assert.equal(elevation[key].$type,'boxShadow');
      assert.ok(shadows.every(s=>s.type==='dropShadow'));
      const reconstructed=shadows.map(({x,y,blur,spread,color})=>[x===0?'0':x+'px',y+'px',blur+'px',...(spread?[spread+'px']:[]),color].join(' ')).join(', ');
      assert.equal(reconstructed,resolved);
    }
  }
  assert.deepEqual(studio.global.elevation,studio.light.elevation);
});
test('agent contract is generated and matches packaged artifact', async () => {
  const reference = await readFile(new URL('../references/semantic-contract.md',import.meta.url),'utf8');
  assert.equal(reference.replaceAll('\r\n','\n'),renderAgentReference(manifest));
});

test('offline Figma check finds missing, changed and unexpected variables', async () => {
  const { compareFigma } = await import('../checkFigma.js');
  assert.deepEqual(compareFigma(variables,structuredClone(variables)),[]);
  const changed = structuredClone(variables);
  const collection=changed.collections[1];
  collection.variables[0].valuesByMode.Dark='#ffffff';
  collection.variables.pop();
  collection.variables.push({ name:'unknown',type:'COLOR',valuesByMode:{Light:'#000',Dark:'#fff'} });
  assert.deepEqual(compareFigma(variables,changed).map(e=>e.issue).sort(),['changed','extra','missing']);
});

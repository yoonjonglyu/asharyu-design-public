import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createManifest, readManifest, renderAgentReference } from './tokenManifest.js';
import assert from 'node:assert/strict';

const tokenDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(tokenDir, '../..');
const skillName = 'asharyu-design-system';
const sourceDir = path.join(rootDir, '.agents', 'skills', skillName);
const checkOnly = process.argv.includes('--check');

function canonicalText(file, bytes) {
  // Git may check out CRLF on Windows. Canonicalize portable text assets so the
  // ZIP and --check agree on all operating systems; keep binary files untouched.
  if (/\.(md|css|html|js|json|txt|svg)$/i.test(file)) {
    return Buffer.from(bytes.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
  }
  return bytes;
}

async function readTree(dir, relative = '') {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = new Map();
  for (const entry of entries.sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)) {
    const name = relative ? relative + '/' + entry.name : entry.name;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      for (const [key, value] of await readTree(file, name)) files.set(key, value);
    } else if (entry.isFile()) {
      files.set(name, canonicalText(file, await fs.readFile(file)));
    } else {
      throw new Error('Unsupported skill entry: ' + name);
    }
  }
  return files;
}

async function writeOrCheck(file, expected) {
  const actual = await fs.readFile(file).catch(e => {
    if (e.code === 'ENOENT') return null;
    throw e;
  });
  if (actual && canonicalText(file, actual).equals(expected)) return;
  const relative = path.relative(rootDir, file);
  if (checkOnly) throw new Error('Outdated or missing skill artifact: ' + relative);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, expected);
  if (!(await fs.readFile(file)).equals(expected)) throw new Error('Unable to verify artifact: ' + relative);
}

async function syncTree(dir, expected) {
  const existing = await readTree(dir).catch(e => {
    if (e.code === 'ENOENT') return new Map();
    throw e;
  });
  // Generated folders are exclusively owned by this sync. Stop on unexpected files
  // instead of silently publishing stale content or deleting a contributor's work.
  for (const name of existing.keys()) {
    if (!expected.has(name)) throw new Error('Unexpected generated skill file; review and remove: ' + path.relative(rootDir, path.join(dir, name)));
  }
  for (const [name, data] of expected) await writeOrCheck(path.join(dir, name), data);
}

// The portable .skill file is an ordinary ZIP. Store-only ZIP with fixed metadata
// avoids platform-specific compression tools and produces identical bytes across
// builds. These small source files do not need external compression dependencies.
function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeArchive(files) {
  const locals = [];
  const central = [];
  let offset = 0;
  for (const [relative, data] of files) {
    const name = Buffer.from(skillName + '/' + relative, 'utf8');
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x800, 6); // UTF-8 names
    local.writeUInt16LE(0x21, 12); // DOS date 1980-01-01
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    locals.push(local, name, data);

    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x800, 8);
    entry.writeUInt16LE(0x21, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(name.length, 28);
    entry.writeUInt32LE(offset, 42);
    central.push(entry, name);
    offset += local.length + name.length + data.length;
  }
  const directory = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.size, 8);
  end.writeUInt16LE(files.size, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, directory, end]);
}

async function main() {
  const manifest = await readManifest();
  assert.deepEqual(manifest, createManifest(), 'Stale token manifest');
  await writeOrCheck(path.join(sourceDir, 'references/semantic-contract.md'), Buffer.from(renderAgentReference(manifest)));
  const files = await readTree(sourceDir);
  for (const required of ['SKILL.md', 'references/tokens.md', 'references/components.md', 'references/page-recipes.md', 'references/examples/README.md', 'references/examples/index.html', 'references/examples/main.js', 'references/examples/style.css']) {
    if (!files.has(required)) throw new Error('Missing skill source: ' + required);
  }
  const rulePath = path.join(rootDir, '.agents/rules', skillName + '.md');
  const rule = canonicalText(rulePath, await fs.readFile(rulePath));
  const tokenCss = await fs.readFile(path.join(tokenDir, 'dist/index.css'), 'utf8').catch(error => {
    if (error.code === 'ENOENT') throw new Error('Missing generated token CSS; run pnpm --filter asharyu-design-token build before checking or packing the skill.');
    throw error;
  });
  const definedTokens = new Set([...tokenCss.matchAll(/(--asharyu-[\w-]+)\s*:/g)].map(match => match[1]));
  for (const [name, content] of [...files, ['rules/' + skillName + '.md', rule]]) {
    const references = new Set(content.toString('utf8').match(/--asharyu-[\w-]+/g) || []);
    for (const reference of references) {
      if (!definedTokens.has(reference)) throw new Error('Unknown token in ' + name + ': ' + reference);
    }
  }
  const refs = new Map([...files].filter(([name]) => name.startsWith('references/')).map(([name, data]) => [name.slice('references/'.length), data]));
  const archive = makeArchive(files);
  await writeOrCheck(path.join(tokenDir, 'SKILL.md'), files.get('SKILL.md'));
  await syncTree(path.join(tokenDir, 'references'), refs);
  await syncTree(path.join(tokenDir, 'skills', skillName), files);
  await writeOrCheck(path.join(tokenDir, 'rules', skillName + '.md'), rule);
  await writeOrCheck(path.join(rootDir, skillName + '.skill'), archive);
  await writeOrCheck(path.join(tokenDir, skillName + '.skill'), archive);
  console.log('[syncSkill] ' + (checkOnly ? 'Verified' : 'Synchronized') + ' ' + files.size + ' source files and portable bundles.');
}

main().catch(error => {
  console.error('[syncSkill] ' + error.message);
  process.exitCode = 1;
});

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, readdirSync, realpathSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();
const work = mkdtempSync(path.join(os.tmpdir(), 'asharyu-consumer-'));
const offline = process.argv.includes('--offline');
const localToken = offline || process.argv.includes('--local-token');
const registryPackages = process.argv.includes('--registry-packages');
const baselineVersion = process.argv.find(x => x.startsWith('--baseline-token='))?.slice(17);
assert.ok(!registryPackages || (!localToken && !offline));
assert.ok(!baselineVersion || (localToken && !offline && /^\d+\.\d+\.\d+$/.test(baselineVersion)));
const major = process.argv.find(x => x.startsWith('--react='))?.slice(8) || '19';
assert.match(major, /^(18|19)$/);
const run = (command, args, cwd=work) => {
  const windowsScript = process.platform === 'win32' && ['npm', 'pnpm'].includes(command);
  const result = spawnSync(windowsScript ? command + '.cmd' : command, args, {
    cwd, stdio: 'inherit', shell: windowsScript,
    env: {...process.env, npm_config_manage_package_manager_versions:'false'}
  });
  if (result.error || result.status !== 0) throw new Error(`${command} failed at ${cwd}: ${result.error || result.status}`);
};
const pack = (directory, manager) => {
  const old = new Set(readdirSync(work));
  run(manager, ['pack', ...(manager === 'npm' ? ['--ignore-scripts'] : []), '--pack-destination', work], directory);
  const created = readdirSync(work).filter(file => file.endsWith('.tgz') && !old.has(file));
  assert.equal(created.length, 1, 'Expected one new tarball');
  const archive = path.join(work, created[0]);
  console.log(created[0], 'SHA-256', createHash('sha256').update(readFileSync(archive)).digest('hex'));
  return archive;
};
const dirs = ['packages/design-token', 'packages/web', 'packages/react-components'].map(dir => path.join(root,dir));
const workspaceManifest = dir => JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8'));
const manifests = dirs.map(workspaceManifest);
const packages = registryPackages
  ? manifests.slice(1).map(pkg => `${pkg.name}@${pkg.version}`)
  : [pack(dirs[1], 'pnpm'), pack(dirs[2], 'pnpm')];
const tokenName = manifests[0].name;
const expectedVersion = manifests[0].version;
packages.push(localToken ? pack(dirs[0], 'npm') : `${tokenName}@${expectedVersion}`);
const baselineAlias = 'asharyu-design-token-baseline';
if (baselineVersion) packages.push(`${baselineAlias}@npm:${tokenName}@${baselineVersion}`);
const manifest = { private:true, type:'module', name:'asharyu-package-smoke', version:'0.0.0' };
writeFileSync(path.join(work,'package.json'), JSON.stringify(manifest));
const requirements = [];
if (offline) {
  // Pack the workspace's actual third-party dependency closure so npm can install
  // the independently packed packages without a network connection.
  const seen = new Set();
  const locate = (name, importer) => {
    const req = createRequire(path.join(importer,'package.json'));
    for (const base of req.resolve.paths(name) || []) {
      const dir = path.join(base,name);
      if (existsSync(path.join(dir,'package.json'))) return realpathSync(dir);
    }
    throw new Error('Cannot find local dependency: ' + name + ' from ' + importer);
  };
  const add = (name, importer) => {
    if (seen.has(name)) return;
    seen.add(name);
    const dir = locate(name, importer);
    const info = JSON.parse(readFileSync(path.join(dir,'package.json'),'utf8'));
    if (name === 'react') assert.equal(info.version.split('.')[0], major, 'Requested React version not installed locally');
    requirements.push(pack(dir, 'npm'));
    for (const dependency of Object.keys(info.dependencies || {})) add(dependency,dir);
  };
  for (const name of ['react','react-dom','@types/react','@types/react-dom']) add(name,dirs[2]);
  add('normalize.css',dirs[0]);
} else {
  requirements.push('typescript@5.9.3','esbuild@0.28.2',`react@${major}`,`react-dom@${major}`,`@types/react@${major}`,`@types/react-dom@${major}`);
}
run('npm',['install','--ignore-scripts','--no-audit','--no-fund','--strict-peer-deps','--registry=https://registry.npmjs.org', ...(offline?['--offline']:[]), ...packages,...requirements]);

const installed = name => path.join(work, 'node_modules', name);
const readManifest = name => JSON.parse(readFileSync(path.join(installed(name), 'package.json'), 'utf8'));
assert.equal(readManifest(tokenName).version, expectedVersion);
const compareToken = async (name, expectedVersion) => {
  assert.equal(readManifest(name).version, expectedVersion);
  const published = path.join(installed(name), 'dist');
  const local = path.join(dirs[0], 'dist');
  const legacy = name === baselineAlias;
  const files = legacy ? ['index.css', 'index.d.ts'] : ['index.css', 'tokens.json', 'figma-variables.json', 'token-manifest.json', 'index.d.ts'];
  for (const file of files) {
    const current = readFileSync(path.join(local, file));
    const baseline = readFileSync(path.join(published, file));
    if (file === 'index.d.ts') {
      const normalize = bytes => bytes.toString('utf8').replaceAll('\r\n', '\n');
      assert.equal(normalize(current), normalize(baseline), file);
    } else {
      assert.ok(current.equals(baseline), file);
    }
  }
  if (legacy) {
    // Existing values remain compatible: Figma shadows are intentionally corrected,
    // and semantic variables formerly omitted from the export are additive.
    const load = (dir, file) => JSON.parse(readFileSync(path.join(dir,file),'utf8'));
    const oldStudio = load(published,'tokens.json');
    const newStudio = load(local,'tokens.json');
    const oldElevation = oldStudio.global.elevation;
    const newElevation = newStudio.global.elevation;
    assert.deepEqual(Object.keys(newElevation), Object.keys(oldElevation));
    for (const key of Object.keys(oldElevation)) assert.equal(newElevation[key].$type, oldElevation[key].$type);
    delete oldStudio.global.elevation; delete newStudio.global.elevation;
    delete newStudio.light.elevation; delete newStudio.dark.elevation;
    assert.deepEqual(newStudio, oldStudio, 'Unplanned change to legacy Figma values');
    const oldVariables = load(published,'figma-variables.json');
    const newVariables = load(local,'figma-variables.json');
    assert.equal(oldVariables.version, newVariables.version);
    for (const collection of oldVariables.collections) {
      const current = newVariables.collections.find(c => c.name === collection.name);
      assert.deepEqual(current.modes, collection.modes);
      for (const variable of collection.variables) assert.deepEqual(current.variables.find(v=>v.name === variable.name), variable);
    }
  }
  const { pathToFileURL } = await import('node:url');
  const [current, baseline] = await Promise.all([local, published].map(dir => import(pathToFileURL(path.join(dir, 'index.js')))));
  assert.deepEqual(Object.keys(current), Object.keys(baseline));
  assert.deepEqual(JSON.parse(JSON.stringify(current)), JSON.parse(JSON.stringify(baseline)));
  console.log(name, expectedVersion, 'matches CSS, compatible Figma JSON, root types, exports and serializable data', Object.keys(current).length);
};
await compareToken(tokenName, expectedVersion);
if (baselineVersion) await compareToken(baselineAlias, baselineVersion);
assert.equal(readManifest('react-dom').version, readManifest('react').version);
for (const name of ['react', 'react-dom', '@types/react', '@types/react-dom']) {
  const { version } = readManifest(name);
  assert.equal(version.split('.')[0], major);
  assert.match(version, /^\d+\.\d+\.\d+$/);
  console.log(name, version);
}

const web = 'asharyu-design-web';
const react = 'asharyu-design-react';
for (const name of [web, react]) {
  const dir = installed(name);
  const pkg = readManifest(name);
  assert.equal(pkg.name, name);
  assert.equal(pkg.version, manifests.find(candidate => candidate.name === name).version);
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), name === web ? [tokenName] : [tokenName, web].sort());
  assert.equal(pkg.dependencies[tokenName], expectedVersion);
  assert.equal(pkg.license, 'Apache-2.0');
  assert.deepEqual(pkg.peerDependencies, name === web ? undefined : {
    react: '^18.0.0 || ^19.0.0', 'react-dom': '^18.0.0 || ^19.0.0'
  });
  if (name === react) assert.equal(pkg.dependencies[web], readManifest(web).version);
  assert.ok(Object.values(pkg.dependencies).every(v => !/^(workspace|link|file):/.test(v)));
  const files = new Set();
  for (const file of readdirSync(dir, {recursive:true, withFileTypes:true})) {
    if (file.isDirectory()) continue;
    const key = path.relative(dir, path.join(file.parentPath, file.name)).replaceAll('\\', '/');
    const entry = /^dist\/(?:index(?:\.es|\.umd)?\.[cm]?js|asharyu-design-web\.css|isa-util\.LICENSE\.txt)$/;
    const declaration = /^dist\/(?:[\w-]+\/)*[\w.-]+\.d\.c?ts$/;
    assert.ok(file.isFile() && (['LICENSE', 'README.md', 'package.json'].includes(key)
      || entry.test(key) || declaration.test(key)), 'Unexpected packed file: ' + key);
    files.add(key);
  }
  const verify = target => {
    if (typeof target === 'string') assert.ok(files.has(target.replace(/^\.\//, '')), 'Missing ' + target);
    else Object.values(target).forEach(verify);
  };
  verify([pkg.main, pkg.module, pkg.types, pkg.exports, 'LICENSE', 'README.md', 'dist/isa-util.LICENSE.txt']);
  console.log(name, pkg.version, files.size, 'files');
}
const css = name => readFileSync(path.join(installed(name), 'dist/asharyu-design-web.css'));
assert.ok(css(web).equals(css(react)));
console.log(tokenName, expectedVersion, localToken ? 'local' : 'registry');

const esm = `import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Button as WebButton, ButtonSpec } from 'asharyu-design-web';
import { Button, Modal } from 'asharyu-design-react';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
for (const name of ['asharyu-design-web', 'asharyu-design-react']) {
  const { default: ignored, ...named } = await import(name);
  assert.deepEqual(Object.keys(named).sort(), Object.keys(req(name)).sort());
  for (const component of ['CommandPalette', 'DataTable', 'TreeView', 'NotificationList', 'MultiSelect', 'DataChart', 'DataHeatmap']) {
    const valid = value => typeof value === 'function' ||
      [Symbol.for('react.forward_ref'), Symbol.for('react.memo')].includes(value?.['$$typeof']);
    assert.ok(valid(named[component]), name + ' missing ' + component);
    assert.ok(valid(req(name)[component]), name + ' CJS missing ' + component);
  }
  assert.equal(req.resolve(name + '/styles.css'), req.resolve(name + '/dist/asharyu-design-web.css'));
}
assert.equal((await import('asharyu-design-web/dist/index.es.js')).Button, WebButton);
assert.equal(typeof WebButton, 'function');
assert.equal(ButtonSpec.name, 'ash-button');
assert.match(renderToString(React.createElement(Button, null, 'Hello')), /Hello/);
assert.equal(renderToString(React.createElement(Modal,{isOpen:false},'hidden')), '');
for (const stylesheet of ['asharyu-design-token/index.css','asharyu-design-web/styles.css','asharyu-design-react/styles.css']) {
  assert.ok(req.resolve(stylesheet).endsWith('.css'));
}
console.log('ESM/SSR/styles passed');`;
const cjs= `const assert=require('node:assert/strict');
const web=require('asharyu-design-web');
const lib=require('asharyu-design-react');
const React=require('react');
const {renderToString}=require('react-dom/server');
assert.equal(typeof web.Button,'function');
assert.match(renderToString(React.createElement(lib.Button,null,'CommonJS')),/CommonJS/);
console.log('CommonJS/SSR passed');`;
const types=`import {Button as WebButton, type ButtonProps as WebButtonProps} from 'asharyu-design-web';
import {Button, type ButtonProps} from 'asharyu-design-react';
import React from 'react';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-react/styles.css';
import 'asharyu-design-web/dist/asharyu-design-web.css';
import 'asharyu-design-react/dist/asharyu-design-web.css';
import {Button as BrowserButton} from 'asharyu-design-web/dist/index.es.js';
const webProps:WebButtonProps={variant:'wood'};
const reactProps:ButtonProps={variant:'wood'};
const el = React.createElement(Button,reactProps,'Typed');
WebButton(webProps);
BrowserButton(webProps);
export {el};`;
const cjsTypes=`import React = require('react');
import web = require('asharyu-design-web');
import lib = require('asharyu-design-react');
const w: web.ButtonProps = {variant:'wood'};
const r: lib.ButtonProps = {variant:'wood'};
export const el=React.createElement(lib.Button,r,'Typed CJS');
web.Button(w);`;
for (const [file,content] of [['smoke.mjs',esm],['smoke.cjs',cjs],['smoke.mts',types],['smoke.cts',cjsTypes]]) writeFileSync(path.join(work,file),content);
run(process.execPath,['smoke.mjs']);
run(process.execPath,['smoke.cjs']);
const compiler = offline ? path.join(dirs[1], 'node_modules/typescript') : installed('typescript');
const tsc = [path.join(compiler, 'bin/tsc'), '--noEmit', '--strict', '--target', 'ES2022',
  '--lib', 'ES2022,DOM,DOM.Iterable', '--noUncheckedSideEffectImports'];
for (const [module, resolution, ...files] of [
  ['NodeNext', 'NodeNext', 'smoke.mts', 'smoke.cts'],
  ['ESNext', 'Bundler', 'smoke.mts']
]) {
  run(process.execPath, [...tsc, '--module', module, '--moduleResolution', resolution, ...files]);
  console.log('TypeScript passed', resolution);
}
if (!offline) {
  // Resolve JS and CSS from this consumer, including the public token stylesheet.
  writeFileSync(path.join(work, 'app.tsx'), `
    import 'asharyu-design-token/index.css';
    import 'asharyu-design-react/styles.css';
    import { createRoot } from 'react-dom/client';
    import { useState } from 'react';
    import { Input } from 'asharyu-design-react';
    function App() {
      const [value, setValue] = useState('');
      return <Input clearable required ariaLabel="Account" value={value} onChange={event => setValue(event.target.value)} />;
    }
    createRoot(document.getElementById('app')!).render(<App />);
  `);
  writeFileSync(path.join(work, 'bundle.mjs'), `
    import { build } from 'esbuild';
    await build({ entryPoints: ['app.tsx'], bundle: true, jsx: 'automatic', outfile: 'app.js' });
  `);
  run(process.execPath, ['bundle.mjs']);
  const styles = readFileSync(path.join(work, 'app.css'), 'utf8');
  assert.ok(styles.includes('--asharyu-color-semantic-text:') && styles.includes('.ash-btn'));
  console.log('Browser JS and CSS bundled');
  if (process.argv.includes('--browser')) {
    // Only the driver comes from the workspace. All page assets come from npm.
    const { chromium } = createRequire(path.join(dirs[1], 'package.json'))('playwright');
    const browser = await chromium.launch({ channel: process.env.ASHARYU_BROWSER_CHANNEL });
    try {
      const page = await browser.newPage();
      await page.setContent('<div id="app"></div>');
      await page.addStyleTag({ path: path.join(work, 'app.css') });
      await page.addScriptTag({ path: path.join(work, 'app.js') });
      const input = page.getByRole('textbox', { name: 'Account' });
      assert.ok(await input.evaluate(el => el.required));
      await input.pressSequentially('00123');
      assert.equal(await input.inputValue(), '00123');
      await page.keyboard.press('Tab');
      assert.ok(await page.getByRole('button').evaluate(el => el === document.activeElement));
      await page.keyboard.press('Enter');
      assert.equal(await input.inputValue(), '');
      assert.ok(await input.evaluate(el => el === document.activeElement));
      console.log('Packed browser input passed');
    } finally {
      await browser.close();
    }
  }
}
console.log(`Package smoke passed (React ${major}); temporary tarballs and installed consumer: ${work}`);

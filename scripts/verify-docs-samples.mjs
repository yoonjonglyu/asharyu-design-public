import { installFreeBlocks } from './free-blocks.mjs';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const work = mkdtempSync(path.join(tmpdir(), 'asharyu-docs-samples-'));
const major = process.argv.find(x => x.startsWith('--react='))?.slice(8) || '19';
assert.match(major, /^(18|19)$/);
const local = process.argv.includes('--local-packages');
const dirs = ['design-token', 'web', 'react-components'];
const manifests = dirs.map(dir =>
  JSON.parse(readFileSync(path.join(root, 'packages', dir, 'package.json'), 'utf8')));
const packages = manifests.map(pkg => `${pkg.name}@${pkg.version}`);
writeFileSync(path.join(work, 'package.json'), JSON.stringify({ name: 'asharyu-docs-sample-test', version: '0.0.0', private: true, type: 'module' }));
const run = (exe, args, shell = false, cwd = work) => {
  const result = spawnSync(exe, args, { cwd, shell, stdio: 'inherit', env: { ...process.env, npm_config_manage_package_manager_versions: 'false' } });
  if (result.error || result.status !== 0) throw new Error(`${exe} failed: ${result.error || result.status}`);
};
const windows = process.platform === 'win32';
const inputs = local ? manifests.map((pkg, i) => {
  const manager = i === 0 ? 'npm' : 'pnpm';
  const archive = pkg.name + '-' + pkg.version + '.tgz';
  run(manager + (windows ? '.cmd' : ''), ['pack', ...(i === 0 ? ['--ignore-scripts'] : []),
    '--pack-destination', work], windows, path.join(root, 'packages', dirs[i]));
  assert.ok(readdirSync(work).includes(archive), archive);
  return './' + archive;
}) : packages;
console.log('Testing', local ? 'workspace archives' : 'registry packages', inputs);
run(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['install', '--registry=https://registry.npmjs.org/', '--ignore-scripts', '--no-audit', '--no-fund', '--strict-peer-deps', ...inputs, `react@${major}`, `react-dom@${major}`, `@types/react@${major}`, `@types/react-dom@${major}`, 'typescript@5.9.3', 'esbuild@0.28.2'], process.platform === 'win32');
for (const pkg of manifests) {
  const installed = JSON.parse(readFileSync(path.join(work, 'node_modules', pkg.name, 'package.json'), 'utf8'));
  assert.equal(installed.version, pkg.version);
}
// The frozen registry items retain their original dependency contract. Their
// source is exercised against the newly installed candidate packages above.
installFreeBlocks(work, ['asharyu-design-token@2.1.3', 'asharyu-design-web@1.0.1', 'asharyu-design-react@1.0.1']);
writeFileSync(path.join(work, 'css.d.ts'), "declare module '*.module.css' { const styles: Record<string, string>; export default styles; }");
writeFileSync(path.join(work, 'blocks.tsx'), `
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { createRoot } from 'react-dom/client';
import { StillHero } from './StillHero';
import { ClearPricing } from './ClearPricing';
createRoot(document.getElementById('root')!).render(<><StillHero /><ClearPricing /></>);
`);
const req = createRequire(path.join(work, 'package.json'));
const esbuild = await import(pathToFileURL(req.resolve('esbuild')));
const { chromium } = createRequire(new URL('../packages/web/package.json', import.meta.url))('playwright');
const source = path.join(root, 'packages/docs/src/features/docs');
const snippet = (text, name) => text.match(new RegExp('const ' + name + '\\s*=\\s*`([\\s\\S]*?)`;'))?.[1];
const samples = [];
for (const file of readdirSync(source).filter(x => x.endsWith('Contents.tsx')).sort()) {
  const text = readFileSync(path.join(source, file), 'utf8');
  const react = snippet(text, 'reactCodeSnippet');
  if (!react) continue;
  const name = file.replace('Contents.tsx', '');
  const exported = react.match(/export const (\w+)/)?.[1];
  const web = snippet(text, 'webComponentCodeSnippet');
  const spec = snippet(text, 'specCodeSnippet');
  assert.ok(exported && web && spec, name);
  writeFileSync(path.join(work, name + '.tsx'), react);
  writeFileSync(path.join(work, name + '.spec.ts'), spec);
  samples.push({ name, exported, web });
}
assert.ok(samples.length >= 24);
const overview = readFileSync(path.join(source, 'OverviewContents.tsx'), 'utf8');
for (const key of ['importCode', 'webEntry', 'reactEntry']) {
  const code = snippet(overview, key);
  assert.ok(code, key);
  writeFileSync(path.join(work, key + '.tsx'), code);
}
writeFileSync(path.join(work, 'tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', jsx: 'react-jsx', lib: ['ES2022', 'DOM'], strict: true, noEmit: true, skipLibCheck: true, esModuleInterop: true }, include: ['*.tsx', '*.ts'] }));
run(process.execPath, [path.join(work, 'node_modules/typescript/bin/tsc'), '-p', 'tsconfig.json']);
console.log('package TypeScript samples passed', samples.length, 'React examples,', samples.length, 'component specs and 3 quick-start imports');
const browser = await chromium.launch({ channel: process.env.ASHARYU_BROWSER_CHANNEL });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const origin = 'http://asharyu-sample.test';
  let assets = new Map();
  let errors = [];
  let external = 0;
  page.on('pageerror', error => errors.push(String(error)));
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) { external++; return route.abort(); }
    const body = assets.get(url.pathname);
    if (!body) return route.fulfill({ status: 404, body: 'missing' });
    return route.fulfill({ body, contentType: url.pathname.endsWith('.js') ? 'text/javascript' : url.pathname.endsWith('.css') ? 'text/css' : 'text/html' });
  });
  const build = async (code, loader) => {
    const result = await esbuild.build({ stdin: { contents: code, loader, resolveDir: work, sourcefile: 'entry.' + loader }, bundle: true, write: false, format: 'esm', outfile: path.join(work, 'sample.js'), logLevel: 'silent' });
    assets = new Map(result.outputFiles.map(file => ['/' + path.basename(file.path), Buffer.from(file.contents)]));
    assert.ok(assets.has('/sample.css'), 'Sample must load token and component CSS');
  };
  const open = async (markup, query = '') => {
    assets.set('/', '<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="/sample.css"></head><body>' + markup + '<script type="module" src="/sample.js"></script></body></html>');
    errors = []; external = 0;
    await page.goto(origin + '/' + query);
    await page.waitForFunction(() => window.__sampleReady === true);
  };
  const finish = name => {
    assert.deepEqual(errors, [], name + ' browser errors');
    assert.equal(external, 0, name + ' external request');
  };
  await build("import './blocks'; window.__sampleReady=true;", 'tsx');
  await open('<main id="root"></main>');
  await page.getByRole('heading', { name: 'Make space for what matters.' }).waitFor();
  await page.getByText('$120', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Monthly' }).click();
  await page.getByText('$12', { exact: true }).waitFor();
  finish('Free blocks');
  console.log('StillHero and ClearPricing rendered and billing toggle passed');
  const imports = samples.map(({ name, exported }) => `import { ${exported} } from './${name}.tsx';`).join('\n');
  const entries = samples.map(({ name, exported }) => `${JSON.stringify(name)}: ${exported}`).join(',');
  await build(`${imports}\nimport React from 'react';\nimport { createRoot } from 'react-dom/client';\nconst entries={${entries}};\nconst Current=entries[new URLSearchParams(location.search).get('sample')];\ncreateRoot(document.getElementById('root')).render(React.createElement(Current));\nwindow.__sampleReady=true;`, 'tsx');
  for (const { name } of samples) {
    await open('<main id="root"></main>', '?sample=' + name);
    await page.waitForFunction(() => document.querySelector('#root').childElementCount > 0);
    finish('React ' + name);
  }
  console.log('React samples rendered', samples.length, 'React', major);
  for (const { name, web } of samples) {
    const script = web.match(/<script type="module">([\s\S]*?)<\/script>/);
    assert.ok(script, name + ' requires a real module script');
    await build(script[1] + '\nwindow.__sampleReady=true;', 'js');
    await open(web.replace(script[0], ''));
    const tags = await page.evaluate(() => [...document.querySelectorAll('*')].filter(node => node.localName.startsWith('ash-')).map(node => node.localName));
    assert.ok(tags.length > 0, name + ' custom element missing');
    assert.ok(await page.evaluate(names => names.every(tag => !!customElements.get(tag)), tags), name + ' registration');
    if (name === 'Accordion') {
      await page.locator('ash-accordion button').first().click();
      assert.equal(await page.locator('ash-accordion button').first().getAttribute('aria-expanded'), 'true');
    } else if (name === 'Popover') {
      await page.locator('ash-popover button').click();
      assert.equal(await page.locator('.ash-popover-wrapper.ash-open').count(), 1);
    } else if (name === 'Modal') {
      await page.locator('#open-modal').click();
      await page.getByRole('dialog').waitFor();
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'detached' });
    } else if (name === 'Input') {
      await page.locator('ash-input input').first().fill('123');
      assert.equal(await page.locator('ash-input input').first().inputValue(), '123');
    } else if (name === 'Select') {
      await page.locator('ash-select select').selectOption('summer');
      assert.equal(await page.locator('ash-select select').inputValue(), 'summer');
    }
    finish('Web ' + name);
  }
  console.log('Web samples rendered', samples.length, 'including interactive accordion, popover, modal, input and select');
} finally { await browser.close(); }
console.log('docs samples passed (React', major + ')', work);

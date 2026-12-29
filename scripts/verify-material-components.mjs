import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { basename, join } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const requireToken = createRequire(
  new URL('../packages/design-token/package.json', import.meta.url)
);
const { build } = requireToken('esbuild');
const { chromium } = createRequire(
  new URL('../packages/web/package.json', import.meta.url)
)('playwright');
// Each fixture is a public exported component, instantiated through both real adapters.
const fixtures = [
  [
    'Accordion',
    '.ash-accordion-root',
    {
      items: [
        { id: 'a', title: 'Archive', content: 'Reference', defaultOpen: true },
      ],
    },
  ],
  [
    'Alert',
    '.ash-alert',
    { title: 'Notice', description: 'Check the archive' },
  ],
  ['Avatar', '.ash-avatar-root', { name: 'Archive', variant: 'seal' }],
  ['Badge', '.ash-badge', { variant: 'primary' }, 'New'],
  ['Box', '.ash-box', {}, 'Room'],
  ['Button', '.ash-btn', {}, 'Save'],
  [
    'Card',
    '.ash-card',
    { title: 'Collection', subtitle: 'Archive' },
    'Description',
  ],
  ['Checkbox', '.ash-checkbox-box', { defaultChecked: true, label: 'Checked' }],
  [
    'CommandPalette',
    '.ash-command',
    { label: 'Search', options: [{ value: 'a', label: 'Archive' }] },
  ],
  [
    'DataChart',
    '.ash-data-chart',
    { caption: 'Practice', points: [{ key: 'a', label: 'A', value: 4 }] },
  ],
  [
    'DataHeatmap',
    '.ash-data-heatmap',
    {
      caption: 'Practice',
      rows: [{ key: 'a', label: 'A' }],
      columns: [{ key: 'b', label: 'B' }],
      values: [[3]],
    },
  ],
  [
    'DataTable',
    '.ash-data-table [role="region"]',
    {
      caption: 'Records',
      columns: [{ key: 'a', label: 'Name', sortable: true }],
      rows: [{ key: 'r', cells: { a: 'Archive' } }],
    },
  ],
  ['Divider', '.ash-divider-root', { label: 'Section' }],
  ['Field', '.ash-field', { label: 'Field' }, 'Value'],
  ['Input', '.ash-input-root', { defaultValue: 'Archive' }],
  ['Layout', '.ash-layout', { direction: 'column' }, 'Content'],
  ['Loading', '.ash-loading', { label: 'Loading' }],
  [
    'Modal',
    '.ash-modal-container',
    { title: 'Confirm', isOpen: true },
    'Content',
  ],
  [
    'MultiSelect',
    '.ash-multi-select input',
    {
      label: 'Tags',
      options: [{ value: 'a', label: 'Archive' }],
      selectedValues: ['a'],
    },
  ],
  ['Navigation', '.ash-navigation', {}, 'Navigation'],
  ['NavigationItem', '.ash-nav-item', { label: 'Archive', active: true }],
  [
    'NotificationList',
    '.ash-notification-list',
    { items: [{ id: 'a', title: 'Archive', read: false }], filter: 'all' },
  ],
  [
    'Popover',
    '.ash-popover-inner',
    { trigger: 'Open', isOpen: true },
    'Content',
  ],
  ['Progress', '.ash-progress-track', { value: 42, showValue: true }],
  ['Radio', '.ash-radio-circle', { defaultChecked: true, label: 'Selected' }],
  [
    'Select',
    '.ash-select',
    { options: [{ value: 'a', label: 'Archive' }], defaultValue: 'a' },
  ],
  ['Slider', '.ash-slider-progress', { value: 33 }],
  ['Surface', '.ash-surface', {}, 'Surface'],
  ['Switch', '.ash-switch-track', { defaultChecked: true, label: 'Enabled' }],
  ['Tag', '.ash-tag', { variant: 'wood' }, 'Archive'],
  ['Textarea', '.ash-textarea', { defaultValue: 'Archive' }],
  [
    'TextField',
    '.ash-textfield-root',
    { defaultValue: 'Archive', label: 'Text field' },
  ],
  [
    'Toast',
    '.ash-toast-root',
    { title: 'Notice', message: 'Archive saved', variant: 'success' },
  ],
  [
    'Tooltip',
    '.ash-tooltip-content',
    { content: 'Archive details', position: 'bottom' },
    'Hover',
  ],
  [
    'TreeView',
    '.ash-tree-view',
    { label: 'Tree', nodes: [{ key: 'a', label: 'Archive' }] },
  ],
  ['Typography', '.ash-typography', { variant: 'h3' }, 'Gallery'],
];
const fixtureJson = JSON.stringify(fixtures);
const source = [
  "import 'asharyu-design-token/index.css';",
  "import 'asharyu-design-web/styles.css';",
  "import 'asharyu-design-react/styles.css';",
  "import 'asharyu-design-token/themes.css';",
  "import * as WEB from 'asharyu-design-web'; import * as UI from 'asharyu-design-react';",
  "import React from 'react'; import {createRoot} from 'react-dom/client';",
  'const fixtures=' + fixtureJson + ';',
  "for(const [name,sel,props,child] of fixtures){const spec=WEB[name+'Spec'];if(!spec||!UI[name])throw Error('Missing public export '+name);const section=document.createElement('section');section.dataset.component=name;section.className='fixture';const label=document.createElement('h2');label.textContent=name;section.append(label);let web=document.createElement(spec.name);if(child)web.append(document.createTextNode(child));web.setProps?.(props);const w=document.createElement('div');w.dataset.adapter='web';w.append(web);const r=document.createElement('div');r.dataset.adapter='react';section.append(w,r);document.getElementById('root').append(section);const root=createRoot(r);if(name==='Modal')window.closeDialogs=()=>{root.unmount();web.remove()};root.render(React.createElement(UI[name],props,child));}",
  'window.__ready=true;',
].join('\n');
const out = await build({
  stdin: {
    contents: source,
    loader: 'tsx',
    resolveDir: join(root, 'packages/docs'),
    sourcefile: 'matrix.tsx',
  },
  jsx: 'automatic',
  bundle: true,
  write: false,
  format: 'esm',
  outfile: join(root, 'matrix.js'),
  logLevel: 'silent',
});
const files = new Map(
  out.outputFiles.map((f) => ['/' + basename(f.path), f.contents])
);
files.set(
  '/',
  Buffer.from(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="/matrix.css"><style>body{margin:0}.fixture{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;border-bottom:1px solid;padding:16px;min-width:0}.fixture h2{grid-column:1/-1;font:600 1rem sans-serif}.fixture>div{min-width:0}.fixture [role="dialog"][aria-modal="true"]{position:relative;max-width:100%;max-height:none}.fixture .ash-modal-root{position:static;width:100%;height:auto}.fixture .ash-modal-backdrop{display:none}.fixture .ash-tooltip-content,.fixture .ash-popover-content{position:relative;inset:auto;transform:none}@media(max-width:600px){.fixture{grid-template-columns:1fr}}</style></head><body><main id="root"></main><script type="module" src="/matrix.js"></script></body></html>'
  )
);
const browser = await chromium.launch({
  channel: process.env.ASHARYU_BROWSER_CHANNEL || 'msedge',
  headless: true,
});
try {
  const page = await browser.newPage({
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
  });
  const errors = [],
    missing = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/*', (r) => {
    const u = new URL(r.request().url());
    const data = files.get(u.pathname);
    if (u.origin !== 'http://matrix.test' || !data) {
      missing.push(u.href);
      return r.abort();
    }
    return r.fulfill({
      body: Buffer.from(data),
      contentType: u.pathname.endsWith('.js')
        ? 'text/javascript'
        : u.pathname.endsWith('.css')
        ? 'text/css'
        : 'text/html',
    });
  });
  await page.goto('http://matrix.test/');
  await page.waitForFunction(
    () =>
      window.__ready &&
      document.querySelectorAll('.fixture [data-adapter="react"] > *').length >=
        36
  );
  const profiles = [],
    themes = [
      'hanji',
      'celadon',
      'najeon',
      'moonlit-ink',
      'dancheong',
      'maehwa',
      'lotus',
    ];
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of themes)
      for (const mode of ['light', 'dark']) {
        const result = await page.evaluate(
          async ({ theme, mode, fixtures }) => {
            document.documentElement.dataset.appearance = theme;
            document.documentElement.dataset.theme = mode;
            await Promise.all(
              document
                .getAnimations()
                .filter((a) => a.effect.getTiming().iterations !== Infinity)
                .map((a) => a.finished.catch(() => {}))
            );
            const read = (scope, selector) => {
              const el = scope.querySelector(selector);
              if (!el) return null;
              const s = getComputedStyle(el);
              return {
                color: s.color,
                background: s.backgroundColor,
                image: s.backgroundImage,
                radius: s.borderRadius,
                ink: s.getPropertyValue('--brand-ink').trim(),
                motion: s.transitionDuration,
              };
            };
            const entries = fixtures.map(([name, selector]) => {
              const cell = document.querySelector(
                '[data-component="' + name + '"]'
              );
              return {
                name,
                web: read(cell.querySelector('[data-adapter="web"]'), selector),
                react: read(
                  cell.querySelector('[data-adapter="react"]'),
                  selector
                ),
              };
            });
            // Convert CSS Color 4 (including color-mix) into actual sRGB for contrast math.
            const cvs = document.createElement('canvas');
            cvs.width = cvs.height = 1;
            const ctx = cvs.getContext('2d');
            const luminance = (color) => {
              ctx.clearRect(0, 0, 1, 1);
              ctx.fillStyle = color;
              ctx.fillRect(0, 0, 1, 1);
              const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
              return [r, g, b]
                .map((n) => n / 255)
                .map((n) =>
                  n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4
                )
                .reduce(
                  (sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i],
                  0
                );
            };
            const ratios = entries
              .filter((x) => ['Button', 'Badge'].includes(x.name))
              .flatMap((x) =>
                ['web', 'react'].map((a) => {
                  const s = x[a];
                  if (!s) return [x.name + a, 0];
                  const l = [luminance(s.color), luminance(s.background)].sort(
                    (a, b) => a - b
                  );
                  return [x.name + a, (l[1] + 0.05) / (l[0] + 0.05)];
                })
              );
            return {
              entries,
              ratios,
              overflow: document.documentElement.scrollWidth > innerWidth + 1,
            };
          },
          { theme, mode, fixtures }
        );
        for (const row of result.entries) {
          assert.ok(
            row.web && row.react,
            theme +
              ' ' +
              mode +
              ' missing ' +
              row.name +
              ' ' +
              JSON.stringify(row)
          );
          assert.ok(
            row.react.ink && row.web.ink,
            theme + ' ' + mode + ' unthemed ' + row.name
          );
          for (const key of ['color', 'background', 'image', 'radius'])
            assert.equal(
              row.web[key],
              row.react[key],
              theme + ' ' + mode + ' ' + row.name + ' ' + key
            );
        }
        for (const [label, ratio] of result.ratios)
          assert.ok(
            ratio >= 4.5,
            theme + ' ' + mode + ' ' + label + ' contrast ' + ratio
          );
        assert.ok(
          !result.overflow,
          theme + ' ' + mode + ' width ' + width + ' overflow'
        );
        profiles.push({
          theme,
          mode,
          width,
          components: result.entries.length,
          minContrast: Math.min(...result.ratios.map((x) => x[1])),
        });
      }
  }
  await page.evaluate(() => window.closeDialogs());
  for (const name of ['Button', 'Badge']) {
    const shapes = await page.evaluate((name) => {
      const targets = [
        ...document.querySelectorAll(
          '[data-component="' + name + '"] :is(.ash-btn,.ash-badge)'
        ),
      ];
      return targets.map((el) => {
        el.classList.add('ash-rounded');
        return getComputedStyle(el).borderRadius;
      });
    }, name);
    assert.equal(shapes.length, 2);
    assert.equal(shapes[0], shapes[1]);
    assert.ok(
      parseFloat(shapes[0]) >= 50,
      name + ' rounded override ' + shapes[0]
    );
  }
  for (const adapter of ['web', 'react']) {
    const cell = page.locator(
      '[data-component="Checkbox"] [data-adapter="' + adapter + '"]'
    );
    const input = cell.locator('input');
    await page.keyboard.press('Tab');
    await input.focus();
    assert.ok(await input.isChecked(), adapter + ' checked state');
    assert.ok(
      await input.evaluate((el) => el === document.activeElement),
      adapter + ' keyboard focus'
    );
    await page.keyboard.press('Space');
    assert.ok(!(await input.isChecked()), adapter + ' Space toggles checkbox');
    await input.focus();
    assert.equal(
      await cell
        .locator('.ash-checkbox-box')
        .evaluate((el) => getComputedStyle(el).outlineStyle),
      'solid'
    );
    assert.equal(
      await cell
        .locator('.ash-checkbox-box')
        .evaluate((el) => getComputedStyle(el).transitionDuration),
      '0s'
    );
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(missing, []);
  console.log(
    JSON.stringify(
      {
        combinations: profiles.length,
        actualWebReactChecks: profiles.length * fixtures.length * 2,
        components: fixtures.map((x) => x[0]),
        minControlContrast: Math.min(...profiles.map((x) => x.minContrast)),
      },
      null,
      2
    )
  );
} finally {
  await browser.close();
}

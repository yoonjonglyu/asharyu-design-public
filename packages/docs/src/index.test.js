const { readFileSync } = require('node:fs');
const { join } = require('node:path');

test('the HTML shell uses a local icon and local avatar art', () => {
  const asset = file => readFileSync(join(__dirname, '../public', file), 'utf8');
  const shell = asset('index.html');
  expect(shell).toContain('href="/ink.svg"');
  expect(shell).toContain('id="app"');
  for (const image of ['ink.svg', 'ridge.svg', 'reeds.svg']) {
    expect(asset(image)).toContain('<svg ');
    expect(asset(image)).not.toMatch(/<image|<script|href=|url\(/i);
  }
});


test('the public documentation links source, Storybook and the native free block catalog', () => {
  const layout = readFileSync(join(__dirname, 'components/layout/Layout.tsx'), 'utf8');
  expect(layout).not.toContain('GitHub repository · yoonjonglyu');
  expect(layout).toContain('https://github.com/yoonjonglyu/asharyu-design-public');
  expect(layout).toContain('https://docs.ryuislabs.com/storybook/');
  expect(layout).toContain('galleryCopy[lang]');
  expect(layout).toContain('<NavLinkStyled to="/blocks/"');
  const routes = readFileSync(join(__dirname, 'pages/index.tsx'), 'utf8');
  expect(routes).toContain("path: '/blocks'");
  const gallery = readFileSync(join(__dirname, 'features/freeGallery/index.tsx'), 'utf8');
  expect(gallery).toContain('./generated/StillHero');
  expect(gallery).toContain('./generated/ClearPricing');
  expect(gallery).toContain('galleryCopy[lang]');
  expect(gallery).toContain('data-palette={brand}');
});

test('AI Command is only a public coming-soon shell, not paid source',()=>{const route=readFileSync(join(__dirname,'pages/index.tsx'),'utf8');expect(route).toContain("path: '/ai-command'");const teaser=readFileSync(join(__dirname,'features/aiCommand/index.tsx'),'utf8');expect(teaser).toContain('c.soon');expect(teaser).not.toMatch(/products\/blocks|fetch\(|checkout|download=|\/registry\//);});

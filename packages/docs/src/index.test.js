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
  expect(layout).toContain('const FreeBlocksLink = styled.a');
  expect(layout).toContain('<FreeBlocksLink href="/blocks/"');
  const catalog = readFileSync(join(__dirname, '../public/blocks/index.html'), 'utf8');
  expect(catalog).toContain('/registry/still-hero.json');
  expect(catalog).toContain('/registry/clear-pricing.json');
});

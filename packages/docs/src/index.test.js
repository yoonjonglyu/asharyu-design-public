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

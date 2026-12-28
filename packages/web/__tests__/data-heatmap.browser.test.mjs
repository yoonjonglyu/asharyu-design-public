import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('built DataHeatmap exposes exact table data and contains mobile overflow in both themes', async () => {
  const browser = await chromium.launch({ channel: process.env.ASHARYU_BROWSER_CHANNEL });
  try {
    const page = await browser.newPage();
    await page.setContent('<ash-data-heatmap></ash-data-heatmap>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addStyleTag({ content: 'table, th, td, caption { color: black }' });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    const host = page.locator('ash-data-heatmap');
    await host.evaluate(el => el.setProps({
      caption: 'Change (°C)', rows: [{ key: 'r', label: '<b>Room</b>' }],
      columns: Array.from('abcdef', key => ({ key, label: key.toUpperCase() })),
      values: [[-2, -1, 0, 1, 3, null]],
    }));
    const region = page.getByRole('region', { name: 'Change (°C)' });
    const table = region.getByRole('table', { name: 'Change (°C)' });
    assert.equal(await table.getByRole('rowheader').innerText(), '<b>Room</b>');
    assert.equal(await table.locator('b').count(), 0);
    assert.equal(await table.getByRole('columnheader').count(), 7);
    assert.deepEqual(await table.getByRole('cell').allTextContents(), ['-2', '-1', '0', '1', '3', 'Missing']);
    assert.equal(await host.locator('.heatmap-scale span').count(), 5);
    await page.keyboard.press('Tab');
    assert.ok(await region.evaluate(el => document.activeElement === el));
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (const theme of ['light', 'dark']) {
        await page.evaluate(t => document.documentElement.dataset.theme = t, theme);
        assert.ok(await region.evaluate(el => document.documentElement.scrollWidth <= innerWidth &&
          el.tabIndex === 0 && (innerWidth > 390 || el.scrollWidth > el.clientWidth)));
        assert.ok(await table.evaluate(el => {
          const ink = getComputedStyle(el.closest('.ash-data-heatmap')).color;
          const ctx = document.createElement('canvas').getContext('2d');
          function luminance(color) {
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
            const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, byte => {
              const v = byte / 255;
              return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
            });
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
          }
          const fg = luminance(ink);
          const backgrounds = [...el.querySelectorAll('td[data-level]')].map(cell =>
            luminance(getComputedStyle(cell).backgroundColor));
          return [...el.querySelectorAll('caption, th, td')].every(node => getComputedStyle(node).color === ink) &&
            new Set(backgrounds).size === 5 && backgrounds.every(bg =>
              (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05) >= 4.5);
        }));
      }
    }
    await host.evaluate(el => el.setProps({ values: [Array(6).fill(null)] }));
    assert.equal(await host.locator('.heatmap-scale').count(), 0);
    assert.equal(await table.getByRole('cell', { name: 'Missing' }).count(), 6);
    await host.evaluate(el => el.setProps({ values: [[1]] }));
    assert.match(await page.getByRole('status').innerText(), /Invalid heatmap data/);
    assert.equal(await table.count(), 0);
    await host.evaluate(el => el.setProps({ rows: [], values: [] }));
    assert.match(await page.getByRole('status').innerText(), /No data/);
  } finally {
    await browser.close();
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('built DataChart keeps labels, geometry and accessible data at mobile widths', async () => {
  const browser = await chromium.launch({ channel: process.env.ASHARYU_BROWSER_CHANNEL });
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.setContent('<ash-data-chart></ash-data-chart>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    const host = page.locator('ash-data-chart');
    await host.evaluate(el => el.setProps({
      caption: 'Change', locale: 'en', unit: 'kg',
      points: [-3, 6, 0, null].map((value, i) => ({
        key: String(i), label: i ? String(i) : '<b>Ink</b>'.repeat(10), value,
      })),
    }));
    const table = page.getByRole('table', { name: 'Change' });
    assert.equal(await table.getByRole('rowheader').count(), 4);
    assert.deepEqual(await table.getByRole('cell').allTextContents(), ['-3', '6', '0', 'No measurement']);
    assert.equal(await table.getByRole('columnheader', { name: 'Value (kg)' }).count(), 1);
    assert.equal(await host.locator('b').count(), 0);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      for (const theme of ['light', 'dark']) {
        await page.evaluate(t => document.documentElement.dataset.theme = t, theme);
        assert.deepEqual(await host.locator('.chart-axis span').allTextContents(), ['-6', '0', '6']);
        assert.ok(await host.evaluate(el => document.documentElement.scrollWidth <= innerWidth &&
          [...el.querySelectorAll('.chart-label, .chart-axis, td, th')].every(node =>
            node.getBoundingClientRect().height > 0 && node.scrollWidth <= node.clientWidth)));
        const bars = await host.locator('.chart-bar').evaluateAll(nodes => nodes.map(node => {
          const track = node.parentElement.getBoundingClientRect();
          const rect = node.getBoundingClientRect();
          return [rect.left - track.left, rect.width].map(x => Math.round(x / track.width * 100));
        }));
        assert.deepEqual(bars, [[25, 25], [50, 50]]);
      }
    }
    await host.evaluate(el => el.setProps({ points: [] }));
    assert.match(await page.getByRole('status').innerText(), /No data/);
    await host.evaluate(el => el.setProps({ points: [{ key: 'a', label: 'A', value: Infinity }] }));
    assert.match(await page.getByRole('status').innerText(), /Invalid chart data/);
    assert.equal(await table.count(), 0);
  } finally {
    await browser.close();
  }
});

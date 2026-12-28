import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('built DataTable keeps keyed focus, native semantics and controlled values', async () => {
  const channel = process.env.ASHARYU_BROWSER_CHANNEL;
  const browser = await chromium.launch(channel ? { channel } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 640 } });
    await page.setContent('<main data-theme="dark"><ash-data-table></ash-data-table></main>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    const host = page.locator('ash-data-table');
    await host.evaluate(el => {
      window.events = [];
      window.columns = [
        { key: 'name', label: 'Name', sortable: true },
        { key: 'qty', label: 'Quantity', sortable: true },
        { key: 'note', label: 'Notes' },
        { key: 'code', label: 'Code' },
      ];
      el.setProps({ caption: 'Stock', columns: window.columns, filter: '', selectedKeys: ['hidden'],
        rows: [
          { key: 'a', cells: { name: 'Ink [A]', qty: 10, note: '<b>test</b>' } },
          { key: 'b', cells: { name: 'Paper', qty: 2 } },
        ] });
      for (const [name, prop] of Object.entries({
        'filter-change': 'filter', 'selection-change': 'selectedKeys', 'sort-change': 'sort',
      })) {
        document.addEventListener(name, event => {
          window.events.push([name, event.detail]);
          if (!window.decline) el.setProps({ [prop]: event.detail });
        });
      }
    });
    const table = page.getByRole('table', { name: 'Stock' });
    const focused = locator => locator.evaluate(el => document.activeElement === el);
    assert.equal(await table.locator('b').count(), 0);
    assert.equal(await table.getByText('<b>test</b>').count(), 1);
    assert.ok(await page.getByRole('region').evaluate(el =>
      el.scrollWidth > el.clientWidth && document.documentElement.scrollWidth <= innerWidth));
    const sort = page.getByRole('button', { name: 'Quantity' });
    await sort.press('Enter');
    assert.ok(await focused(sort));
    assert.equal(await table.locator('th[aria-sort]').getAttribute('aria-sort'), 'ascending');
    assert.equal(await table.locator('tbody tr').first().getAttribute('data-key'), 'b');
    const box = page.getByRole('checkbox', { name: 'Select b' });
    await box.press('Space');
    assert.ok(await box.isChecked());
    await host.evaluate(el => el.setProps({ sort: null }));
    assert.ok(await focused(box));
    await page.evaluate(() => { window.decline = true; });
    await box.press('Space');
    assert.ok(await box.isChecked());
    await page.evaluate(() => { window.decline = false; });
    await host.evaluate(el => el.setProps({ filter: 'Ink' }));
    assert.ok(await focused(page.getByRole('region')));
    await host.evaluate(el => el.setProps({ filter: '' }));
    assert.ok(await box.isChecked());
    const field = page.getByRole('searchbox', { name: 'Filter rows' });
    await field.focus();
    await page.keyboard.type('[a');
    assert.ok(await focused(field));
    assert.equal(await field.inputValue(), '[a');
    assert.equal(await table.locator('tbody tr').count(), 1);
    assert.deepEqual(await page.evaluate(() => window.events), [
      ['sort-change', { key: 'qty', direction: 'ascending' }],
      ['selection-change', ['hidden', 'b']], ['selection-change', ['hidden']],
      ['filter-change', '['], ['filter-change', '[a'],
    ]);
    await field.fill('.*');
    assert.equal(await table.locator('tbody').textContent(), 'No matching rows');
    await host.evaluate(el => el.setProps({ loading: true }));
    assert.equal(await table.getAttribute('aria-busy'), 'true');
    assert.equal(await table.locator('tbody').textContent(), 'Loading…');
    await host.evaluate(el => el.setProps({ rows: [], loading: false, selectedKeys: undefined }));
    assert.equal(await table.locator('tbody').textContent(), 'No rows');
    assert.equal(await table.locator('td').getAttribute('colspan'), '4');
  } finally {
    await browser.close();
  }
});

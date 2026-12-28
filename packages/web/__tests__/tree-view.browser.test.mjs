import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('built TreeView exposes a controlled keyboard tree and restores keyed focus', async () => {
  const channel = process.env.ASHARYU_BROWSER_CHANNEL;
  const browser = await chromium.launch(channel ? { channel } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 640 } });
    await page.setContent('<main data-theme="dark"><button>Before</button><ash-tree-view></ash-tree-view><button>After</button></main>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    const host = page.locator('ash-tree-view');
    await host.evaluate(el => {
      window.proposals = [];
      window.nodes = [
        { id: 'a', label: 'Archive', children: [
          { id: 'off', label: 'Locked', disabled: true },
          { id: 'b', label: '<b>Ink</b>' },
        ] },
        { id: 'z', label: 'Paper' },
      ];
      el.setProps({ label: 'Library', nodes, expandedKeys: [], selectedKey: null });
      for (const [name, prop] of [['expand-change', 'expandedKeys'], ['selection-change', 'selectedKey']]) {
        document.addEventListener(name, event => {
          proposals.push([name, event.detail, event.composed]);
          if (!window.decline) el.setProps({ [prop]: event.detail });
        });
      }
    });
    const tree = page.getByRole('tree', { name: 'Library' });
    const item = name => tree.getByRole('treeitem', { name, exact: true });
    const press = key => page.keyboard.press(key);
    const focused = async name => {
      assert.equal(await tree.locator('[tabindex="0"]').count(), 1);
      assert.equal(await tree.locator('[tabindex="0"]:focus').getAttribute('aria-label', { timeout: 1500 }), name);
    };
    const ink = '<b>Ink</b>';
    await page.getByText('Before').focus();
    await press('Tab');
    await focused('Archive');
    assert.equal(await tree.getByRole('group').count(), 0);
    await press('ArrowRight');
    assert.equal(await tree.getByRole('group').count(), 1);
    assert.equal(await tree.locator('b').count(), 0);
    assert.equal(await item(ink).getAttribute('aria-expanded'), null);
    await press('ArrowRight');
    await focused(ink);
    await press('Enter');
    assert.equal(await item(ink).getAttribute('aria-selected'), 'true');
    await host.evaluate(el => el.setProps({ nodes: [...nodes].reverse() }));
    await focused(ink);
    await press('ArrowUp');
    await focused('Archive');
    await press('ArrowDown');
    await focused(ink);
    await press('ArrowLeft');
    await focused('Archive');
    await press('ArrowLeft');
    await focused('Archive');
    await page.evaluate(() => { window.decline = true; });
    await press('ArrowRight');
    await press('Space');
    assert.equal(await item('Archive').getAttribute('aria-expanded'), 'false');
    assert.equal(await item('Archive').getAttribute('aria-selected'), 'false');
    assert.deepEqual(await page.evaluate(() => proposals), [
      ['expand-change', ['a'], true], ['selection-change', 'b', true],
      ['expand-change', [], true], ['expand-change', ['a'], true], ['selection-change', 'a', true],
    ]);
    await page.evaluate(() => { window.decline = false; });
    await item('Archive').locator(':scope > div > span').first().click();
    await item('Locked').locator('.ash-tree-row').click();
    await focused('Archive');
    await press('Home');
    await focused('Paper');
    await press('End');
    await focused(ink);

    for (const theme of ['dark', 'light']) {
      const contrast = await item(ink).locator('.ash-tree-row').evaluate((row, theme) => {
        document.querySelector('main').dataset.theme = theme;
        const luminance = color => color.match(/\d+/g).reduce((sum, value, i) => {
          const c = Number(value) / 255;
          return sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        }, 0);
        const style = getComputedStyle(row);
        const fg = luminance(style.color), bg = luminance(style.backgroundColor);
        return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
      }, theme);
      assert.ok(contrast >= 4.5, theme);
    }
    await host.evaluate(el => el.setProps({ expandedKeys: [] }));
    await focused('Archive');
    await press('Tab');
    await host.evaluate(el => el.setProps({ expandedKeys: ['a'] }));
    assert.equal(await page.locator(':focus').innerText(), 'After');
    assert.equal(await item(ink).getAttribute('aria-selected'), 'true');
    await item('Archive').evaluate(el => el.click());
    assert.equal(await item('Archive').getAttribute('aria-selected'), 'true');
    await item(ink).locator('.ash-tree-row').click();
    assert.equal(await item(ink).getAttribute('aria-selected'), 'true');
    await host.evaluate(el => el.setProps({ nodes: [nodes[0], nodes[0]] }));
    assert.equal(await host.innerText(), 'Invalid tree data');
    await host.evaluate(el => el.setProps({ nodes: [] }));
    assert.equal(await host.innerText(), 'No items');
  } finally {
    await browser.close();
  }
});

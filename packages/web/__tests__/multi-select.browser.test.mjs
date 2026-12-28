import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('built MultiSelect keeps focus, caret and IME across controlled updates', async () => {
  const browser = await chromium.launch({ channel: process.env.ASHARYU_BROWSER_CHANNEL });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 640 }, hasTouch: true });
    await page.setContent('<main><ash-multi-select></ash-multi-select><button>Outside</button></main>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    const host = page.locator('ash-multi-select');
    await host.evaluate(el => {
      window.changes = [];
      window.queries = [];
      window.accept = false;
      window.saved = el.querySelector('input');
      window.blurs = 0;
      saved.addEventListener('blur', () => window.blurs++);
      el.setProps({ label: 'Materials', selectedValues: ['unknown', 'locked'], options: [
        { value: 'a"]', label: '<b>Ink</b>', group: 'Paper' },
        { value: 'locked', label: 'Stone', group: 'Paper', disabled: true },
        { value: 'b', label: 'Brush', group: 'Paper' },
        { value: 'long', label: 'x'.repeat(120) },
      ] });
      document.addEventListener('selection-change', event => {
        changes.push([event.detail, event.composed]);
        el.setProps({ selectedValues: accept ? event.detail : ['unknown', 'locked'] });
      });
      document.addEventListener('query-change', event => {
        queries.push(event.detail);
        el.setProps({ placeholder: 'Search' });
      });
    });
    const input = host.getByRole('combobox', { name: 'Materials' });
    const press = key => page.keyboard.press(key);
    const checkInput = async () => assert.deepEqual(await input.evaluate(node => [
      node === saved, node === document.activeElement, node.selectionStart, node.selectionEnd, blurs,
    ]), [true, true, 2, 2, 0]);
    await input.focus();
    assert.equal(await host.getByRole('listbox').getAttribute('aria-multiselectable'), 'true');
    assert.equal(await host.locator('b').count(), 0);
    for (const theme of ['light', 'dark']) {
      const ratio = await host.evaluate((el, theme) => {
        document.querySelector('main').dataset.theme = theme;
        const luminance = color => color.match(/\d+/g).slice(0, 3).reduce((sum, n, i) => {
          const c = Number(n) / 255;
          return sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        }, 0);
        return Math.min(...Array.from(el.querySelectorAll('input,button,[role=option]'), item => {
          const style = getComputedStyle(item);
          const fg = luminance(style.color);
          const bg = luminance(style.backgroundColor);
          return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
        }));
      }, theme);
      assert.ok(ratio >= 4.5, theme);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await input.fill('paper');
    await input.evaluate(node => node.setSelectionRange(2, 2));
    await press('ArrowDown');
    await press('Enter');
    await checkInput();
    const brush = host.getByRole('option', { name: /Brush/ });
    assert.equal(await brush.getAttribute('aria-selected'), 'false');
    await page.evaluate(() => { window.accept = true; });
    await press('Enter');
    await checkInput();
    assert.equal(await brush.getAttribute('aria-selected'), 'true');
    await press('ArrowUp');
    await press('Enter');
    await checkInput();
    assert.deepEqual(await page.evaluate(() => changes), [
      [['unknown', 'locked', 'b'], true], [['unknown', 'locked', 'b'], true],
      [['unknown', 'locked', 'b', 'a"]'], true],
    ]);
    await input.evaluate(node => {
      node.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
      node.value = '한';
      node.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true }));
      node.closest('ash-multi-select').setProps({ selectedValues: ['unknown', 'locked', 'b'] });
    });
    await press('Enter');
    assert.deepEqual(await page.evaluate(() => [queries, changes.length]), [['paper'], 3]);
    await input.evaluate(node => node.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true })));
    assert.deepEqual(await input.evaluate(node => [node === saved, node.value, queries, blurs]), [true, '한', ['paper', '한'], 0]);
    assert.equal(await host.getByRole('status').innerText(), 'No matches');
    await press('Escape');
    assert.equal(await input.getAttribute('aria-expanded'), 'false');
    await press('Tab');
    assert.ok(await page.getByText('Outside').evaluate(node => node === document.activeElement));
    await host.getByRole('button', { name: /unknown/ }).press('Space');
    await host.getByRole('button', { name: /Brush/ }).tap();
    assert.deepEqual(await page.evaluate(() => changes.slice(3)), [[['locked', 'b'], true], [['locked'], true]]);
    assert.ok(await host.getByRole('button', { name: 'Stone' }).isDisabled());
    await input.fill('');
    await brush.tap();
    assert.equal(await brush.getAttribute('aria-selected'), 'true');
    await host.evaluate(el => el.setProps({ disabled: true }));
    assert.ok(await input.isDisabled());
    assert.equal(await host.getByRole('button').and(host.locator(':enabled')).count(), 0);
  } finally {
    await browser.close();
  }
});

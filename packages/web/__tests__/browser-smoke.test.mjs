import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));
test('command palette keeps input focus and dispatches only enabled commands', async () => {
  const browser = await chromium.launch(process.env.ASHARYU_BROWSER_CHANNEL ? { channel: process.env.ASHARYU_BROWSER_CHANNEL } : {});
  try {
    const page = await browser.newPage();
    await page.setContent('<main data-theme="dark"><ash-command-palette></ash-command-palette><button>Outside</button></main>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    await page.evaluate(() => {
      const palette = document.querySelector('ash-command-palette');
      palette.setProps({ options: [
        { label: 'Open', value: 'one', group: 'Files' },
        { label: 'Locked', value: 'locked', group: 'Files', disabled: true },
        { label: 'Open', value: 'two', group: 'Tools', keywords: ['['] },
      ] });
      window.selections = [];
      document.addEventListener('command-select', event => window.selections.push(event.detail));
      palette.addEventListener('query-change', event => window.query = event.detail);
    });
    const field = page.getByRole('combobox', { name: 'Search commands' });
    await field.focus();
    assert.equal(await page.getByRole('group').count(), 2);
    await page.getByRole('option', { name: 'Locked' }).click({ force: true });
    await page.keyboard.press('ArrowDown');
    assert.equal(await field.getAttribute('aria-activedescendant'),
      await page.getByRole('group', { name: 'Tools' }).getByRole('option').getAttribute('id'));
    await field.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
    assert.deepEqual(await page.evaluate(() => window.selections), []);
    await page.keyboard.press('Enter');
    assert.deepEqual(await page.evaluate(() => window.selections), ['two']);
    await page.keyboard.type('missing');
    assert.equal(await page.getByRole('status').textContent(), 'No matching commands');
    await page.keyboard.press('Enter');
    await field.fill('[');
    assert.equal(await page.evaluate(() => window.query), '[');
    await page.keyboard.press('Escape');
    assert.equal(await field.getAttribute('aria-expanded'), 'false');
    assert.equal(await field.evaluate(el => document.activeElement === el), true);
    await page.keyboard.press('ArrowUp');
    await page.getByRole('option').click();
    await page.getByRole('button').focus();
    await page.keyboard.press('ArrowDown');
    assert.equal(await field.getAttribute('aria-expanded'), 'false');
    await page.locator('ash-command-palette').evaluate(el => el.setProps({ disabled: true }));
    assert.equal(await field.isDisabled(), true);
    assert.deepEqual(await page.evaluate(() => window.selections), ['two', 'two']);
  } finally {
    await browser.close();
  }
});

test('published Web build: forms, composition, attributes and modal keyboard behavior', async () => {
  const browser = await chromium.launch(process.env.ASHARYU_BROWSER_CHANNEL ? { channel: process.env.ASHARYU_BROWSER_CHANNEL } : {});
  try {
    const page = await browser.newPage();
    await page.setContent('<button id="outside">Open</button><div id="root"></div>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    await page.evaluate(() => {
      document.querySelector('#root').innerHTML = '<ash-input value="00123" clearable aria-label="Account number"></ash-input><ash-textarea default-value="draft" rows="3" maxlength="16" aria-label="Notes"></ash-textarea><ash-select default-value="two"></ash-select><ash-modal title="Sample dialog"><button>First</button><button>Last</button></ash-modal>';
      document.querySelector('ash-select').setProps({ options: [{label:'One', value:'one'}, {label:'Two', value:'two'}] });
      const input = document.querySelector('ash-input');
      window.inputEvents = [];
      input.addEventListener('input', event => window.inputEvents.push(event.detail));
    });
    const input = page.locator('ash-input input');
    assert.equal(await input.inputValue(), '00123');
    assert.equal(await input.getAttribute('aria-label'), 'Account number');
    await input.focus();
    await page.evaluate(() => window.initialInput = document.querySelector('ash-input input'));
    await page.keyboard.press('End');
    await page.keyboard.type('ABC');
    assert.equal(await input.inputValue(), '00123ABC');
    assert.equal(await page.evaluate(() => document.activeElement === window.initialInput), true, 'typing retains the real focused DOM input');
    assert.deepEqual(await page.evaluate(() => window.inputEvents), ['00123A', '00123AB', '00123ABC']);
    await page.evaluate(() => {
      const el = document.querySelector('ash-input input');
      el.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, composed: true }));
      document.querySelector('ash-input').setAttribute('placeholder', 'updated');
      if (el !== document.querySelector('ash-input input')) throw new Error('Input was replaced mid-composition');
      el.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, composed: true }));
    });
    assert.equal(await input.getAttribute('placeholder'), 'updated');
    assert.equal(await input.inputValue(), '00123ABC');
    await page.locator('ash-input button').click();
    assert.equal(await input.inputValue(), '');
    assert.equal(await page.evaluate(() => document.activeElement === document.querySelector('ash-input input')), true);
    assert.equal(await page.locator('ash-textarea textarea').inputValue(), 'draft');
    assert.equal(await page.locator('ash-textarea textarea').getAttribute('maxlength'), '16');
    await page.locator('ash-textarea textarea').fill('hello');
    assert.equal(await page.locator('ash-textarea textarea').inputValue(), 'hello');
    assert.equal(await page.locator('ash-select select').inputValue(), 'two');
    await page.locator('ash-select select').selectOption('one');
    assert.equal(await page.locator('ash-select select').inputValue(), 'one');
    await page.locator('#outside').focus();
    await page.evaluate(() => {
      const host = document.querySelector('ash-modal');
      host.addEventListener('close', () => host.setAttribute('is-open', 'false'));
      host.setAttribute('is-open', 'true');
    });
    const dialog = page.getByRole('dialog', { name: 'Sample dialog' });
    assert.equal(await dialog.count(), 1);
    assert.equal(await dialog.isVisible(), true);
    assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden');
    await page.getByRole('button', {name: 'Last'}).focus();
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), 'Close modal');
    await page.keyboard.press('Escape');
    assert.equal(await dialog.count(), 0);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'outside');
    assert.equal(await page.evaluate(() => document.body.style.overflow), '');
  } finally {
    await browser.close();
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const path = relative => fileURLToPath(new URL(relative, import.meta.url));

test('built NotificationList keeps host control, literal text and keyed keyboard focus', async () => {
  const channel = process.env.ASHARYU_BROWSER_CHANNEL;
  const browser = await chromium.launch(channel ? { channel } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 640 } });
    await page.setContent('<main><button>Outside</button><ash-notification-list></ash-notification-list></main>');
    await page.addStyleTag({ path: path('../../design-token/dist/index.css') });
    await page.addStyleTag({ path: path('../dist/asharyu-design-web.css') });
    await page.addScriptTag({ path: path('../dist/index.umd.js') });
    const host = page.locator('ash-notification-list');
    await host.evaluate(el => {
      window.eventsSeen = [];
      window.rows = [
        { id: 'a"]', title: '<b>Proof</b>', read: true, body: '<img src=x>', time: '09:00', category: 'Print',
          action: { id: 'note', label: '<i>Note</i>' }, dismissible: true },
        { id: 'b', title: 'Reply', read: false, dismissible: true },
        { id: 'c', title: 'Paper', body: 'a'.repeat(150), read: false },
      ];
      el.setProps({ label: 'Studio', items: rows, filter: 'all' });
      for (const name of ['filter-change', 'read-change', 'dismiss', 'action']) {
        document.addEventListener(name, event => {
          eventsSeen.push([name, event.detail, event.composed]);
          if (!window.accept) return;
          const change = event.detail;
          if (name === 'filter-change') el.setProps({ filter: change });
          if (name === 'read-change') {
            rows = rows.map(row => row.id === change.id ? { ...row, read: change.read } : row);
            el.setProps({ items: rows });
          }
          if (name === 'dismiss') {
            rows = rows.filter(row => row.id !== change);
            el.setProps({ items: rows });
          }
        });
      }
    });
    const list = page.getByRole('list', { name: 'Studio' });
    const button = name => host.getByRole('button', { name, exact: true });
    const focused = async name => assert.equal(await button(name).evaluate(el => el === document.activeElement), true, name);
    const press = key => page.keyboard.press(key);
    assert.equal(await list.getByRole('listitem').count(), 3);
    assert.equal(await host.locator('b,img,i,a,[aria-live],[role=status],[role=alert]').count(), 0);
    assert.match(await list.innerText(), /Read · Print · 09:00/);
    assert.match(await list.innerText(), /<img src=x>/);
    assert.equal(await list.getByRole('button').count(), 6);

    for (const theme of ['light', 'dark']) {
      const ratio = await host.evaluate((el, theme) => {
        document.querySelector('main').dataset.theme = theme;
        const root = el.firstElementChild;
        const luminance = color => color.match(/\d+/g).slice(0, 3).reduce((sum, n, i) => {
          const c = Number(n) / 255;
          return sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
        }, 0);
        const background = getComputedStyle(root).backgroundColor;
        return Math.min(...[root, ...el.querySelectorAll('button, li, p, strong')].map(node => {
          const style = getComputedStyle(node);
          const fg = luminance(style.color);
          const bg = luminance(style.backgroundColor === 'rgba(0, 0, 0, 0)' ? background : style.backgroundColor);
          return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
        }));
      }, theme);
      assert.ok(ratio >= 4.5, theme);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }

    const outside = page.getByText('Outside');
    await outside.focus();
    await press('Tab');
    await focused('All');
    await press('Tab');
    await press('Space');
    await press('Tab');
    await press('Enter');
    await press('Tab');
    await press('Space');
    await press('Tab');
    await press('Enter');
    assert.deepEqual(await page.evaluate(() => eventsSeen), [
      ['filter-change', 'unread', true], ['read-change', { id: 'a"]', read: false }, true],
      ['action', { id: 'a"]', actionId: 'note' }, true], ['dismiss', 'a"]', true],
    ]);
    assert.equal(await button('All').getAttribute('aria-pressed'), 'true');
    assert.equal(await list.getByRole('listitem').count(), 3);
    assert.match(await host.innerText(), /Unread · 2/);
    await focused('Dismiss · <b>Proof</b>');
    await host.evaluate(el => el.setProps({ items: rows = [...rows].reverse() }));
    await focused('Dismiss · <b>Proof</b>');
    await host.evaluate(el => el.setProps({ filter: 'unread' }));
    await focused('Dismiss · Reply');
    await page.evaluate(() => { window.accept = true; });
    await press('Enter');
    await focused('Mark as read · Paper');
    await press('Space');
    await focused('Unread');
    assert.match(await host.innerText(), /No unread notifications/);
    assert.match(await host.innerText(), /Unread · 0/);
    await button('All').click();
    await focused('All');
    await button('Mark as unread · Paper').click();
    await focused('Mark as read · Paper');
    await outside.focus();
    await host.evaluate(el => el.setProps({ items: [...rows].reverse() }));
    assert.ok(await outside.evaluate(el => el === document.activeElement));
    await host.evaluate(el => el.setProps({ items: [rows[0], rows[0]] }));
    assert.equal(await host.innerText(), 'Invalid notification data');
    assert.equal(await host.getByRole('button').count(), 0);
  } finally {
    await browser.close();
  }
});

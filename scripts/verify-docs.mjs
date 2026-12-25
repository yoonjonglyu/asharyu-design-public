import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(new URL('../packages/web/package.json', import.meta.url))('playwright');
const dist = fileURLToPath(new URL('../packages/docs/dist/', import.meta.url));
const shots = process.argv.includes('--screenshots') && mkdtempSync(join(tmpdir(), 'asharyu-docs-'));
const browser = await chromium.launch({ channel: process.env.ASHARYU_BROWSER_CHANNEL });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(8000);
  const origin = 'http://localhost';
  // Serve the production SPA entirely from disk. Block remote resources.
  let external = 0;
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) { external++; return route.abort(); }
    const file = route.request().isNavigationRequest() ? 'index.html' : url.pathname.slice(1);
    if (!/^[\w./-]+$/.test(file) || file.includes('..')) return route.abort();
    return route.fulfill({ path: join(dist, file) });
  });
  let errors = 0;
  let checked = 0;
  page.on('pageerror', () => errors++);
  const routes = ['/', '/docs', '/docs/integration', '/docs/input', '/docs/avatar', '/docs/modal'];
  for (const theme of ['light', 'dark']) {
    if (page.url() === 'about:blank') await page.goto(origin);
    await page.evaluate(value => localStorage.setItem('asharyu-theme', value), theme);
    for (const width of [1440, 768, 390]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of routes) {
        await page.goto(origin + route);
        await page.locator('main h1, main h2').first().waitFor();
        await page.waitForFunction(value => document.documentElement.dataset.theme === value, theme);
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.ok(overflow <= 0, `${route} ${theme} ${width} overflows by ${overflow}`);
        const clipped = await page.locator('main h1, main h2').evaluateAll(headings =>
          headings.filter(h => h.scrollWidth > h.clientWidth + 1).length);
        assert.equal(clipped, 0, `${route} ${theme} ${width} clipped heading`);
        if (route === '/docs/avatar') {
          const art = page.locator('main img');
          assert.equal(await art.count(), 2);
          await art.first().scrollIntoViewIfNeeded();
          assert.deepEqual(await art.evaluateAll(async images => {
            await Promise.all(images.map(image => image.decode()));
            return images.map(image => image.naturalWidth && image.getAttribute('src'));
          }), ['/ridge.svg', '/reeds.svg']);
          assert.equal(await page.locator('link[rel="icon"]').getAttribute('href'), '/ink.svg');
        }
        if (shots) await page.screenshot({ path: join(shots, `${route.split('/').pop() || 'home'}-${theme}-${width}.png`), animations: 'disabled' });
        if (route === '/docs/input') {
          const inputs = page.locator('main input.ash-input-field');
          assert.equal(await inputs.count(), 8);
          assert.ok(await inputs.evaluateAll(fields => fields.every(field => field.labels.length > 0)));
          for (const index of [0, 1]) {
            const input = inputs.nth(index);
            await input.focus();
            await input.pressSequentially('00123');
            assert.equal(await input.inputValue(), '00123');
            assert.ok(await input.evaluate(el => el === document.activeElement));
          }
          await inputs.first().focus();
          await page.keyboard.press('Tab');
          assert.ok(await page.locator('main button.ash-input-clear-btn').first().evaluate(el => el === document.activeElement));
          await page.keyboard.press('Enter');
          assert.ok(await inputs.first().evaluate(el => el === document.activeElement));
          assert.equal(await inputs.first().inputValue(), '');
        }
        checked++;
      }
      const opener = page.locator('main button.ash-btn').first();
      const buttons = page.locator('main button.ash-btn');
      const measureContrast = () => buttons.evaluateAll(buttons => {
        const luminance = rgb => {
          const [r, g, b] = rgb.match(/\d+/g).map(n => Number(n) / 255)
            .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        return buttons.map(button => {
          const style = getComputedStyle(button);
          const fg = luminance(style.color);
          const bg = luminance(style.backgroundColor);
          return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
        });
      });
      await page.mouse.move(0, 0);
      const assertContrast = async state => {
        const contrast = await measureContrast();
        assert.equal(contrast.length, 2);
        assert.ok(Math.min(...contrast) >= 4.5, `Modal button contrast ${theme} ${width} ${state}: ${contrast}`);
      };
      await assertContrast('resting');
      for (const button of await buttons.all()) {
        await button.hover();
        await assertContrast('hover');
      }
      await page.mouse.move(0, 0);
      await opener.focus();
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      await page.waitForFunction(() => document.activeElement.closest('[role="dialog"]'));
      await page.keyboard.press('Shift+Tab');
      assert.ok(await dialog.evaluate(el => el.contains(document.activeElement)));
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'detached' });
      await page.waitForFunction(el => document.activeElement === el, await opener.elementHandle());
      console.log(theme, width, 'modal keyboard passed');
    }
  }
  assert.equal(external, 0, 'Unexpected remote requests');
  assert.equal(checked, 36);
  assert.equal(errors, 0, 'Uncaught browser errors');
  console.log(browser.version(), checked, 'page checks passed');
  if (shots) console.log(shots);
} finally {
  await browser.close();
}

import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(
  new URL('../packages/web/package.json', import.meta.url)
)('playwright');
const dist = fileURLToPath(new URL('../packages/docs/dist/', import.meta.url));
const browser = await chromium.launch({
  channel: process.env.ASHARYU_BROWSER_CHANNEL || 'msedge',
  headless: true,
});
const external = [],
  missing = [],
  errors = [];
try {
  const page = await browser.newPage({
    deviceScaleFactor: 0.55,
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 900 },
  });

  const origin = 'http://localhost';
  await page.route('**/*', async (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== origin) {
      external.push(u.href);
      return route.abort();
    }
    const name = route.request().isNavigationRequest()
      ? 'index.html'
      : decodeURIComponent(u.pathname.slice(1));
    if (!/^[\w./-]+$/.test(name) || name.includes('..')) return route.abort();
    const path = join(dist, name);
    if (!existsSync(path)) {
      missing.push(name);
      return route.abort();
    }
    return route.fulfill({ path });
  });
  page.on('pageerror', (e) => errors.push(e.message));

  page.setDefaultTimeout(8000);
  const routes = [
    '/docs/checkbox',
    '/docs/badge',
    '/docs/modal',
    '/blocks/',
    '/ai-command/',
    '/docs/button',
  ];
  let count = 0;
  for (const mode of ['light', 'dark'])
    for (const width of [1440, 768, 390]) {
      const route = routes[count],
        lang = ['ko', 'ja', 'zh-TW', 'en'][count % 4],
        brand = [
          'celadon',
          'najeon',
          'maehwa',
          'lotus',
          'moonlit-ink',
          'dancheong',
        ][count++];
      await page.goto(origin + '/');
      await page.evaluate(
        ({ lang, brand, mode }) => {
          localStorage.setItem('asharyu-lang', lang);
          localStorage.setItem('asharyu-theme', mode);
          localStorage.setItem('asharyu-material', brand);
        },
        { lang, brand, mode }
      );
      await page.setViewportSize({ width, height: 950 });
      await page.goto(origin + route);
      await page.locator('#main-content .product-nav').waitFor();
      await page
        .locator(
          [
            '.ash-checkbox-input',
            '.ash-badge',
            '.ash-btn',
            '.gallery-canvas section',
            '.command-hero',
            '.ash-btn',
          ][count - 1]
        )
        .first()
        .waitFor({ state: 'attached' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: join(
          process.env.TEMP,
          'Asharyu-doc-' + width + '-' + mode + '.png'
        ),
        animations: 'disabled',
      });
      const state = await page.evaluate(() => [
        document.documentElement.dataset.theme,
        document.documentElement.dataset.appearance,
        document.documentElement.scrollWidth,
        document.documentElement.lang,
      ]);
      console.log(route, lang, width, state);
      assert.deepEqual(state, [mode, brand, width, lang]);
      if (route === '/docs/modal') {
        const open = page.locator('#main-content .ash-btn').first();
        await open.focus();
        await page.keyboard.press('Enter');
        const dialog = page.locator('.ash-modal-container').first();
        await dialog.waitFor();
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
      }
    }
  assert.deepEqual(errors, []);
  assert.deepEqual(missing, []);
} finally {
  await browser.close();
}

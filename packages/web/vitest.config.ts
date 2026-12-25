import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

const driver = playwright({ launchOptions: { channel: process.env.ASHARYU_BROWSER_CHANNEL } });

export default defineConfig({
  plugins: [storybookTest({ configDir: import.meta.dirname + '/.storybook' })],
  test: {
    name: 'storybook',
    browser: {
      instances: [{ browser: 'chromium' }],
      provider: driver,
      headless: true,
      enabled: true,
    },
  },
});

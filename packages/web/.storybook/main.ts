import type { StorybookConfig } from '@storybook/html-vite';
import { fileURLToPath } from 'node:url';
import { domTransform } from '../jsx-config';

const config: StorybookConfig = {
  framework: '@storybook/html-vite',
  stories: ['../lib/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  viteFinal(vite) {
    const runtime = fileURLToPath(new URL('../jsx-runtime.js', import.meta.url));
    return {
      ...vite,
      oxc: { ...vite.oxc, ...domTransform },
      resolve: {
        ...vite.resolve,
        alias: { ...vite.resolve?.alias, 'jsx-runtime': runtime, 'isa-util': 'isa-util/format' },
      },
    };
  },
};

export default config;

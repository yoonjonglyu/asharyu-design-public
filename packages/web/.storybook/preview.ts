import type { Preview } from '@storybook/html-vite';
import 'asharyu-design-token/index.css';

const preview: Preview = {
  parameters: { layout: 'centered', a11y: { test: 'todo' } },
  decorators: [
    (render, { globals }) => {
      const background = globals.backgrounds?.value;
      const dark = background === 'dark' || background === '#0c0c0c';
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      return render();
    },
  ],
};

export default preview;

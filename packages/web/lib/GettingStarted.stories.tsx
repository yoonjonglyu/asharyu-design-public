import type { Meta, StoryObj } from '@storybook/html-vite';

const meta: Meta = {
  title: 'Asharyu/Getting started',
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  render: () => {
    const section = document.createElement('section');
    section.style.maxWidth = '680px';
    const heading = document.createElement('h1');
    heading.textContent = 'Use the published Asharyu packages';
    const description = document.createElement('p');
    description.textContent = 'Choose Web Components or React. Both install design tokens 2.1.3 automatically. Load token CSS and one component stylesheet at your app entry.';
    section.append(heading, description);
    const examples = [
      ['Web 1.0.1', "npm install asharyu-design-web@1.0.1\n\n// Vite entry (main.js)\nimport 'asharyu-design-token/index.css';\nimport 'asharyu-design-web/styles.css';\nimport 'asharyu-design-web';\n\n// HTML: <ash-button variant=\"primary\">Save</ash-button>"],
      ['React 1.0.1 (React and ReactDOM 18 or 19)', "npm install asharyu-design-react@1.0.1 react@19 react-dom@19\n\nimport 'asharyu-design-token/index.css';\nimport 'asharyu-design-react/styles.css';\nimport { Button } from 'asharyu-design-react';\n\nexport function App() { return <Button>Save</Button>; }"],
    ];
    for (const [title, code] of examples) {
      const label = document.createElement('h2');
      label.textContent = title;
      const pre = document.createElement('pre');
      pre.style.overflowX = 'auto';
      pre.textContent = code;
      section.append(label, pre);
    }
    const link = document.createElement('a');
    link.href = 'https://github.com/yoonjonglyu/asharyu-design-public';
    link.textContent = 'Public source and release instructions';
    section.append(link);
    return section;
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
export const Installation: Story = {};

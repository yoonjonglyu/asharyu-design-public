// Keep Storybook, its Vitest project and the library on the same DOM factory.
export const domTransform = {
  jsx: { runtime: 'classic', pragma: 'h', pragmaFrag: 'Fragment' },
  jsxInject: "import { h, Fragment } from 'jsx-runtime';",
} as const;

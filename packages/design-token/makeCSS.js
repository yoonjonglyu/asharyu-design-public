import * as fs from 'fs/promises';
import * as path from 'path';

import { readManifest } from './tokenManifest.js';

const manifest = await readManifest();
const line = (entry, value) => `  ${entry.css}: ${value};\n`;
const cssVariables = manifest.entries.map(e => line(e, e.role ? e.light : e.value)).join('');
const active = theme => manifest.entries.filter(e => e.role).map(e => line(e, e[theme])).join('');
const themeLogic = {
    defaultTheme: `\n  /* ☯️ Active Semantic Tokens (Default: Light) */\n${active('light')}`,
    overrides: `
/* 🌙 Yin (Dark) Mode Overrides */
[data-theme='dark'],
[data-theme='yin'] {
${active('dark')}}`,
};

const createCSSFile = async () => {
  const outputPath = path.resolve(`./dist/index.css`);

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(
    outputPath,
    `:root {\n${cssVariables}${themeLogic.defaultTheme}}\n${themeLogic.overrides}`,
    'utf-8',
  );

  return outputPath;
};
const createTypesFile = async () => {
  const outputPath = path.resolve(`./dist/index.css.d.ts`);
  const content = `declare const styles: { [key: string]: string };
export default styles;`;

  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, content, 'utf-8');
};
await createCSSFile();
await createTypesFile();

console.log('make success');

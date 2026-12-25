import * as fs from 'fs/promises';
import * as path from 'path';

import Token, { normalizeKey } from './dist/index.js';

const PREFIX = 'asharyu';

/**
 * 토큰 객체를 순회하며 CSS 변수 문자열을 생성합니다.
 * 시맨틱 테마 계층(light/dark)은 활성 토큰 생성을 위해 제외합니다.
 */
const flattenToCSS = (obj, path = [PREFIX]) => {
  let css = '';
  for (const [key, value] of Object.entries(obj)) {
    // semantic 내부의 light/dark는 별도의 테마 스왑 로직에서 처리하므로 여기서는 건너뜁니다.
    if (path.includes('semantic') && (key === 'light' || key === 'dark'))
      continue;

    const currentPath = [...path, normalizeKey(key)];

    if (typeof value === 'object' && value !== null) {
      if (key === 'schema') {
        css += flattenToCSS(value, path);
      } else {
        css += flattenToCSS(value, currentPath);
      }
    } else {
      const variableName = currentPath.join('-');
      css += `  --${variableName}: ${value};\n`;
    }
  }
  return css;
};

/**
 * 시맨틱 토큰을 기반으로 '활성 토큰'과 '테마 전환' 로직을 생성합니다.
 * 목(Action), 화(Danger) 등의 기운이 음양 전환 시 자동으로 상생/상극의 조화를 이룹니다.
 */
const generateThemeLogic = (token) => {
  const { light, dark } = token.color.semantic;

  const generateTokens = (themeObj, prefixPath = []) => {
    let lines = '';
    for (const [key, value] of Object.entries(themeObj)) {
      const currentKey = normalizeKey(key);
      if (typeof value === 'object' && value !== null) {
        lines += generateTokens(value, [...prefixPath, currentKey]);
      } else {
        const varName = [PREFIX, ...prefixPath, currentKey].join('-');
        lines += `  --${varName}: ${value};\n`;
      }
    }
    return lines;
  };

  // JS tokens 객체 구조와 일치시키기 위해 'color-semantic' 경로 추가
  const activeLight = generateTokens(light, ['color', 'semantic']);
  const activeDark = generateTokens(dark, ['color', 'semantic']);

  return {
    defaultTheme: `\n  /* ☯️ Active Semantic Tokens (Default: Light) */\n${activeLight}`,
    overrides: `
/* 🌙 Yin (Dark) Mode Overrides */
[data-theme='dark'],
[data-theme='yin'] {
${activeDark}}`,
  };
};

const createCSSFile = async () => {
  const outputPath = path.resolve(`./dist/index.css`);
  const cssVariables = flattenToCSS(Token);
  const themeLogic = generateThemeLogic(Token);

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

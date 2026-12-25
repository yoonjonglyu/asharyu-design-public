import { colorValue } from './color/colorValue';
import { semanticValue } from './color/semanticValue';
import {
  rawFontSizeRem,
  semanticFontSize,
  fontFamily,
  fontWeight,
  lineHeight,
  letterSpacing,
} from './font';
import { motion } from './motion';
import { stroke } from './stroke';
import { interaction } from './interaction';
import { spacing } from './spacing';
import { radius } from './radius';
import { elevation } from './elevation';
import { zIndex } from './zIndex';

const semanticActiveAndThemes = Object.freeze({
  ...semanticValue.light,
  light: semanticValue.light,
  dark: semanticValue.dark,
});

const color = Object.freeze({
  raw: colorValue,
  semantic: semanticActiveAndThemes,
});
export { colorValue, semanticValue };
export type { ThemeTokens, SemanticValueProps } from './color/semanticValue';

const font = Object.freeze({
  rawRem: rawFontSizeRem,
  semantic: semanticFontSize,
  family: fontFamily,
  weight: fontWeight,
  lineHeight,
  letterSpacing,
});
export {
  rawFontSizeRem,
  semanticFontSize,
  fontFamily,
  fontWeight,
  lineHeight,
  letterSpacing,
};
export { spacing, radius, elevation, zIndex, motion, stroke, interaction };

const AsharyuDesignToken = {
  color,
  font,
  spacing,
  radius,
  elevation,
  zIndex,
  motion,
  stroke,
  interaction,
};

/**
 * '검의 예리함'을 담아 키값을 Kebab-case로 변환합니다.
 * $ 접두사 제거 및 Camel/PascalCase를 Kebab-case로 변환
 */
export const normalizeKey = (key: string) =>
  key
    .replace(/^\$/, '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();

/**
 * CSS-in-JS 스타일 브릿지: 토큰 객체 구조를 CSS 변수 참조(var(--asharyu-...))로 변환합니다.
 * '검의 예리함'을 담아 CamelCase를 정확한 Kebab-case로 치환하며, 계층 구조를 유지합니다.
 */
const createBridge = <T extends object>(obj: T, path: string[] = ['asharyu']): T => {
  const bridge = {} as any;

  for (const [key, value] of Object.entries(obj)) {
    const normalizedKey = normalizeKey(key);

    if (typeof value === 'object' && value !== null) {
      bridge[key] = createBridge(value, [...path, normalizedKey]);
    } else {
      bridge[key] = `var(--${[...path, normalizedKey].join('-')})`;
    }
  }
  return bridge;
};

/**
 * 'tokens' 객체는 Asharyu 디자인 토큰의 구조를 그대로 가지지만, 값은 CSS 변수 참조 문자열입니다.
 * 예: tokens.color.semantic.text -> "var(--asharyu-color-semantic-text)"
 *     tokens.color.semantic.action.primary -> "var(--asharyu-color-semantic-action-primary)"
 *     tokens.spacing.void -> "var(--asharyu-spacing-void)"
 *     tokens.elevation.damMuk -> "var(--asharyu-elevation-dam-muk)"
 */
export const tokens = createBridge(AsharyuDesignToken) as typeof AsharyuDesignToken;

/**
 * 기운생동(氣韻生動)한 스타일 작성을 돕는 Tagged Template Literal입니다.
 */
export const css = (strings: TemplateStringsArray, ...values: any[]): string => {
  return strings.reduce((acc, str, i) => acc + str + (values[i] ?? ''), '');
};

export default AsharyuDesignToken;

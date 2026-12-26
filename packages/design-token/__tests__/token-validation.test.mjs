import test from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { execFileSync } from 'node:child_process';

import AsharyuDesignToken, { tokens, normalizeKey } from '../dist/index.js';

// --- WCAG 2.1 Luminance & Contrast Calculation ---
function hexToRgb(hex) {
  const cleanHex = hex.replace('#', '');
  const bigint = parseInt(cleanHex, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
}

function relativeLuminance({ r, g, b }) {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function contrastRatio(hex1, hex2) {
  const lum1 = relativeLuminance(hexToRgb(hex1));
  const lum2 = relativeLuminance(hexToRgb(hex2));
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

test('1. Token Structure & New Tokens Existence', () => {
  // Spacing & Void
  assert.ok(AsharyuDesignToken.spacing, 'spacing token exists');
  assert.equal(AsharyuDesignToken.spacing.void, '1.5rem');
  assert.equal(AsharyuDesignToken.spacing.base, '1rem');
  assert.equal(AsharyuDesignToken.spacing.compact, '0.25rem');

  // Radius
  assert.ok(AsharyuDesignToken.radius, 'radius token exists');
  assert.equal(AsharyuDesignToken.radius.sharp, '0px');
  assert.equal(AsharyuDesignToken.radius.gentle, '0.5rem');
  assert.equal(AsharyuDesignToken.radius.full, '9999px');

  // Elevation (Nong-dam)
  assert.ok(AsharyuDesignToken.elevation, 'elevation token exists');
  assert.ok(AsharyuDesignToken.elevation.damMuk.includes('var(--asharyu-color-semantic-bleed'));
  assert.ok(AsharyuDesignToken.elevation.nongMuk.includes('var(--asharyu-color-semantic-bleed'));

  // Z-Index
  assert.ok(AsharyuDesignToken.zIndex, 'zIndex token exists');
  assert.equal(AsharyuDesignToken.zIndex.modal, '600');
  assert.equal(AsharyuDesignToken.zIndex.tooltip, '900');

  // Typography
  assert.ok(AsharyuDesignToken.font.family, 'font.family exists');
  assert.ok(AsharyuDesignToken.font.family.serif.includes('Gowun Batang'));
  assert.ok(AsharyuDesignToken.font.family.sans.includes('Pretendard'));
  assert.equal(AsharyuDesignToken.font.weight.regular, '400');
  assert.equal(AsharyuDesignToken.font.lineHeight.normal, '1.5');
  assert.equal(AsharyuDesignToken.font.letterSpacing.normal, '0em');
});

test('2. CSS-in-JS Tokens Bridge (var(--asharyu-*))', () => {
  assert.equal(tokens.spacing.void, 'var(--asharyu-spacing-void)');
  assert.equal(tokens.spacing.base, 'var(--asharyu-spacing-base)');
  assert.equal(tokens.radius.sharp, 'var(--asharyu-radius-sharp)');
  assert.equal(tokens.radius.gentle, 'var(--asharyu-radius-gentle)');
  assert.equal(tokens.elevation.damMuk, 'var(--asharyu-elevation-dam-muk)');
  assert.equal(tokens.elevation.nongMuk, 'var(--asharyu-elevation-nong-muk)');
  assert.equal(tokens.zIndex.modal, 'var(--asharyu-z-index-modal)');
  assert.equal(tokens.font.weight.regular, 'var(--asharyu-font-weight-regular)');
  assert.equal(tokens.font.family.serif, 'var(--asharyu-font-family-serif)');
  assert.equal(tokens.color.semantic.text, 'var(--asharyu-color-semantic-text)');
});

test('3. WCAG 2.1 Contrast Ratio Verification (Light & Dark)', () => {
  const { light, dark } = AsharyuDesignToken.color.semantic;

  // 3-1. Light mode text vs background (Target: WCAG AAA >= 7.0:1)
  const lightTextContrast = contrastRatio(light.text, light.background);
  assert.ok(
    lightTextContrast >= 7.0,
    `Light text contrast ${lightTextContrast.toFixed(2)}:1 must meet WCAG AAA (>= 7.0)`,
  );

  // 3-2. Dark mode text vs background (Target: WCAG AAA >= 7.0:1)
  const darkTextContrast = contrastRatio(dark.text, dark.background);
  assert.ok(
    darkTextContrast >= 7.0,
    `Dark text contrast ${darkTextContrast.toFixed(2)}:1 must meet WCAG AAA (>= 7.0)`,
  );

  // 3-3. Sharp stroke/border vs background (Target: WCAG AA Graphical >= 3.0:1)
  const lightStrokeContrast = contrastRatio(light.stroke, light.background);
  assert.ok(
    lightStrokeContrast >= 3.0,
    `Light stroke contrast ${lightStrokeContrast.toFixed(2)}:1 must meet WCAG AA (>= 3.0)`,
  );

  const darkStrokeContrast = contrastRatio(dark.stroke, dark.background);
  assert.ok(
    darkStrokeContrast >= 3.0,
    `Dark stroke contrast ${darkStrokeContrast.toFixed(2)}:1 must meet WCAG AA (>= 3.0)`,
  );

  // 3-4. Action sharp color vs background for readability
  const lightActionSharpContrast = contrastRatio(light.action.sharp, light.background);
  assert.ok(
    lightActionSharpContrast >= 4.5,
    `Light action.sharp contrast ${lightActionSharpContrast.toFixed(2)}:1 must meet WCAG AA (>= 4.5)`,
  );

  const darkActionSharpContrast = contrastRatio(dark.action.sharp, dark.background);
  assert.ok(
    darkActionSharpContrast >= 4.5,
    `Dark action.sharp contrast ${darkActionSharpContrast.toFixed(2)}:1 must meet WCAG AA (>= 4.5)`,
  );
});

test('4. Generated CSS File Verification (dist/index.css)', async () => {
  const cssContent = await fs.readFile(path.resolve('./dist/index.css'), 'utf-8');

  // Check new CSS variables
  assert.ok(cssContent.includes('--asharyu-spacing-void: 1.5rem;'));
  assert.ok(cssContent.includes('--asharyu-radius-sharp: 0px;'));
  assert.ok(cssContent.includes('--asharyu-elevation-dam-muk:'));
  assert.ok(cssContent.includes('--asharyu-z-index-modal: 600;'));
  assert.ok(cssContent.includes('--asharyu-font-family-serif:'));
  assert.ok(cssContent.includes('--asharyu-font-weight-regular: 400;'));

  // Check dark theme override selectors
  assert.ok(cssContent.includes("[data-theme='dark']"));
  assert.ok(cssContent.includes("[data-theme='yin']"));
});

test('5. Generated Figma Tokens Verification (tokens.json & figma-variables.json)', async () => {
  const tokensJsonRaw = await fs.readFile(path.resolve('./dist/tokens.json'), 'utf-8');
  const tokensJson = JSON.parse(tokensJsonRaw);

  // W3C DTCG / Tokens Studio checks
  assert.deepEqual(tokensJson.$metadata.tokenSetOrder, ['global', 'light', 'dark']);
  assert.equal(tokensJson.global.spacing.void.$value, '24px');
  assert.equal(tokensJson.global.spacing.void.$type, 'spacing');
  assert.equal(tokensJson.global.radius.sharp.$value, '0px');
  assert.equal(tokensJson.global.radius.gentle.$value, '8px');
  assert.equal(tokensJson.global.stroke.weight.sharp.$value, '0.5px');
  assert.ok(tokensJson.global.elevation.damMuk.$value.length >= 2);
  assert.equal(tokensJson.light.color.semantic.background.$value.toUpperCase(), '#FDFAF4');
  assert.equal(tokensJson.dark.color.semantic.background.$value.toUpperCase(), '#0C0C0C');

  // Figma Variables JSON checks
  const figmaVariablesRaw = await fs.readFile(path.resolve('./dist/figma-variables.json'), 'utf-8');
  const figmaVariables = JSON.parse(figmaVariablesRaw);
  assert.ok(figmaVariables.collections.length >= 3);
});

test('6. AI Agent Skill & Rules Package Distribution Verification', async () => {
  // 1. Root SKILL.md verification
  const skillMdContent = await fs.readFile(path.resolve('./SKILL.md'), 'utf-8');
  assert.ok(skillMdContent.includes('name: asharyu-design-system'), 'SKILL.md must have frontmatter name');
  assert.ok(skillMdContent.includes('description:'), 'SKILL.md must have frontmatter description');

  // 2. References verification
  const tokensRef = await fs.readFile(path.resolve('./references/tokens.md'), 'utf-8');
  assert.ok(tokensRef.includes('--asharyu-spacing-void'), 'references/tokens.md must contain core tokens');
  const componentsRef = await fs.readFile(path.resolve('./references/components.md'), 'utf-8');
  assert.ok(componentsRef.includes('Card, Typography'), 'component guide must reference real reusable component APIs');
  assert.ok(componentsRef.includes('asharyu-design-token/index.css'), 'component guide must load token CSS');
  assert.ok(componentsRef.includes('asharyu-design-react/styles.css'), 'component guide must document the shared React stylesheet');
  assert.ok(skillMdContent.includes('Mode C workflow'), 'SKILL.md must include complete page workflow');
  const recipes = await fs.readFile(path.resolve('./references/page-recipes.md'), 'utf8');
  for (const recipe of ['Documentation', 'Dashboard', 'Form / settings', 'Landing', '1440', '768', '390']) {
    assert.ok(recipes.includes(recipe), 'Missing page recipe or viewport: ' + recipe);
  }
  const exampleHtml = await fs.readFile(path.resolve('./references/examples/index.html'), 'utf8');
  for (const route of ['docs', 'dashboard', 'form', 'landing']) {
    assert.ok(exampleHtml.includes('data-page="' + route + '"'), 'Missing runnable page: ' + route);
  }
  const exampleJs = await fs.readFile(path.resolve('./references/examples/main.js'), 'utf8');
  assert.ok(exampleJs.includes('asharyu-design-token/index.css'));
  assert.ok(exampleJs.includes('hashchange'), 'Runnable pages must support navigation');
  const exampleCss = await fs.readFile(path.resolve('./references/examples/style.css'), 'utf8');
  assert.ok(exampleCss.includes('prefers-reduced-motion'));

  // 3. Full skills directory verification
  const fullSkillMd = await fs.readFile(path.resolve('./skills/asharyu-design-system/SKILL.md'), 'utf-8');
  assert.ok(fullSkillMd.includes('name: asharyu-design-system'), 'skills/asharyu-design-system/SKILL.md exists');

  // 4. Agent rules verification
  const rulesContent = await fs.readFile(path.resolve('./rules/asharyu-design-system.md'), 'utf-8');
  assert.ok(rulesContent.includes('Mode C'), 'rules file exists');

  // 5. Portable .skill bundle verification
  const skillBundleStat = await fs.stat(path.resolve('./asharyu-design-system.skill'));
  assert.ok(skillBundleStat.size > 1000, 'asharyu-design-system.skill must be a non-empty bundle');
  // Check exact artifacts against the source, including canonical archive bytes
  // and all referenced token names. Failure is fatal; no writes in this check.
  assert.match(execFileSync(process.execPath, ['syncSkill.js', '--check'], { encoding: 'utf8' }), /Verified \d+ source files/);

  // 6. package.json version verification
  const pkgJsonRaw = await fs.readFile(path.resolve('./package.json'), 'utf-8');
  const pkgJson = JSON.parse(pkgJsonRaw);
  assert.equal(pkgJson.version, '2.1.3', 'Package version must be 2.1.3');
  assert.ok(pkgJson.files.includes('SKILL.md'));
  assert.ok(pkgJson.files.includes('asharyu-design-system.skill'));
  assert.ok(pkgJson.files.includes('skills'));
  assert.ok(pkgJson.files.includes('references'));
  assert.ok(pkgJson.files.includes('rules'));
});

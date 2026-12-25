import Token, { normalizeKey } from './dist/index.js';
import { readFile, writeFile } from 'node:fs/promises';

const intents = {
  background: ['Main page canvas', 'Do not use as a state indicator.'],
  text: ['Default readable text', 'Do not substitute a raw palette color for body text.'],
  stroke: ['Expressive ink outlines', 'Do not substitute for all subtle dividers.'],
  scale: ['Neutral hierarchy and intensity', 'Do not encode action or danger by neutrality alone.'],
  action: ['Primary actions, selected or interactive states', 'Do not use for destructive actions.'],
  danger: ['Errors, destructive actions, urgent warnings', 'Do not use for ordinary primary actions.'],
  surface: ['Container backgrounds and visual hierarchy', 'Do not use as the sole state indicator.'],
  border: ['Separators and control boundaries', 'Do not assume every level has sufficient text contrast.'],
  info: ['Informational feedback', 'Do not use for errors or destructive actions.'],
  'status.success': ['Successful outcome', 'Do not use for errors.'],
  'status.alertHover': ['Hover feedback for alert actions', 'Do not use for unrelated neutral hover states.'],
  'status.actionFocus': ['Focus feedback for actions', 'Do not suppress keyboard focus.'],
  'status.subSurface': ['Secondary or nested surfaces', 'Do not use as the primary page canvas.'],
  'status.infoActive': ['Active informational feedback', 'Do not use for destructive actions.'],
  bleed: ['Ink shadow and atmospheric effects', 'Do not use as foreground text or solid control fill.'],
};

function leaves(value, visit, path = [], cssPath = []) {
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      leaves(child, visit, [...path, key], key === 'schema' ? cssPath : [...cssPath, normalizeKey(key)]);
    }
  } else visit(value, path, '--asharyu-' + cssPath.join('-'));
}

const lookup = (obj, path) => path.reduce((o, key) => o?.[key], obj);
export function createManifest(source = Token) {
  const entries = [];
  const names = new Set();
  const light = source.color.semantic.light;
  const dark = source.color.semantic.dark;
  leaves(source, (value, path, css) => {
    const semantic = path[0] === 'color' && path[1] === 'semantic';
    if (semantic && ['light', 'dark'].includes(path[2])) return;
    if (names.has(css)) throw new Error('Duplicate CSS token: ' + css);
    names.add(css);
    if (!semantic) return entries.push({ path, css, value });
    const relative = path.slice(2);
    const role = relative[0] === 'status' ? relative.slice(0, 2).join('.') : relative[0];
    const intent = intents[role];
    const darkValue = lookup(dark, relative);
    if (!intent || value !== lookup(light, relative) || typeof darkValue !== typeof value)
      throw new Error('Invalid semantic token: ' + path.join('.'));
    entries.push({ path, css, role, use: intent[0], avoid: intent[1], light: value, dark: darkValue });
  });
  for (const theme of [light, dark]) {
    let count = 0;
    leaves(theme, () => count++);
    if (count !== entries.filter(entry => entry.role).length) throw new Error('Semantic theme keys differ');
  }
  return { version: 1, defaultTheme: 'light', remBasePx: 16, entries };
}
export function renderAgentReference(manifest) {
  return ['# Semantic Token Contract', '', 'Generated from the TypeScript token source; edit the source or role guidance, not this file.', '',
    'Choose the role first, then an intensity level. Check contrast and provide non-color feedback where needed. CSS variables automatically follow the theme.', '',
    '| CSS variable | Light | Dark | Use | Avoid |', '| --- | --- | --- | --- | --- |',
    ...manifest.entries.filter(e => e.role).map(e => `| \`${e.css}\` | \`${e.light}\` | \`${e.dark}\` | ${e.use} | ${e.avoid} |`), '',
  ].join('\n');
}
export function asToken(manifest) {
  const result = { color: { semantic: { light: {}, dark: {} } } };
  const put = (obj, path, value) => {
    const parent = path.slice(0, -1).reduce((o, key) => o[key] ??= {}, obj);
    parent[path.at(-1)] = value;
  };
  for (const e of manifest.entries) {
    put(result, e.path, e.role ? e.light : e.value);
    if (e.role) for (const theme of ['light','dark']) put(result.color.semantic[theme], e.path.slice(2), e[theme]);
  }
  return result;
}
export async function readManifest() {
  return JSON.parse(await readFile(new URL('./dist/token-manifest.json', import.meta.url), 'utf8'));
}
export async function writeManifest() {
  await writeFile(new URL('./dist/token-manifest.json', import.meta.url), JSON.stringify(createManifest(), null, 2) + '\n');
}

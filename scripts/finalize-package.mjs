import { cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const kind = process.argv[2];
if (!['web', 'react'].includes(kind)) throw new Error('Expected web or react');
const root = path.resolve('dist');

// Both Vite builds inline isa-util. Keep its license with the distributed code.
cpSync(path.resolve('node_modules/isa-util/LICENSE'), path.join(root, 'isa-util.LICENSE.txt'));

// Retain the legacy no-import JSX types inside the source build only: the public
// declarations must not augment React's or Vue's global JSX namespace.
if (kind === 'web') {
  writeFileSync(path.join(root, 'jsx-types.d.ts'), [
    'export type Children = any;',
    'export type Component<P = {}> = (props: P) => any;',
    ''
  ].join('\n'));
} else {
  cpSync(path.resolve('../web/dist/asharyu-design-web.css'), path.join(root, 'asharyu-design-web.css'));
}
writeFileSync(path.join(root, 'styles.d.ts'), 'export {};\n');

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
);
const declarations = walk(root).filter(file => file.endsWith('.d.ts'));
for (const file of declarations) {
  const source = readFileSync(file, 'utf8')
    // Vite extracts CSS into the public styles.css entry; private stylesheet
    // side-effect imports in declarations would reference files not shipped.
    .replace(/^\s*import\s+['"][^'"]+\.css['"];?\s*$/gm, '')
    .replace(/\r?\n\/\/# sourceMappingURL=.*?(?:\r?\n|$)/g, '\n');
  const make = (cjs) => {
    const extension = cjs ? '.cjs' : '.js';
    const jsxs = kind === 'web' && /\bJSX\.(?:Children|Child|Component)\b/.test(source);
    const jsxPath = path.relative(path.dirname(file), path.join(root,'jsx-types')).replaceAll('\\','/');
    const jsxImport = jsxPath.startsWith('.') ? jsxPath : './' + jsxPath;
    return source
      .replace(/((?:from\s+|import\s*(?:\(\s*)?)['"])(\.\.?\/[^'"]+)(['"])/g, (_match, start, specifier, end) => {
        if (/\.(css|json)$/.test(specifier)) return start + specifier + end;
        const stem = specifier.replace(/\.[mc]?js$/, '');
        const target = path.resolve(path.dirname(file), stem);
        const declaration = target + '.d.ts';
        const index = path.join(target, 'index.d.ts');
        if (existsSync(declaration)) return start + stem + extension + end;
        if (existsSync(index)) return start + stem + '/index' + extension + end;
        throw new Error(`Unresolved declaration import ${specifier} in ${file}`);
      })
      .replace(/\bJSX\.(Children|Child|Component)\b/g, (_match, type) =>
        jsxs ? `import('${jsxImport}${extension}').${type === 'Child' ? 'Children' : type}` : _match);
  };
  writeFileSync(file, make(false));
  writeFileSync(file.replace(/\.d\.ts$/, '.d.cts'), make(true));
}

for (const name of ['index.d.ts', 'index.d.cts', 'index.cjs', 'asharyu-design-web.css']) {
  const file = path.join(root, name);
  if (!existsSync(file) || statSync(file).size === 0) throw new Error(`Missing package artifact: ${file}`);
}

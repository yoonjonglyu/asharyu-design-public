import {cp,mkdir,readFile,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const at = p => fileURLToPath(new URL(p, import.meta.url));
await mkdir(at('./dist/material-assets/'), {recursive:true});
await cp(at('./src/material-assets/'), at('./dist/material-assets/'), {recursive:true});
let css = await readFile(at('./src/materials.css'), 'utf8');
// A custom-property URL may be resolved by the consuming CSS chunk, and
// different bundlers choose different public paths. Embed only the
// local, original small decorative vectors for a portable theme CSS file.
for (const name of ['porcelain.svg','shellwork.svg','night-crossing.svg','najeon-inlay.svg','dancheong.svg','maehwa.svg','lotus.svg']) {
  const source = await readFile(at('./src/material-assets/'+name));
  const data = 'data:image/svg+xml;base64,'+source.toString('base64');
  css = css.replaceAll('url("./material-assets/'+name+'")', 'url("'+data+'")');
}
if (css.includes('url("./material-assets/')) throw new Error('Unembedded material asset');
await writeFile(at('./dist/themes.css'),css,'utf8');

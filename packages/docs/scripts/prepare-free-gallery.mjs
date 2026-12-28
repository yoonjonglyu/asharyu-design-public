import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { installFreeBlocks } from '../../../scripts/free-blocks.mjs';

// The preview is compiled from the exact public installable files. No Pro
// source, runtime evaluation or network-dependent module loading is permitted.
const output = fileURLToPath(new URL('../src/features/freeGallery/generated/', import.meta.url));
const temporary = mkdtempSync(join(tmpdir(), 'asharyu-free-gallery-'));
try {
  installFreeBlocks(temporary, ['asharyu-design-token@2.1.3','asharyu-design-web@1.0.1','asharyu-design-react@1.0.1']);
  mkdirSync(output, {recursive:true});
  for (const file of readdirSync(temporary)) {
    writeFileSync(join(output,file), readFileSync(join(temporary,file)));
  }
} finally {
  for (const file of readdirSync(temporary)) unlinkSync(join(temporary,file));
  rmdirSync(temporary);
}

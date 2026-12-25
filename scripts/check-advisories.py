"""Compare pnpm v9 packages locally against a downloaded OSV npm/all.zip."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import zipfile

database = Path(sys.argv[1])
entries = Path('pnpm-lock.yaml').read_text(encoding='utf8').split('\npackages:\n')[1].split('\nsnapshots:\n')[0]
versions = {}
for key in re.findall(r'^  (\S.*?):$', entries, re.M):
    name, version = key.strip("'").rsplit('@', 1)
    versions.setdefault(name, []).append(version)
assert len(versions) > 0 and 'lerna' not in versions and 'tar' not in versions
print('database sha256', hashlib.sha256(database.read_bytes()).hexdigest(), flush=True)
records = []
with zipfile.ZipFile(database) as source:
    for entry in source.namelist():
        if not entry.endswith('.json'):
            continue
        item = json.loads(source.read(entry))
        if item.get('withdrawn'):
            continue
        for target in item.get('affected', []):
            package = target.get('package', {})
            name = package.get('name')
            if package.get('ecosystem') == 'npm' and name in versions:
                records.append([item['id'], name, target.get('ranges', []), target.get('versions', [])])
print('versions', sum(map(len, versions.values())), 'matching package records', len(records), flush=True)
semver = next(Path('node_modules/.pnpm').glob('semver@7.*/node_modules/semver'))
script = """
const semver = require(process.argv[1]);
const [versions, records] = JSON.parse(require('node:fs').readFileSync(0));
const findings = new Set(), unknown = new Set();
for (const list of Object.values(versions)) for (const v of list) {
  if (!semver.valid(v)) throw Error('Unparsed version');
}
for (const [id, name, ranges, listed] of records) {
  for (const v of versions[name]) {
    const key = [id, name, v].join(' ');
    if (listed.includes(v)) findings.add(key);
    if (!ranges.length && !listed.length) unknown.add(key);
    for (const range of ranges) {
      if (!['SEMVER', 'ECOSYSTEM'].includes(range.type)) { unknown.add(key); continue; }
      let inside = false;
      for (const event of range.events) {
        const [[kind, value]] = Object.entries(event);
        if (kind === 'introduced' && value === '0') { inside = true; continue; }
        if (kind === 'limit' && value === '*') continue;
        if (!semver.valid(value)) { unknown.add(key); continue; }
        if (kind === 'introduced') inside = semver.gte(v, value);
        else if (['fixed', 'limit', 'last_affected'].includes(kind)) {
          if (inside && (kind === 'last_affected' ? semver.lte(v, value) : semver.lt(v, value))) findings.add(key);
          inside = false;
        } else unknown.add(key);
      }
      if (inside) findings.add(key);
    }
  }
}
for (const key of [...findings].sort()) console.log('MATCH', key);
for (const key of [...unknown].sort()) console.log('REVIEW', key);
console.log('matches', findings.size, 'unclassified', unknown.size);
process.exitCode = findings.size || unknown.size ? 1 : 0;
"""
sys.exit(subprocess.run(['node', '-e', script, str(semver.resolve())],
                        input=json.dumps([versions, records]).encode()).returncode)

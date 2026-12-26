"""Read two local pnpm packs in memory. Do not extract archive paths."""
from hashlib import sha256
import json
from pathlib import Path
import re
import runpy
import sys
import tarfile

guard = runpy.run_path('scripts/scan-history.py')
metadata = re.compile(rb'(?i)(?:[a-z]:[\\/]+(?:users|withc|documents|projects)|/(?:home|users|mnt|tmp)/'
                      rb'|[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|data:image|sourceMappingURL=|\.vercel/|\.npmrc)')
allowed = re.compile(r'package/(?:LICENSE|README\.md|package\.json|dist/(?:index(?:\.es|\.umd)?\.[cm]?js|'
                     r'asharyu-design-web\.css|isa-util\.LICENSE\.txt|(?:[\w-]+/)*[\w.-]+\.d\.c?ts))')


def require(condition):
    if not condition:
        raise SystemExit('Archive validation failed')


def check(directory, component, count):
    name = 'asharyu-design-' + component
    candidate, = directory.glob(name + '-1.0.1.tgz')
    digest = sha256(candidate.read_bytes()).hexdigest()
    entries = {}
    with tarfile.open(candidate, 'r:gz') as archive:
        for member in archive:
            require(member.isfile() and allowed.fullmatch(member.name) and member.size < 16_000_000)
            require(member.name not in entries and '..' not in member.name)
            data = archive.extractfile(member).read()
            require(b'\0' not in data and not metadata.search(data))
            guard['scan_blob'](digest.encode(), data)
            entries[member.name] = data
    require(not guard['counts']['hits'] and len(entries) == count)
    pkg = json.loads(entries['package/package.json'])
    require(pkg['name'] == name and pkg['version'] == '1.0.1')
    require(pkg['repository']['url'] == 'git+https://github.com/yoonjonglyu/asharyu-design-public.git')
    require(not {'author', 'gitHead', 'contributors'} & pkg.keys())
    source = Path('packages') / ('web' if component == 'web' else 'react-components')
    require(entries['package/LICENSE'] == (source / 'LICENSE').read_bytes())
    require(entries['package/dist/isa-util.LICENSE.txt'] == (source / 'node_modules/isa-util/LICENSE').read_bytes())
    print(component, len(entries), digest, 'patterns', guard['counts']['hits'])
    return digest


require(len(sys.argv) >= 2)
pairs = [(check(Path(d), 'web', 150), check(Path(d), 'react', 71)) for d in sys.argv[1:]]
require(len(set(pairs)) == 1)

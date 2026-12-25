"""Local Git object scan. Never print source lines, match text or ref names."""
import collections
import io
import re
import subprocess
import sys
import zipfile

RULES = {
    "PRIVATE_KEY": rb"-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----",
    "GITHUB": rb"(?:gh[pousr]_|github_pat_)[a-zA-Z0-9_]{30,}",
    "GITLAB": rb"glpat-[\w-]{16,}",
    "NPM": rb"npm_[A-Za-z0-9]{30,}",
    "AWS": rb"(?:AKIA|ASIA)[A-Z0-9]{16}",
    "GOOGLE": rb"AIza[\w-]{35}|ya29\.[\w-]{20,}",
    "SLACK": rb"xox[baprs]-[\w-]{12,}|hooks\.slack\.com/services/\w+/\w+/\w+",
    "SERVICE_KEY": rb"(?:sk-|(?:sk|rk)_(?:test|live)_|SG\.|vercel_)[\w.-]{18,}",
    "JWT": rb"eyJ[\w-]{8,}\.eyJ[\w-]{8,}\.[\w-]{8,}",
    "AUTH": rb"(?i)\b(?:bearer|basic)\s+[\w+/=.-]{16,}",
    "URL": rb"(?i)\b(?:https?|postgres(?:ql)?|mysql|redis|mongodb(?:\+srv)?)://[^\s/@:]{1,128}:[^\s/@]{4,}@",
    "ASSIGNMENT": rb"""(?i)(?:password|passwd|access[_-]?key|api[_-]?key|secret|token|_auth|client[_-]?secret)["']?\s*[:=]\s*["']?(?!asharyu-design-token['"]|(?:workspace|link|file|specifier|version|resolution|dependencies|integrity):)[\w+./=-]{8,}""",
}
patterns = {key: re.compile(value) for key, value in RULES.items()}
counts = collections.Counter(hits=0)


def git(*args):
    return subprocess.check_output(["git", "--no-replace-objects", *args], stderr=subprocess.DEVNULL)


def scan(oid, data):
    for key, pattern in patterns.items():
        hits = sum(1 for _ in pattern.finditer(data))
        if hits:
            print(oid.decode(), key, hits)
            counts["hits"] += hits


def scan_blob(oid, data, depth=0):
    scan(oid, data)
    if data.startswith(b"PK\x03\x04"):
        counts["zip"] += 1
        with zipfile.ZipFile(io.BytesIO(data)) as archive:
            for entry in archive.infolist():
                counts["expanded"] += entry.file_size
                if depth >= 3 or counts["expanded"] > 64 * 1024 * 1024:
                    raise ValueError()
                counts["members"] += 1
                scan(oid, entry.filename.encode())
                scan_blob(oid, archive.read(entry), depth + 1)
    elif b"\0" in data:
        counts["binary"] += 1
        scan(oid, data.replace(b"\0", b""))


def main():
    if git("rev-parse", "--is-shallow-repository").strip() != b"false":
        raise ValueError()
    for ref in git("for-each-ref", "--format=%(objectname) %(refname)").splitlines():
        oid, name = ref.split(b" ", 1)
        scan(oid, name)
        counts["refs"] += 1
    objects = git("rev-list", "--all", "--objects", "--no-object-names").splitlines()
    with subprocess.Popen(["git", "--no-replace-objects", "cat-file", "--batch"],
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL) as proc:
        for oid in objects:
            proc.stdin.write(oid + b"\n")
            proc.stdin.flush()
            actual, kind, size = proc.stdout.readline().split()
            if oid != actual or int(size) > 64 * 1024 * 1024:
                raise ValueError()
            data = proc.stdout.read(int(size))
            if len(data) != int(size) or proc.stdout.read(1) != b"\n":
                raise ValueError()
            counts[kind.decode()] += 1
            if kind == b"blob":
                scan_blob(oid, data)
            else:
                scan(oid, data)
        proc.stdin.close()
        if proc.wait():
            raise ValueError()
    print("rules", len(RULES), *[f"{k} {v}" for k, v in sorted(counts.items())])
    return int(counts["hits"] > 0)


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:
        sys.exit("SCAN_INCOMPLETE 1")

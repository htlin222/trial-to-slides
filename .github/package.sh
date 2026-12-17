#!/usr/bin/env bash
# Package the skill from committed files only. Usage: package.sh <output.skill>
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"; OUT="$(realpath -m "${1:-trial-to-slides.skill}")"; W="$(mktemp -d)"; rm -f "$OUT"
git archive --prefix=trial-to-slides/ HEAD SKILL.md assets references scripts | tar -x -C "$W"
python3 - "$W/trial-to-slides/SKILL.md" <<'P'
import re,sys
m=re.match(r'---\n(.*?)\n---\n',open(sys.argv[1],encoding='utf-8').read(),re.S) or sys.exit('SKILL.md has no frontmatter')
f=dict(l.split(': ',1) for l in m[1].splitlines())
if f.get('name')!='trial-to-slides': sys.exit('wrong skill name')
d=f.get('description','')
if not 0<len(d)<=1024 or re.search(r'[<>]',d): sys.exit('description must be 1 to 1024 characters without angle brackets')
P
python3 - "$W/trial-to-slides" <<'P'
import pathlib,re,sys
r=pathlib.Path(sys.argv[1]);have={p.name for p in r.rglob('*') if p.is_file()}
bad=[f'{m.relative_to(r)}: {n}' for m in r.rglob('*.md') for n in sorted(set(re.findall(r'[\w-]+\.(?:py|sh|js)\b',m.read_text(encoding='utf-8')))) if n not in have]
if bad: sys.exit('Scripts named in the instructions but not in the package:\n'+'\n'.join(bad))
P
(cd "$W" && zip -qrXD "$OUT" trial-to-slides); rm -rf "$W"; unzip -l "$OUT" | tail -1

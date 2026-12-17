#!/usr/bin/env bash
# Build the example deck from a packaged .skill in every theme. Usage: test.sh <file.skill>
set -euo pipefail
S="$(realpath "$1")"; W="$(mktemp -d)"; unzip -q "$S" -d "$W"; K="$W/trial-to-slides/scripts"
bash -n "$K/render.sh" "$K/fonts.sh"; python3 -m py_compile "$K"/*.py
for t in $(node "$K/themes.js" | awk '{print $1}'); do
  cp -r "$W/trial-to-slides/assets/example" "$W/$t"; cd "$W/$t"
  JP="$K/" node build.js --theme "$t" 2>warnings.txt; if [ -s warnings.txt ]; then cat warnings.txt; exit 1; fi
  python3 - <<'P'
import glob,re,zipfile
import xml.dom.minidom as x
z=zipfile.ZipFile(glob.glob('*.pptx')[0])
for n in z.namelist():
    if n.endswith(('.xml','.rels')): x.parseString(z.read(n))
s=[n for n in z.namelist() if re.match(r'ppt/slides/slide\d+\.xml$',n)]
assert len(s)==22,f'{len(s)} slides'
P
  echo "ok $t"
done
cd "$W/mono"; JP="$K/" node build.js --theme jco --font "Lora"; unzip -p ./*-jco.pptx ppt/theme/theme1.xml | grep -q 'typeface="Lora"'; echo "ok --font"

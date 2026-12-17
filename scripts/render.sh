#!/usr/bin/env bash
# Build deck, validate, export transparent PNGs, and make contact sheets. Run in the folder that holds build.js.
# Usage: render.sh [--theme mono|bw|nejm|jama|lancet|jco] [--font "Name"] [--office-fonts]
set -euo pipefail
S="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; TH=mono; FN=""; A=("$@")
for i in "${!A[@]}"; do case "${A[$i]}" in --theme) TH="${A[$((i+1))]:-mono}";; --theme=*) TH="${A[$i]#--theme=}";; --font) FN="${A[$((i+1))]:-}";; --font=*) FN="${A[$i]#--font=}";; esac; done
T2S_FONT="$FN" bash "$S/fonts.sh" "$TH" || echo "fonts not installed: the preview will use substitutes"
node build.js "$@"
F=$(ls -t *.pptx | head -1); B="${F%.pptx}"
P=""; for d in /mnt/skills/public/pptx "$HOME"/.claude/skills/pptx "$HOME"/.claude/skills/synced/*/pptx; do [ -f "$d/scripts/office/validate.py" ] && P="$d" && break; done
if [ -n "$P" ]; then python3 "$P/scripts/office/validate.py" "$F"; python3 "$P/scripts/office/soffice.py" --headless --convert-to pdf "$F" >/dev/null
else echo "pptx skill not found: file check skipped"; soffice --headless --convert-to pdf "$F" >/dev/null; fi
rm -rf png s-*.jpg grid*.png; mkdir png; pdftoppm -jpeg -r 100 "$B.pdf" s
for f in svg/*.svg; do rsvg-convert -w 1920 -h 1080 "$f" -o "png/$(basename "${f%.svg}").png"; done
rm -f "$B-figures-png.zip"; (cd png && zip -q "../$B-figures-png.zip" ./*.png)
python3 - <<'P2'
from PIL import Image;import glob
f=sorted(glob.glob('s-*.jpg'))
for k in range(0,len(f),4):
    im=[Image.open(p) for p in f[k:k+4]];w,h=im[0].size;o=Image.new('RGB',(2*w+10,2*h+10),'white')
    for i,m in enumerate(im):o.paste(m,((i%2)*(w+10),(i//2)*(h+10)))
    o.save(f'grid{k//4}.png')
print(len(f),'slides; look at every grid*.png before sending')
P2
echo "deck: $F   figures: $B-figures-png.zip"

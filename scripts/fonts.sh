#!/usr/bin/env bash
# Install the Google Fonts that a theme uses, as static files (Regular, Bold, Italic, Bold Italic) that PowerPoint and LibreOffice can read.
# Usage: fonts.sh <theme> [target folder]. Set T2S_FONT to install that Google Font instead. Needs git, python3 and fonttools. All fonts used are under the SIL Open Font License.
set -euo pipefail
S="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; T="${1:-mono}"; OUT="${2:-}"
case "$(uname)" in Darwin) D="$HOME/Library/Fonts";; *) D="${XDG_DATA_HOME:-$HOME/.local/share}/fonts";; esac
[ -n "$OUT" ] && D="$OUT"; mkdir -p "$D"
{ if [ -n "${T2S_FONT:-}" ]; then echo "$T2S_FONT"; else node "$S/themes.js" fonts "$T"; fi; } | while IFS= read -r F; do
 [ "$F" = Arial ] && continue
 N="$(echo "$F" | tr -d ' ')"; [ -f "$D/$N-Regular.ttf" ] && continue
 [ -z "$OUT" ] && command -v fc-list >/dev/null && fc-list ":family=$F" | grep -q "$N-Regular" && continue
 W="$(mktemp -d)"; L="$(echo "$N" | tr 'A-Z' 'a-z')"
 git clone -q --depth 1 --filter=blob:none --sparse https://github.com/google/fonts "$W/g" && git -C "$W/g" sparse-checkout set "ofl/$L" "apache/$L" 2>/dev/null
 P="$(ls -d "$W/g/ofl/$L" "$W/g/apache/$L" 2>/dev/null | head -1 || true)"; [ -n "$P" ] || { echo "not on Google Fonts: $F" >&2; exit 1; }
 python3 -c 'import fontTools' 2>/dev/null || pip install -q --break-system-packages fonttools
 python3 "$S/static_fonts.py" "$P" "$F" "$D"; rm -rf "$W"; echo "installed $F in $D"
done
command -v fc-cache >/dev/null && fc-cache -f "$D" || true

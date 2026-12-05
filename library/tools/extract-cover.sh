#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "用法: $0 <book.pdf> <slug> [page=1]" >&2
  exit 1
fi

PDF="$1"
SLUG="$2"
PAGE="${3:-1}"

command -v pdftoppm >/dev/null 2>&1 || { echo "缺少 pdftoppm（Poppler）。macOS: brew install poppler" >&2; exit 1; }
command -v magick >/dev/null 2>&1 || { echo "缺少 ImageMagick 的 magick 命令。macOS: brew install imagemagick" >&2; exit 1; }

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/assets/covers/$SLUG.webp"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

pdftoppm -f "$PAGE" -l "$PAGE" -scale-to 1200 -png -singlefile "$PDF" "$TMP/cover"
magick "$TMP/cover.png" -colorspace sRGB -resize '900x1350>' -strip -quality 84 "$OUT"

echo "封面已生成: $OUT"

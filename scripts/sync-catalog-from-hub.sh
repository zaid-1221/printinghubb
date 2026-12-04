#!/usr/bin/env bash
# Copy product images from the Printing Hub repo into public/catalog/.
# Vercel cannot follow local symlinks (build error: copy into subdirectory of itself).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${PRINTING_HUB_ROOT:-$(dirname "$ROOT")/printinghub}/public/catalog"
DEST="$ROOT/public/catalog"

if [[ ! -d "$SRC" ]]; then
  echo "sync-catalog-from-hub: source not found: $SRC" >&2
  echo "Set PRINTING_HUB_ROOT to the printinghub clone, or ensure public/catalog is committed." >&2
  exit 1
fi

if [[ -L "$DEST" ]]; then
  rm -f "$DEST"
fi

mkdir -p "$DEST"
rsync -a --delete "$SRC/" "$DEST/"
echo "sync-catalog-from-hub: synced $(du -sh "$DEST" | cut -f1) -> $DEST"
#!/usr/bin/env bash
# Build the installable packages. Modes: web, extension, android, electron, all.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
MODE="${1:-all}"
mkdir -p artifacts

build_web() {
  npm run build:export
}

build_extension() {
  node scripts/render-icons.mjs
  rm -f artifacts/KnowledgeUniverse-chrome-1.0.0.zip
  (cd packaging/extension && zip -qr "../../artifacts/KnowledgeUniverse-chrome-1.0.0.zip" . -x '.*')
  echo "package: extension zip written"
}

build_android() {
  if [ ! -f out/index.html ]; then build_web; fi
  bash scripts/build-android.sh
}

build_electron() {
  if [ ! -f out/index.html ]; then build_web; fi
  node scripts/package-electron.mjs
}

case "$MODE" in
  web)
    build_web
    ;;
  extension)
    build_extension
    ;;
  android)
    build_android
    ;;
  electron)
    build_electron
    ;;
  all)
    node scripts/render-icons.mjs
    if [ ! -f out/index.html ]; then build_web; fi
    build_extension
    build_android
    build_electron
    node scripts/write-downloads.mjs
    build_web
    node scripts/write-downloads.mjs
    ;;
  *)
    echo "usage: scripts/package.sh [web|extension|android|electron|all]" >&2
    exit 2
    ;;
esac

echo "package: done ($MODE)"

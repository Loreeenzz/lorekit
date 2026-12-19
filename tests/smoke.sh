#!/bin/sh
# Packs Lorekit exactly as GitHub would install it, installs the tarball into a
# tiny Astro app, and builds it. Fails if an export, file or import path is broken.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SMOKE="$ROOT/tests/smoke"
cd "$ROOT"
rm -f "$SMOKE"/*.tgz
TARBALL="$(npm pack --silent --pack-destination "$SMOKE")"
cd "$SMOKE"
rm -rf node_modules dist package-lock.json
npm install --no-audit --no-fund --silent "./$TARBALL" astro@7.4.13
npx astro build --silent
grep -q "lk-button" dist/index.html
grep -rq "\-\-lk-page" dist/_astro/ && echo "Smoke test passed: package installs, imports and builds."

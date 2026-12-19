#!/bin/sh
# Runs the Lorekit check script on every example project and builds the Astro example.
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
for dir in "$ROOT"/examples/*/; do
  echo "→ $(basename "$dir")"
  node "$ROOT/skills/lorekit/scripts/check.mjs" "$dir"
done
node "$ROOT/skills/lorekit/scripts/check.mjs" "$ROOT/docs/src/pages/systems"
cd "$ROOT/examples/astro"
npm install --no-audit --no-fund --silent
npx astro build --silent
echo "Examples passed: no raw values, Astro example builds."

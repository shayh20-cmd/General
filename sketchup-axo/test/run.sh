#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf test/out
node test/ui.test.js & a=$!
node test/ui.test.js persp & b=$!
wait $a; wait $b

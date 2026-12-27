#!/usr/bin/env bash
# Bundles the page and packs dist/axo_diagrams.rbz (an .rbz is a zip).
set -euo pipefail
cd "$(dirname "$0")"
npx esbuild src/app.js --bundle --minify --format=iife --target=chrome88 --legal-comments=eof --outfile=plugin/axo_diagrams/ui/app.js --log-level=warning
cp src/index.html plugin/axo_diagrams/ui/index.html
mkdir -p dist; rm -f dist/axo_diagrams.rbz
python3 - <<'P'
import os, zipfile
with zipfile.ZipFile('dist/axo_diagrams.rbz', 'w', zipfile.ZIP_DEFLATED) as z:
    for r, _, fs in sorted(os.walk('plugin')):
        for f in sorted(fs):
            p = os.path.join(r, f); z.write(p, os.path.relpath(p, 'plugin'))
P
ls -l dist

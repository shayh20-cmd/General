#!/usr/bin/env bash
# Bundles the page and packs dist/axo_diagrams.rbz (an .rbz is a zip).
set -euo pipefail
cd "$(dirname "$0")"
# The film encoder in the basic instructions that Chromium 64 knows.
npx wasm-opt node_modules/h264-mp4-encoder/dist/scalar.wasm --enable-bulk-memory --enable-sign-ext --enable-nontrapping-float-to-int --enable-mutable-globals --signext-lowering --llvm-memory-copy-fill-lowering --llvm-nontrapping-fptoint-lowering -O3 -o src/h264-plain.wasm
npx esbuild src/app.js --bundle --loader:.wasm=binary --minify --format=iife --target=chrome64 --legal-comments=eof --outfile=plugin/axo_diagrams/ui/app.js --log-level=warning
npx esbuild src/window.js --bundle --minify --format=iife --target=chrome80 --outfile=plugin/axo_diagrams/ui/window.js --log-level=warning
mkdir -p dist
python3 -c "import css;open('plugin/axo_diagrams/ui/index.html','w',encoding='utf-8').write(css.page(open('src/index.html',encoding='utf-8').read()))"
cat node_modules/h264-mp4-encoder/{LICENSE,THIRD_PARTY_LICENSES}.md > plugin/axo_diagrams/ui/h264-mp4-encoder-LICENSE.txt
# The browser demo: the same page and app, with src/demo.js in place of SketchUp.
npx esbuild src/demo.js --bundle --minify --format=iife --target=chrome64 --outfile=dist/demo.tmp.js --log-level=warning
python3 - <<'P'
js = lambda p: '<script>' + open(p, encoding='utf-8').read().replace('</script', '<\\/script') + '</script>'
h = open('plugin/axo_diagrams/ui/index.html', encoding='utf-8').read()
h = h.replace('<title>סכימות אקסונומטריות</title>', '<title>סכימות אקסונומטריות</title><meta name="claude:search" content="Interactive axonometric architecture diagram tool in Hebrew. A person colours volumes, draws arrows and areas, places street names, trees and people on a sample city model, and tunes shadows and line styles. White maquette look, like a SketchUp presentation view."><meta name="viewport" content="width=device-width,initial-scale=1">')
h = h.replace('<script src="app.js"></script>', '''<dialog id="preview"><form method="dialog"><b>תצוגת ייצוא</b><span>קליק ימני על תמונה שומר אותה</span><button>סגירה</button></form><div id="shots"></div></dialog>
<dialog id="styledlg"><form method="dialog"><b>העתיקו את הטקסט והדביקו בצ'אט</b><button>סגירה</button></form><textarea id="styletext" readonly aria-label="הגדרות הסגנון"></textarea></dialog>''' + js('dist/demo.tmp.js') + js('plugin/axo_diagrams/ui/app.js'))
open('dist/demo.html', 'w', encoding='utf-8').write(h)
P
rm dist/demo.tmp.js
rm -f dist/axo_diagrams.rbz
python3 - <<'P'
import os, zipfile
with zipfile.ZipFile('dist/axo_diagrams.rbz', 'w', zipfile.ZIP_DEFLATED) as z:
    for r, _, fs in sorted(os.walk('plugin')):
        for f in sorted(fs):
            p = os.path.join(r, f); z.write(p, os.path.relpath(p, 'plugin'))
P
ls -l dist

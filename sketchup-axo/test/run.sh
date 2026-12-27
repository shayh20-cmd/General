#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf test/out
node test/ui.test.js & a=$!
node test/ui.test.js persp & b=$!
node test/city.js use & c=$!
(node test/city.js size && node test/shapes.test.js) & d=$!
node test/layers.test.js & f=$!
node test/edit.test.js & e=$!
node test/views.test.js & g=$!
node test/views.test.js names & j=$!
(node test/panel.test.js && node test/film.test.js) & h=$!
node test/menu.test.js & i=$!
(node test/units.test.js && node test/film.test.js odd) & l=$!
node test/clean.test.js & m=$!
node test/texture.test.js & o=$!
wait $i; wait $j; wait $l; wait $m; wait $o; wait $h; wait $a; wait $b; wait $c; wait $d; wait $e; wait $f; wait $g

#!/usr/bin/env bash
# Every test opens a browser that draws in software, so only a few run at a time (JOBS).
set -uo pipefail
cd "$(dirname "$0")/.."
rm -rf test/out; mkdir -p test/out
one() { local s=$SECONDS out; if out=$(node $1 2>&1); then echo "$out"; echo "PASS $1 ($((SECONDS - s))s)"; else echo "$out"; echo "FAIL $1"; return 1; fi; }
export -f one
printf '%s\n' "test/ui.test.js persp" "test/ui.test.js" "test/city.js use" "test/film.test.js" "test/film.test.js library" "test/film.test.js odd" "test/film.test.js glass" "test/film.test.js fade" "test/film.test.js styles" "test/film.test.js moves" "test/film.test.js rings" "test/film.test.js extras" "test/film.test.js mp4" "test/film2.test.js angles" "test/film2.test.js panel" "test/film2.test.js back" "test/film2.test.js picture" "test/film2.test.js order" "test/film2.test.js stop" "test/film2.test.js steps" "test/film2.test.js choose" "test/film2.test.js apart" "test/film2.test.js time" "test/film2.test.js copy" "test/film2.test.js part" \
  "test/edit.test.js" "test/layers.test.js" "test/groups.test.js" "test/views.test.js" "test/views.test.js names" "test/look.test.js" "test/legend.test.js" "test/units.test.js" "test/panel.test.js" "test/edges.test.js" "test/menu.test.js" "test/clean.test.js" "test/texture.test.js" "test/shapes.test.js" "test/text.test.js" "test/zoom.test.js" "test/section.test.js" "test/cutgrip.test.js" "test/alts.test.js" "test/paint.test.js" "test/fixes.test.js" "test/land.test.js" "test/bulb.test.js" "test/multi.test.js" "test/topo.test.js" "test/nav.test.js" "test/window.test.js" "test/city.js size" |
  xargs -P "${JOBS:-4}" -I{} bash -c 'one "$1"' _ {}

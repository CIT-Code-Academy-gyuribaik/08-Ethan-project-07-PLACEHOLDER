#!/bin/sh
# tools/shots.sh <area> [steps…]: run the autopilot through an area, then take pictures at those ticks
S=~/.claude/skills/pixelcore; export PX_PORT=8314; a=${1:-village}; shift
node $S/scripts/node-run.mjs main.js --params "demo=1&at=$a" --ticks 14000 --trace ${TR:-400} --fields x,y,step,day,deaths,got,area --until "s.area!='$a'||s.named" 2>&1 | grep -E "^tick|rror"
for t in "$@"; do node $S/scripts/shot.mjs index.html --params "demo=1&at=$a" --out shots/$a$t.png --step $t --hud --strict 2>&1 | grep -iE "exception|fail"; done

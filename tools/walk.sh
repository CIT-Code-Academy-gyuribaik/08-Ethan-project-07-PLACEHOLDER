#!/bin/bash
# tools/walk.sh <area> <max ticks> <trace every> [from]: the autopilot through one place, until it leaves
S=~/.claude/skills/pixelcore; cd "$(dirname "$0")/.."
node $S/scripts/node-run.mjs main.js --params "demo=1&at=$1${4:+&from=$4}" --ticks $2 --timeout 200 --trace $3 --fields area,x,y,deaths,hp,boss,fight,cine,hold --until "s.area!=='$1'" 2>&1 | grep -vE "^\s*$" | cut -c1-150

#!/bin/sh
# tools/play.sh [area…]: the autopilot plays each area; a tick row every TR ticks
S=~/.claude/skills/pixelcore
for a in ${@:-village fields twin fair train roofs mountain valley castle road clockworks oldtown sea unfinished grid desk leak options folders games lockdown testroom course seven}; do echo "== $a"; node $S/scripts/node-run.mjs main.js --params "demo=1&at=$a" --ticks ${MAX:-16000} --trace ${TR:-1000} --fields x,y,step,quest,boss,deaths,got,stuck,cine,area --timeout 120 --until "s.area!='$a'||s.done" 2>&1 | grep -E "^tick|until|rror|at " ; done

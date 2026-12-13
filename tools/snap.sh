#!/bin/sh
# tools/snap.sh <name> <params> <tick>: one picture from the autopilot's run
node ~/.claude/skills/pixelcore/scripts/shot.mjs index.html --params "demo=1&$2" --out shots/$1.png --step $3 --hud --strict 2>&1 | grep -iE "error|fail" | grep -v "0 console errors, 0 exceptions, 0 failed requests, 0 GL errors"

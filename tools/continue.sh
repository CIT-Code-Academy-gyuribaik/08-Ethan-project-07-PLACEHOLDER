#!/bin/bash
# tools/continue.sh: the autopilot goes on from EVERY save point and must reach the next area (not fields 1780: there the grain is behind him, and the autopilot only walks east)
S=~/.claude/skills/pixelcore; cd "$(dirname "$0")/.."
one() { r=$(node $S/scripts/node-run.mjs main.js --params "demo=1&at=$1&from=$2" --ticks 18000 --timeout 150 --until "s.area!='$1'||s.done" --fields x,deaths,boss --trace 18000 2>&1 | grep -E "until|rror|threw" | head -1 | cut -c1-140); case "$r" in *"until true"*) echo "ok   $1 $2 ${r#*tick}";; *) echo "FAIL $1 $2 $r";; esac; }
for a in ${@:-fields twin road clockworks oldtown sea unfinished grid desk leak lockdown}; do for x in $(node --input-type=module -e "import d from './areas/$a.js'; console.log([...d.checks.filter((x) => !('$a' === 'fields' && x === 1780)), ...({road:[6100],sea:[5230]}['$a']??[])].join(' '))"); do one $a $x & while [ $(jobs -r | wc -l) -ge 8 ]; do wait -n 2>/dev/null || sleep .2; done; done; done; wait

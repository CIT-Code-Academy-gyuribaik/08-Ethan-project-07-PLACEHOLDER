# 08-Ethan-project-07-PLACEHOLDER

A story platformer for the browser, in lit pixel art. You are the first quest NPC in a cosy village. You cannot move. Then a patch goes wrong.

About 20 minutes long, with cutscenes, three boss fights, four puzzles and 53 hidden memories. The story is not finished yet. Memories you find are kept when you play again.

## Play

- **Easiest:** download `dist/placeholder.html` and double-click it.
- **From the source:** run `python3 -m http.server` in this folder and open http://localhost:8000 (opening `index.html` directly does not work).

| key | does |
|---|---|
| Arrows / WASD | move, climb ladders |
| Space | jump, next line |
| E | talk, use |
| M | music on / off |
| P / Esc | pause, see which memories are missing |
| R | back to the last save |
| C | continue (title screen) |

## Files

- `areas/` the places, in order: village, fields, twin, sea, road, clockworks, oldtown, unfinished, grid. Level layout, people, lines and cutscenes are here
- `area.js` what every area shares: movement, dialogue, hazards, saving, drawing, the ending
- `boss.js` the Champion and the Bug · `mirror.js` the last fight · `paper.js` the graph-paper drawings of him · `puzzle.js` the four puzzles
- `kit.js` the characters and colours · `story.js` the memories
- `music.js` the songs and the instruments. Hear them all in `dist/music-player.html` (`python3 tools/player.py` rebuilds it)
- `tools/brief.mjs` rebuilds `plans/` after a level changes (needs the pixelcore skill) · `tools/reach.mjs` checks every memory can be reached · `tools/lines.mjs` checks every line fits its box · `tools/play.sh` lets the autopilot play each area · `tools/fuzz.mjs` mashes random keys · `tools/continue.sh` continues from every save point
- `engine/` is [pixelcore](https://github.com/xikhar/pixelcore) by xikhar

Testing: `?demo=1` plays by itself, `?at=clockworks` starts in an area, `&from=4400` starts at a place in it.

## The open world
- `world.js` the 15 hidden rooms, the ways between them, walking back, the moves and the map places
- `moves.js` the flute (Q, giant flowers), wall grip, dash, double jump · `dress.js` how doors, flowers and rooms look
- `node tools/rooms.mjs [room]` proves with the real movement code that every door, memory and move can be reached
- `node tools/ways.mjs` goes through every door with real keys, and checks the moves, the map, save and continue
- `panel.js` the testing panel (T): go anywhere, moves, cheats, bosses. It never saves. `node tools/rooms.mjs --traps` finds places he could get stuck
- `paper.js` + `paper-data.js` the wall drawings: the hero's real pixels (look: `ref/grid-style-2.png`). Changed the hero? Run the two commands at the top of `tools/poses.py`
- `areas/desk.js` (the rest of the white paper, the big cut), `areas/leak.js` (torn world, mobs), `areas/lockdown.js` (machine room, THE FIX, the Bug eats the cursor)
- `fight.js` the cutter (X), hearts, mobs, arenas, things to cut · `stuff.js` pencils, dots, wire signs, torn sky · `fire.js` fires and where they burn (`node tools/fires.mjs` checks them)

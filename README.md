# 08-Ethan-project-07-PLACEHOLDER

A story platformer for the browser, in lit pixel art. It starts as a quiet evening in a cosy village. Say your line, light the lamps, go to bed.

## Play

- **Easiest:** download `dist/placeholder.html` and double-click it.
- **From the source:** run `python3 -m http.server` in this folder and open http://localhost:8000 (opening `index.html` directly does not work).

| key | does |
|---|---|
| Arrows / WASD | move, climb ladders |
| Space | jump, next line |
| E | talk, use |
| M | music on / off |
| R | back to the last save |
| C | continue (title screen) |

## Files

- `areas/` the places: village, road, clockworks, unfinished. Level layout, people and lines are here
- `area.js` what every area shares: movement, dialogue, hazards, saving, drawing, the ending
- `kit.js` the characters and colours · `story.js` the memories and the music
- `tools/brief.mjs` rebuilds `plans/` after a level changes (needs the pixelcore skill) · `tools/reach.mjs` checks every memory can be reached
- `engine/` is [pixelcore](https://github.com/xikhar/pixelcore) by xikhar

Testing: `?demo=1` plays by itself, `?at=clockworks` starts in an area, `&from=4400` starts at a place in it.

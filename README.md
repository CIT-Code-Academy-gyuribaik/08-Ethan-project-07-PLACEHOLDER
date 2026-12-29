# 08-Ethan-project-07-PLACEHOLDER

A story platformer for the browser, in lit pixel art. You are the first quest NPC in a cosy village. You cannot move. Then a patch goes wrong.

Made for about 45 minutes of play (the autopilot, which makes almost no mistakes, needs about 44), with cutscenes, many boss fights, flute parkour and puzzles. The story is not finished yet.

## Play

- **Easiest:** download `dist/placeholder.html` and double-click it.
- **From the source:** run `python3 -m http.server` in this folder and open http://localhost:8000 (opening `index.html` directly does not work).

| key | does |
|---|---|
| Arrows / WASD | move, climb ladders |
| Space | jump, next line |
| E | talk, use |
| M | music on / off |
| P / Esc | pause, see where you have been |
| R | back to the last save |
| C | continue (title screen) |

## Files

- `areas/` the places, in order: village, fields, twin, fair, train, roofs, sea, mountain, valley, castle, road, clockworks, oldtown, unfinished, grid, desk, leak, options, folders, games, lockdown, testroom, seven. Level layout, people, lines and cutscenes are here
- `area.js` what every area shares: movement, dialogue, hazards, saving, drawing, the ending
- `boss.js` the Champion and the Bug · `mirror.js` the last fight · `paper.js` the graph-paper drawings of him · `puzzle.js` the four puzzles
- `areas/editor.js` the very start: CREATE YOUR CHARACTER in the dark; the devs reset him to the default form and name him NPC_07
- `diff.js` difficulty: EASY (5 hearts, slower), NORMAL, HARD (faster, extra traps), NIGHTMARE (2 hearts, fastest, no heart drops); title UP/DOWN or pause LEFT/RIGHT
- `gameover.js` the GAME OVER screen when he runs out of hearts: CONTINUE from the last lamp or go to the TITLE
- `sprite.js` the hero's own sprite (from a screenshot), used by the character editor, NPC_07's big form and the GAME OVER screen
- `areas/course.js` THE TEST COURSE between the test room and NPC_07: parkour + three puzzles (ORDER, TIMED DOOR, LIGHTS)
- `server.js` OPTIONAL: a HIDDEN room (world.js ROOMS.server) behind a wall of the old town at x 5420, past where Pixel stays (no door drawn, one green light blinks; E only right on the spot). Set its version to 0.6.23 and Pixel comes with him everywhere (RUN.pixel, saved; for the "happy ending?" ending). Clues in THE WRONG GAMES: STAR ZAPPER 3 'v?.?.23' under the planet, FLOPPY BAT 'v?.6.??' on pipe 6, BLOCK DROP 'v0.?.??' on block 7, DANCE MACHINE 'NOW PLAYING: PIXEL'S SONG'
- `kit.js` the characters and colours
- `music.js` the songs and the instruments. Hear them all in `dist/music-player.html` (`python3 tools/player.py` rebuilds it)
- `tools/brief.mjs` rebuilds `plans/` after a level changes (needs the pixelcore skill) · `tools/lines.mjs` checks every line fits its box · `tools/play.sh` lets the autopilot play each area · `tools/fuzz.mjs` mashes random keys · `tools/continue.sh` continues from every save point
- `engine/` is [pixelcore](https://github.com/xikhar/pixelcore) by xikhar

Testing: `?demo=1` plays by itself, `?at=clockworks` starts in an area, `&from=4400` starts at a place in it.

## The open world
- `world.js` the 15 hidden rooms, the ways between them, walking back, the moves and the map places
- `moves.js` the flute (Q, giant flowers), wall grip, dash, double jump · `dress.js` how doors, flowers and rooms look
- `node tools/rooms.mjs [room]` proves with the real movement code that every door, fire and move can be reached
- `node tools/ways.mjs` goes through every door with real keys, and checks the moves, the map, save and continue
- `panel.js` the testing panel (T): go anywhere, moves, cheats, bosses. It never saves. `node tools/rooms.mjs --traps` finds places he could get stuck
- `paper.js` + `paper-data.js` the wall drawings: the hero's real pixels (look: `ref/grid-style-2.png`). Changed the hero? Run the two commands at the top of `tools/poses.py`
- `areas/desk.js` (the rest of the white paper, the big cut), `areas/leak.js` (torn world, mobs), `areas/lockdown.js` (machine room, THE FIX, the Bug eats the cursor)
- `fight.js` the cutter (X), hearts, mobs, arenas, things to cut · `stuff.js` pencils, dots, wire signs, torn sky · `fire.js` fires and where they burn (`node tools/fires.mjs` checks them)
- `parkour.js` falling tiles, floating flowers, hanging thorns, pink and blue blocks, and an autopilot that plays them: used by `areas/roofs.js`, `areas/valley.js`, `areas/folders.js`
- `areas/testroom.js` (behind the EXIT: changing rules, testers, the cut characters), `boss3.js` (BOSS_NEW, patched while he fights it), `robot.js` (how the two robots look)
- `areas/seven.js` (behind the test room door: NPC_07 v31, the new quest giver; he follows you, stands on buttons, hides you from the testers, then betrays you at the publish machine), `boss4.js` (the NPC_07 fight: delete boxes, quest marks, pasted crates, phase 2)
- `decor.js` baked furniture (machines, armour, chains, arcade cabinets) and small moving things (leaves, sparks, steam, dust)
- `looks.js` skies, hills, grass, light beams and mist for every place
- `areas/mountain.js` (ice, flower chasm, wind, avalanche, the Snow Giant), `areas/castle.js` (sleepy guards, burning towers, the Dragon, the ride), `areas/games.js` (four wrong games). The giant and the dragon are in `boss2.js` (their looks: `giant.js`, `dragon.js`; the Bug's: `bug.js`; things, fire and effects: `props.js`; every small creature: `critters.js`)
- Flower ladders in the old places: `flowers` + `high` (a fire on top) in an area; check them with `node tools/ladder.mjs "$PWD"`
- `areas/fair.js` (three games, three tickets), `areas/train.js` (signals, tunnels, loose wagons), `areas/options.js` (the devs turn the game's settings: speed, picture, controls, zoom, gravity)

## Desktop app (for Steam)
`desktop/` wraps the one-file game in Electron. The game itself is not changed.
- `cd desktop && npm start`: copy the newest `dist/placeholder.html` in and run it.
- `npm run pack:mac` / `npm run pack:win`: build `desktop/out/PLACEHOLDER-darwin-arm64/PLACEHOLDER.app` and `desktop/out/PLACEHOLDER-win32-x64/PLACEHOLDER.exe`.
- The app opens the game with `?release=1`: no test panel (T), and QUIT GAME in the pause settings. Icon: `node tools/icon.mjs` makes `desktop/icon/` (the hero's sprite); the .icns comes from it with sips + iconutil.
- Always rebuild `dist/` first. F11 or Alt+Enter: full screen. `out/`, `node_modules/` and `game.html` are not committed.

## Settings and controllers
- Pause (P) has a settings list on the right: DIFFICULTY, MUSIC and SOUNDS volume (saved), FULL SCREEN, and QUIT GAME in the desktop app. UP DOWN choose, LEFT RIGHT change.
- Controller (main.js padButtons): A jump, B dash, X cut, Y talk/use, LB flute, RB dash, BACK map, START pause, L3 music, R3 last save. While a controller is used, the key names in prompts turn into buttons (area.js keyNames).
- Test: `?pause=40&opt=N` opens the pause screen at tick 40 with row N picked.

## The menu
`areas/menu.js` is the first screen (its own place, not over the village): night sky, moon, drifting hills, no NPC (the user). CONTINUE (only with a save) · NEW GAME (asks "SURE?" if a save would be lost) · SETTINGS (same list as the pause screen, area.js `sim.opts`) · QUIT GAME (desktop app). NEW GAME goes to the creator, then the village. Game over TITLE and the ending go back here. `?at=village` still opens the village.

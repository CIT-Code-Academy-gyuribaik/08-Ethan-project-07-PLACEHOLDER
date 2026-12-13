# Decisions

- **Deliverable:** game, a side-scrolling story platformer, one continuous walk through four areas. No chapter screens or numbers.
- **Anchor:** none
- **Story order (the user's rule):** the hero must not learn he is a placeholder early. Village = only repetition feels odd. Road = an unseen voice pulls him back, he resists, the script breaks; glitches exist only AFTER that. Clockworks (gears appear here first) = the archive reveals it, then the dev's cursor hunts him. Unfinished = chase, three locks, the dev deletes his own locks, the player types the hero's name.
- **No spoilers up front:** title and browser tab say Willowmere; memories are fireflies and saves are lanterns until the script breaks.
- **Frame:** 640×360, hero 26 px, wide side camera; art mood from the user's reference (dark brick, huge wheels, small warm lamps, lit ledge edges).
- **Text:** body text is the UI font at 2× (14 px high), names 1× bold. Plates wrap, so lines can be any length.
- **People:** 12 villagers with a line for each of three days, 3 travellers on the road. `folk` in an area file adds more.
- **Depth:** walls .565, leaf masses .515, wheels .465–.49, lantern bodies .43, bulbs .42. Smaller is nearer.
- **Fair play:** nothing attacks during a held dialogue; delete boxes never hunt where the level makes him wait; gaps stay under one jump.


## 2026-12-12: longer, harder, cutscenes
- Order: village, fields, twin, road, clockworks, oldtown, sea, unfinished, then back to the village for the ending. Autopilot time 20:10 (one run, 16 deaths, 18 of 51 memories).
- Bosses: the Bug (3 hits, end of the road), the Real NPC_07 (4 hits, sea). After a death the boss gets one hit back, not all of them.
- The Real NPC_07's words are spaced so there is always time to land and jump again; the closer spacing could not be dodged.

## 2026-12-12: bug hunt
- Fields: a player who passed the grain without taking it could not climb back (48 px ledge, 45 px jump). A hay bale at 1814 fixes it. If a quest can send the player back, check the way back too.
- Nothing can hurt the hero while he listens or for 0.8 s after. The tide stands still during talks.
- Saved: quest items, boss wins, and found memories (kept for the next walk). The save is only deleted on the end card.

## 2026-12-12: new music
- The hero's theme is in Willowmere, Ashbrook (minor), the first village (notes missing), the Real NPC_07 (fast, minor) and the ending. Other places have their own tunes.
- Songs are scale steps over chords in `music.js`; checked by measuring (no clipping), not by ear.

## 2026-12-13: a quiet hero
- He talked too much: 184 lines became 64, short ones. No thinking out loud. Tips are hint boxes (`hint:` in an area's story, `sim.hint()`), not his words.

## 2026-12-13: resisting, village, puzzles
- Resisting is played, not mashed: run against three strings, jump over his own line, then interrupt the script with one press.
- The village has something to do each day: carry a flame over the roofs (day 1), chase the crow that stole the bread (day 2), walk out (day 3).
- Puzzles (`puzzle.js`): bells in Ashbrook, levers under the road, picture riddle in the first village (bread, horseshoe, rain), password RAIN in the grey place. Answers come from the story.

- Fewer save points (asked 2026-12-13): 70 became 31. One stays right before each boss.

## 2026-12-13: the new story (the user's own script)
- He is the first quest NPC, stuck on a stone, and watches two devs (DEV, DEV 2) add, delete and test. Patch 1.1 removes the stone: he falls and can move. Everybody else only repeats one line.
- Order: village, fields, twin, sea (obbys and puzzles "for real players only"; he beats the Champion and thinks he is free), road (the devs notice), clockworks, oldtown, unfinished (the road ends, caught), grid (new).
- `areas/grid.js`: the white grid with his movements on the wall; here he reads PLACEHOLDER, for the first time. The frames nobody drew are the things he did himself.
- `mirror.js`: the fake. Touching it hurts both, so only the pen can hurt it. Phase 1 mirrors him, phase 2 runs his path one second behind. After a death the phase starts again, not the fight.
- It was a vision. The game stops at TO BE CONTINUED: the user is writing more. Old ending (save door, naming, launch day) is in ../placeholder-v5-old-story.
- Old saves are ignored (new key `npc07.story2`); found memories are kept.
- The drawings in the white grid follow the user's picture (`ref/grid-style.jpeg`): black squares, white holes, graph paper. No big face portrait ("lame"): the smile is on the pixel NPC, who steps out of the paper and is the boss.
- Harder (user): everything but THE BUG. Faster lights, boxes, glitches, pistons and tides' rides, wider thorns, one more hit on the Champion and the mirror.
- Open world like Hollow Knight / Silksong (user): the story stays a line, with 15 rooms around it. Ways into a part of the story he has not reached yet are shut until he has been there, so the story keeps its order.
- The story never needs the three hidden moves; the flute (user: Q, fling on giant flowers) is found on the main path in the fields and needed once there. Moves and flute are off in the white grid.
- Testing panel on T (user asked 2026-12-13). Remove the `createPanel(app)` line in main.js for the final release.
- Grid drawings are the hero's own pixels in colour, big (user's picture ref/grid-style-2.png, 2026-12-13). This replaces the black squares of ref/grid-style.jpeg.

## 2026-12-13: he escapes the grid (the user's script, part 2)
- No glitch anywhere before the cut in `desk.js` (user's rule; the vision of the smiling drawing is the only exception). Old glitch blocks are thorn balls and cogs; the Bug is a red beetle. After the cut every place is torn (`sim.broken`); `sim.live` only means hazards are on.
- Desk, leak, lockdown: cutter, mobs with 3 hearts, pencil, dots, wires, low gravity, dark, boss THE FIX, chase, caught, deleted to 99%, the Bug bites the cursor. Stops at TO BE CONTINUED; the user writes what comes next.
- Hidden rooms: 9 small rooms behind one door (user: the subfloors were too complicated). Garden has two doors. Saves from rooms that are gone go on in the story.
- Save points are lamps. A lamp needs a FIRE, which is an item, not money (user). One fire per lamp, each in a risky spot. Only the mirror fight's save is free.
- The Bug does not save him on purpose (user): it only wants to eat that sweet little cursor. It does not even know who he is. It is not his friend or partner.
- While the Bug munches the cursor, HE ESCAPES (user): playable run from x 6630 to the EXIT at 8700 in lockdown.js. The devs have no mouse, so they close doors with the keyboard (`shutter` cuts: run under or cut 4 times). Ends with '...burp.', white light, TO BE CONTINUED. What is outside is not decided: the user writes it.

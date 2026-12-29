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

## 2026-12-13: better looks (user: "improve quality of looks")
- `looks.js` is the finish on every place: clouds, stars, moon craters, faceted hills, pines, harbour, fences, growth and pipes on the ground (baked), plus beams, mist, motes, gulls, moon on the water and near grass (moving). The table LOOK at the top says what each place gets. White paper areas get none of it. It changes no collision and draws no tufts near thorns. Near grass stays below his feet.

## 2026-12-13: more playtime, nothing boring (user)
- Three new places, each with its own trick and no walking quests. Story order: village, fields, twin, FAIR, TRAIN, sea, road, clockworks, oldtown, unfinished, grid, desk, leak, OPTIONS, lockdown. The ferry stops at the fair; the train goes to the sea. No glitch in fair or train.
- Options: the picture is really turned with a CSS transform on the canvas (`showPicture` in area.js); pause, map, cutscenes, the panel and leaving turn it back. Keys are swapped only while the arena is locked, or he could be caught on the line.
- An area may bring its own autopilot part: `bot(sim, input, A)`. Old saves go on as before.

## 2026-12-13: thorns (user: "I cant see the thorns")
- Thorns are red, glowing, outlined and pale-tipped, the same in every place. The part that hurts did not change.

## 2026-12-13: the mill bridge was only a picture (user found it)
- After a room or a reload `q` was 2 (bridge drawn) but nothing solid was there: only `drop()` made it. `resume` now lays it (`span()`). Check: `node tools/bridge.mjs "$PWD"`. Rule: what `keep` brings back must also bring back its solids.

## 2026-12-14: "the game is too short", "more flowers", 45 minutes (user)
- New places: MOUNTAIN and CASTLE (between sea and road), WRONG GAMES (between options and lockdown). No glitch on the mountain or in the castle.
- Autopilot village to end: 35.3 min with 3 deaths (30.5 before). A person dies, reads and explores, so 45 is an estimate, not a measurement.
- Flute: flower chains over a chasm, the song puts guards to sleep, and 15 flower ladders in old places (prize: a memory or a fire). A 5th value 1 on a flower = optional, the autopilot leaves it alone. No ladder inside a boss arena or a chase.
- The dragon ride has three hearts; one hit was too cruel. Icicles fall where he STANDS, the giant never hurts him while it is stunned.
- The tears (pink and blue bars) are off inside the wrong games: they looked like bullets.

## 2026-12-14: harder, better looks, no memories, more parkour (user)
- "make the whole game harder": faster bosses, mobs, chases, guards and fair games; more thorns. THE BUG IS UNCHANGED (user rule).
- "improve the quality of looks": `decor.js`, leafy boughs instead of black scallops, machine walls, arcade cabinets that play, round suns behind the hills.
- "i don't like those coin thingy and blue memory pieces" -> "Remove them all": story.js is gone, with the counter, the pause list and the toast texts. Flower ladders and six hidden rooms give a FIRE instead. Old saves still load.
- "more parkour rooms that is not a sub", "use the flute a lot": three places ON THE MAIN ROAD. Roofs (train > sea), Flower valley (mountain > castle), Between the folders (settings > wrong games; every Q swaps the pink and blue blocks).
- Floors must lie on multiples of 8 px, or he stands beside the drawn floor.
- Autopilot village to end: 41.3 min, 12 deaths. How hard it is for a person is not tested.

## 2026-12-14: the test room (user: behind the EXIT is "a place where the devs test stuff before publish")
- User's choices: he meets test dummies and cut characters; the rules keep changing, he sneaks past testers, he tests a boss. The user writes the ending: the place stops at a closed door that opens, TO BE CONTINUED. What is behind the door is not decided.
- Every changing rule shows a bar and beeps three times before it changes. A tester always warns first, and being caught costs one heart, not a life.
- BOSS_NEW: after every 5 hits an UPDATE window falls in. Cut it in time and the boss does not get the laser / the speed. The last one (cannot die) has no time limit and has to be cut.
- `def.clean`: no torn sky and no growth on the ground in this place.
- The flute does not swap the blocks here, the clock does; near testers it makes the dummies dance and buys time.
- The user said the robot's quality was bad (flat rectangles). `robot.js` now shades every part pixel by pixel from one light and keeps each pose; BOSS_NEW and THE FIX use it. Draw big characters this way, not with a few rectangles.

## 2026-12-14: the Snow Giant (user: "quality sucks and hard")
- `giant.js`: a furry yeti drawn with the tools of `robot.js`. Fight made easier on purpose: three hearts instead of one hit, 4 hits instead of 5, slower walk and snowballs, at most two snowballs, longer warnings, a red mark where he will land, and a death keeps the damage he already has.

## 2026-12-14: everything in the style of the hero (user's request)
- `dragon.js`, `bug.js` (THE BUG: looks only, its fight is untouched) and `critters.js` (birds, crows, hen, mole, hedgehog, ducks, owl, storm cloud, the three mobs, cube, swamp, Steve, crates, balloons, the sprites of the old games, the hearts). All of them use the shading tools of `robot.js`: ink outline, one light, real parts. No creature is made of plain rectangles any more.
- The autopilot dies over and over on `options` from 2350, 3030 and 3990 (the flying mob at 4320). It did so before this change too; the jump itself is easy.
- THE BUG was a beetle for one day. The user does not like insects or bugs, so it is a furry one-eyed beast with horns now (`bug.js`). The name stays: it is a bug in the code. No insects anywhere in the game.
- `props.js`: the things and effects, same tools: ballista, bolts, fire, fireballs, floor shocks, icicles, snowballs, crown, spears, big-wheel cabins, hay, wagons, wheels, signals, anvil, bread table, and the blocks, arrows, crowd, shots and planet of the old games. Floor shocks are spikes (the first try looked like a caterpillar). The planet stays dark, so that pink shots are easy to see on it.
- `GLITCH` (kit.js) is the pink of the tear; `area.js` adds it to the palette of every area with hearts, or the snap turns it dull.
- Checked: 76 save points (only the three on `options` above fail, autopilot only), hidden rooms, traps, random keys in ten places, every place from the built file. 60 fps and about 1 s of loading on the user's Mac. The nest's fire needs later moves; that is not a bug.
- The hero could end up outside the block game (a block that landed on him while he could not die pushed him through the thin wall). Now a landing block always puts him on top, and outside the walls he is put back at once.
- Dance machine made easier (user: too hard): slower, simpler notes, wider timing, half the penalties, all four lanes side by side.

## 2026-12-15: phase 2 for three bosses (user: "add phases to some bosses")
- At half health: a roar (he cannot be hurt), PHASE 2 on the screen, a red name and bar, one new attack. Giant: landings send a shock both ways, and one heart comes back. Dragon (2 left): fire over the whole roof with one gap marked in gold. Champion: one dash becomes a high jump and a slam.
- THE BUG is untouched (user rule). YOU? and BOSS_NEW already had phases.

## 2026-12-19: NPC_07 v31, the new quest giver (the user's story)
- User's story: NPC_07 is not a placeholder but a new NPC who is going to become the main character: he becomes the quest giver. He gains the hero's trust by talking badly about the devs (they abuse him), asks to come along and follows him, then tries to delete him to be the new NPC. Boss fight, the hero wins, TO BE CONTINUED. It all happens further inside the test room (user).
- The hero's own file already said "status: PLACEHOLDER. swap for a real character later": v31 is that real character, so he carries the same name.
- The test room door now leads to `areas/seven.js`; the end card moved there.
- NPC_07 is useful, not only company: E at a button sends him to stand on it (two-button door; button + lever room), and in the tester part he is the cover: when the camera looks, stand still right behind him. A catch costs a heart.
- Small hints before the betrayal: "Shortcut." (he turns up when left behind), "Careful! I still need you.", the smile he threw away himself, RULE 1 on the wall, "Oops. Too early."
- Boss (`boss4.js`): 10 hits, 3 hearts. Delete box on where he stands, falling "!" marks with floor warnings, CTRL+V crates to jump, LOADING when he can be hit without risk; after every hit the cursor drags him across. PHASE 2 at half: two boxes, more marks, faster crates. A death gives him back one hit only.
- Ledges in the backstage are 32 px apart: he jumps 43 px and cannot jump up through a ledge.
- Autopilot: about 6 minutes for this part, 2 deaths (both in the boss). All three save points continue to the end.
- Bug pass (user: "a lot of bugs"): boss arena is now 600 px (fits the screen) and the camera locks on it; the cursor drags him in even before the fight; touching NPC_07 never hurts; crates come out of the far wall; slower boxes, fewer marks. Testers really stop and look now; the safe spot behind him is wider; a door closes the test area until it is over. A lamp and OLD SMILE were over pits. Random keys in every place, every save point and every door: clean (options 2350/3030/3990 are the old autopilot-only failures).

## 2026-12-26: NPC_07 as a real (final) boss (user: "too easy and simple and looks like a normal guy walking around")
- The user says NPC_07 will probably be the final boss (may still change).
- He scales himself to 300% with the cursor (`PEOPLE.big7`, the hero's biped at H 78), floats, wears the selection frame with eight handles, a giant cursor, a big quest mark and a rising aura in the colour of the phase.
- Only open while LOADING (2 hits) or DIZZY after a slam (1 hit); any other cut says BLOCKED. 21 hits, 7 per phase. A new phase gives one heart back, not all.
- Phase 1: delete box, slam with a tracking shadow and two shockwaves, CTRL+V clones of old versions (one cut each), falling marks. Phase 2 SELECT ALL: low row (jump) or high row (stay down), two boxes. Phase 3 PUBLISH: a 60 s countdown (at 0 the hero is deleted and the phase starts again), box + marks together, three clones. Attacks overlap.

## 2026-12-26: the editor at the very start (user's idea, inspired by an opening where you make a vessel that gets thrown away)
- First version was a menu screen with a drawn doll: the user said it looked bad and was boring. Remade as its own scene (areas/editor.js, nosave, not on the map):
- RETRO (user asked "make it retro and more pixelized"): drawn on the UI layer as the hero's own in-game sprite (18x26, read from the user's screenshot, mirrored to face right; hair/shirt/scarf recolourable) at 6x6 px per pixel, old-console palette, dithered spotlight, scanlines. Dark void, one spotlight, the figure floating in it, blank grey at first. CREATE YOUR CHARACTER: three quick choices (hair, clothes, something special: scarf/cape/crown/sword/wings), each pops onto him. THIS IS YOU. Then the devs' cursor slides in ("wait. that is the quest npc."), a selection box closes on him, the special thing falls and breaks, clothes and hair drain back to the default, NPC_07 is stamped under him, "npcs do not choose. lights off." Then the old village opening.
- Our own scene and devs; nothing taken from the game that inspired it. The hero says nothing.
- If the player picks the default form themselves (brown/teal/scarf), the devs notice ('he picked it HIMSELF?'), reset it anyway and stamp it: 'nothing changed.' / 'good. now it is OUR choice.' Even the right choice is not his.

## 2026-12-26: NPC_07's big form = the hero's own sprite (user picked option 1)
- sprite.js holds the hero's sprite (from the user's screenshot); the editor and the boss both draw it. The boss, at SCALE 300%, is that sprite in NPC_07's colours (ochre hair, violet coat, no scarf), every pixel 3 x 3: a copy of the hero made by the devs. Two-frame bob, blink, leans when LOADING/DIZZY/ANGRY, flashes white when hit. Small NPC_07 is unchanged.
- The seven area had no VIOLET in its palette, which is why his coat always came out pink: added ramps: [VIOLET].

## 2026-12-26: GAME OVER, difficulty, THE TEST COURSE (user)
- GAME OVER (gameover.js): any full death in a place with hearts (hearts gone, or a fall). Black-block diagonal wipe, GAME OVER drops in letter by letter, the hero's sprite in grey flickers, a dev types a comment ('he died. reload him.'), CONTINUE (last lamp) / TITLE (save kept). R (restart) does not show it. The autopilot continues by itself. Test switch: ?die=N.
- Difficulty (diff.js): EASY 5 hearts / x0.8 speed, NORMAL 3 / x1, HARD 3 / x1.2 + extra thorns and enemies, NIGHTMARE 2 / x1.4, no heart drops. Speed = enemies, shots, waves, bosses (not his own swing). Nothing kills in one hit, even on NIGHTMARE (standing rule). Kept apart from the save. Tests: ?level=0..3.
- THE TEST COURSE (areas/course.js) between testroom and seven: blinking bridge, crushers, ORDER puzzle (3-6 colours by level), moving platforms over a pit with an island, TIMED DOOR (10/8/7/6 s; the lever can be pulled again; the door never shuts on him), LIGHTS puzzle (4 lights, 5 on HARD+; always solvable), last bridge, exit to seven. Two lamps, two fires. Only a short dev line at the start and signs: no new story.
- The seven area finally has VIOLET in its palette (NPC_07 was pink before). sim.close(i) brings a gate back.

## 2026-12-28: hack the server, take Pixel (user, optional)
- Old town, x 5390, past the BYE spot: an OLD SERVER (E: hack the server, only after the goodbye scene). A retro terminal: three fields (major.minor.patch), arrows change, SPACE enters, P leaves. Only 0.6.23 works ('VERSION 0.6.23 FOUND. PIXEL: COMPATIBLE'); 0.1.0 says 'THAT IS THE VERSION NOW.', anything else 'NOT FOUND'.
- Then COLLAR 'PIXEL. v0.6.23.' / PIXEL 'WOOF!', RUN.pixel = true (saved, cleared by a new game) and Pixel follows him into every area (not the editor). Before the hack, when he comes back, Pixel waits where he had to stay.
- NOT needed for the normal game. The user will add the clues to find 0.6.23 later, and the "happy ending?" ending that needs Pixel. Do not invent either.
- Every area's palette now has ROSE/OCHRE/ASH so Pixel keeps his colours everywhere. Test params: ?hack=1 (opens the server in the old town), ?pixel=1.
- (same day) The user: the server room must be HIDDEN. It is now a hidden room, ROOMS.server ('The server room', green 'server' theme), through a secret way at old town x 5420: no door is drawn, the E prompt ('...?') only shows right on the spot (r 6), one green light blinks in the wall now and then, and the way goes on the map only once used. Pixel runs in after the hack.
- (same day) The user: hide the code in the games. Pieces, faint: STAR ZAPPER 3 'v?.?.23' under the planet, FLOPPY BAT 'v?.6.??' on pipe 6, BLOCK DROP 'v0.?.??' on block 7 (stays where it lands), DANCE MACHINE 'NOW PLAYING: PIXEL'S SONG' (ties the code to Pixel).
- 2026-12-28 The user: the game's name is PLACEHOLDER (title screen + window). Willowmere stays the village's name in the story.
- 2026-12-28 The user: "improve the game enough for Steam". Added: controller support with button names in prompts, a settings list in the pause screen (volume, full screen, quit), release mode for the desktop app (no test panel), a pixel icon of the hero. Fixed: the pause screen overlapped place names once there were more than 22.
- 2026-12-29 The user: the start was "too lame" (all of it), then: "make a menu screen" and "not over the village". Added areas/menu.js as the first screen; the village no longer shows a title. Also: the title letters drop in with a shine, the creator has colour swatches and a hop, and the devs come in with the lights cutting out.
- 2026-12-29 The user: no stone in the village (he stands by the well, stuck), and none on the menu. The patch line is the user's: 'patch 1.1: A step towards fixing something special.' (replaces 'removed one old stone'; no fall, no 'Ow.').
- 2026-12-29 The user: "make the game worth buying", picked 1 bugs, 2 game feel, 3 length. Full autopilot run menu → ending: no stuck spot, 3050 s (~51 min; a real player ~60-80). Fuzz clean in all 36 areas; every lamp restart passes (options 2350/3030/3990 are the known autopilot-only ones). Game feel: dust when he jumps and lands (more on a big fall, with a bump), sparks at a fire and a lamp, dust where a gate opens, a tiny freeze on hits, on getting hurt and on death.
- Lesson: an inline `//` comment put in the middle of a one-line statement hides the rest of the line. It broke the enemy knock-back once (the leak got too hard). Use /* */ in the middle of a line.
- 2026-12-29 The user: no NPC on the menu screen (only sky, moon, hills, trees, fireflies).
- 2026-12-29 The user: THE BUG's rule was only about its ATTACKS. Its look now: ALL of it (fur, horns, eye, teeth; only the outline stays) is a dark screen full of its own real code (boss.js + bug.js, copied by tools/bugcode.mjs into bugcode.js), scrolling up; horns, eye and teeth stay. Only the first form (the road); the torn one in the machine room is unchanged.
- 2026-12-29 The user: "make the text boxes more casual". Speech bubbles over whoever talks (the hero, a villager, a boss), with a tail, rounded pixel corners, the name on a colour tag, as wide as the words, and a little arrow instead of SPACE. Voices from outside (the devs, SYSTEM) get a chat box at the top.
- 2026-12-29 The user: "the devs talk too much". Cut 28 dev lines that only repeated a joke or argued back and forth (lockdown 9, testroom 4, unfinished 4, road 4, oldtown 2, leak/desk/clockworks/folders/course 1 each): 134 → 106. Kept every line that moves the story or says what they change (the settings area, the creator scene, NPC_07's area are untouched).
- 2026-12-29 The user: T opens the test panel in the desktop app too FOR NOW (panel.js PANEL_IN_APP = true). Set it to false before the Steam release.
- 2026-12-29 The user: "changing the character itself". The sea boss is now PLAYER_1, a PLAYER'S AVATAR (the user's pick): the default hero a real player plays, default blue, a name tag over its head; talks like chat ('lol. an npc in the trial?', 'gg. trial complete.', then SYSTEM 'PLAYER_1 left the game.'); throws SKIP / LOL / EZ (what players do to NPC lines). The Champion and the 'v30' idea are gone; DEV 2's line is back to 'hey. who just beat the tide trial?'.
- 2026-12-29 THE SNOW GIANT (for now, the user is not sure who it should be): one line like he had; on each icicle it tries to say more and falls back to 'GRRR. PLAYER. FIGHT.' (those three lines are Claude's); at the end it sits and the way opens only when he ASKS if it is okay (E).
- 2026-12-29 The user: "change some bosses patterns and gimmicks, most of them are beaten by jumping on heads and slashing with the sword". PLAYER_1 (sea) cannot be hurt: stomping it says NPCS CANNOT HURT PLAYERS. It has 3 LIVES; you dodge its dash so it runs into the wall (SYSTEM: 'PLAYER_1 respawned. N lives left.'); if the dash hits you, it stops short. BOSS_NEW (test room): its HITBOX is unfinished: a dotted box off to one side that trails him and swaps sides each time he lands; cutting his body says NO HITBOX. THE BUG keeps its stomp (its pattern stays). The Giant (icicles), Dragon (towers) and Mirror (the pen) already had their own; NPC_07 not changed.
- 2026-12-29 The user: BOSS_NEW and NPC_07 were too easy because a death only healed them 1. Now a death puts them back at the START OF THE PHASE (BOSS_NEW: 20/15/10/5, NPC_07: 21/14/7). From the 3rd death in one phase each retry starts 1 lower (down to 1 above the next phase), so nobody is stuck (autopilot NIGHTMARE: NPC_07 in 19 deaths). EASY keeps the old +1.
- 2026-12-29 The user drew a boss bar for YOU? (the mirror, grid): pink bar in a thorny plum frame, a name plate with one dash per hp, three hanging blades each side, sparkles. Drawn in code in mirror.js bar(), on a dark backing because the grid is white paper.
- 2026-12-29 The user's PHASE 2 bar for YOU.: crimson bar with a ragged end, '- PHASE 2 -' under the name, flickering flames round the plate and ends, two blades a side, drips under the bar ends, a bigger top star.
- 2026-12-29 Feedback the user brought (from another AI) on the YOU? bar, all done: a roomier name plate; a darker empty part with a corrupted flicker; pink bits floating up in phase 2; phase 2 flashes the screen magenta and the bar refills. Also: while a boss bar is up, speech boxes sit below it.
- 2026-12-29 The user made the game icon (sunset, the hero with his scarf, an autumn tree). desktop/icon/art.png is the art as given; icon.png/.ico/.icns and steam-community-184.jpg are made from it. The old code icon is tools/icon-old.mjs (do not run it, it would overwrite the user's icon).

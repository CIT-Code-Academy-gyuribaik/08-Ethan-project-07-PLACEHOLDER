// @ts-check
// THE VILLAGE. An ordinary evening in an ordinary village. Nothing here says what is wrong; it only repeats.
// No glitches, no machine, no developer. The day starts over until the player refuses the line.
import { ST, PEOPLE, hash, STEEL, PALE, GOLD, R_DARK } from '../kit.js';

const SPOT = 720, HOME = 300, GATE = 1868, LAMPS = [880, 1176, 1456], MIRA = 1010, BRAM = 1330, TOBB = 1640;
const ME = 'YOU';
/** @type {any} */
export default {
  id: 'village', width: 2560, start: HOME, exit: 2500, next: 'road', music: 'village', safe: true,
  zones: { cobble: { tone: '#574a4c', top: 'top', pattern: 'courses', cell: [26, 9] }, wood: { tone: '#5a4032', top: 'top', pattern: 'boards', cell: [40, 8] } },
  tones: { top: '#8f6446', leaf: '#6a7848', leaf2: '#7a7040' }, hedge: 'hills',
  ground: [[0, 2560, 320, 'cobble']],
  ledges: [[552, 680, 232, 'wood'], [1232, 1288, 296, 'wood'], [1264, 1288, 280, 'wood'], [1520, 1568, 296, 'wood']],
  ladders: [[568, 232, 320]], rides: [], pistons: [], glitches: [], blinks: [], thorns: [],
  memories: [[652, 206], [1276, 248], [2120, 270]], checks: [],
  light: { key: { azimuth: 150, elevation: 40, color: '#f0a898', intensity: .62 }, fill: { near: .4, far: .5 }, haze: { color: '#7a5478', from: .14, to: .46 } },
  regions: [['house', 250, 220, 120, 80], ['ground', 100, 320, 480, 40], ['sky', 20, 20, 200, 80]],
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#8a5f78');
    b.add('sun', 'far', { box: [.3, .36, .085, .22], kind: 'ellipse' }, '#f0b088', { role: 'light', emis: 40 });
    b.add('ridge', 'far', b.FO([[0, .5], [.08, .4], [.16, .5], [.26, .34], [.36, .5], [.48, .42], [.6, .54], [.72, .38], [.84, .5], [1, .42], [1, 1], [0, 1]]), '#6a5074', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('keep', 'far', b.FO([[.6, .54], [.6, .26], [.614, .26], [.614, .17], [.63, .1], [.646, .17], [.646, .32], [.68, .32], [.68, .22], [.692, .15], [.704, .22], [.704, .54]]), '#634a6e', { pattern: { kind: 'courses', cell: .02 } });
    b.add('hills', 'mid', b.FO([[0, .66], [.09, .58], [.2, .66], [.31, .56], [.42, .64], [.55, .55], [.66, .65], [.8, .57], [.9, .64], [1, .58], [1, 1], [0, 1]]), '#4a4a58', { form: 'relief', pattern: { kind: 'grain', cell: .03 } });
    const W1 = '#6b5148', W2 = '#5f5358', R1 = '#6a3a3c', R2 = '#44465e';
    b.house('home', 226, 150, { h: 96, wall: W1, roof: R1, door: 74, chimney: true, windows: [[20, 60, 20, 22], [112, 60, 20, 22]] });
    b.house('tavern', 470, 176, { h: 124, roofH: 52, wall: W2, roof: R2, door: 44, chimney: true, windows: [[100, 64, 24, 24], [140, 64, 24, 24], [24, 112, 16, 18], [142, 112, 18, 18]] });
    b.house('bakery', 930, 160, { h: 98, wall: W1, roof: R1, door: 130, chimney: true, windows: [[24, 64, 28, 24], [66, 64, 28, 24]] });
    b.house('smithy', 1234, 158, { h: 90, wall: W2, roof: R2, chimney: true, door: 120, windows: [[14, 58, 22, 20]] });
    b.house('tobb', 1560, 128, { h: 84, wall: W1, roof: R2, door: 100, windows: [[18, 58, 22, 22]] });
    const T = { bark: '#4e3a34', leaf: '#5a6444', leaf2: '#4a563e' };
    b.tree(96, 320, 120, 46, T); b.tree(432, 320, 84, 28, T); b.tree(826, 320, 96, 34, T); b.tree(1180, 320, 120, 30, T); b.tree(1490, 320, 92, 34, T); b.tree(1766, 320, 130, 46, T);
    b.tree(2060, 320, 140, 52, T); b.tree(2230, 320, 110, 42, T); b.tree(2380, 320, 150, 56, T); b.tree(2500, 320, 124, 44, T);
    // the well, the awning, the gate
    b.add('well', 'play', b.B(740, 298, 34, 22), '#6f666c', { pattern: { kind: 'courses', cell: .02 }, form: { kind: 'round', of: 'cylinder' } });
    b.add('wellp', 'play', b.B(742, 262, 4, 36), '#3e2a28'); b.add('wellp', 'play', b.B(768, 262, 4, 36), '#3e2a28');
    b.add('wellr', 'play', b.O([[732, 266], [757, 246], [782, 266]]), R1, { pattern: { kind: 'boards', cell: .014 } });
    b.add('awning', 'play', b.O([[944, 246], [1036, 246], [1046, 262], [934, 262]]), '#a04c44', { pattern: { kind: 'boards', along: 'v', cell: .025 } });
    b.add('gatel', 'play', b.B(GATE - 18, 196, 22, 124), '#5f5358', { pattern: { kind: 'courses', cell: .026 }, form: 'relief' }); b.add('gater', 'play', b.B(GATE + 62, 196, 22, 124), '#5f5358', { pattern: { kind: 'courses', cell: .026 }, form: 'relief' });
    b.add('gatet', 'play', b.O([[GATE - 26, 196], [GATE - 26, 180], [GATE + 33, 158], [GATE + 92, 180], [GATE + 92, 196]]), '#5f5358', { pattern: { kind: 'courses', cell: .026 } });
    b.lamp(GATE - 7, 186); b.lamp(GATE + 73, 186);
    for (const [x, w] of [[386, 60], [1700, 130], [1966, 560]]) { b.add('rail', 'play', b.B(x, 300, w, 3), '#5a4032'); b.add('rail', 'play', b.B(x, 309, w, 3), '#5a4032'); for (let i = 0; i < w; i += 18) b.add('pale', 'play', b.B(x + i, 296, 4, 24), '#5a4032'); }
    b.add('leaf0', 'fore', b.FO([[0, 0], [.15, 0], [.13, .05], [.1, .03], [.075, .1], [.05, .08], [.03, .22], [.012, .18], [.004, .4], [0, .4]]), '#1c1620', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
    b.add('leaf1', 'fore', b.FO([[.32, 0], [.5, 0], [.48, .06], [.44, .04], [.41, .1], [.37, .05]]), '#1c1620', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
    b.add('leaf2', 'fore', b.FO([[.7, 0], [1, 0], [1, .3], [.985, .12], [.95, .16], [.92, .06], [.86, .1], [.8, .04], [.76, .08]]), '#1c1620', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
  },
  // the neighbours: [who, x, walks to, speed, what they say on day 1, 2, 3]. They live here, they are not a puzzle
  folk: [
    { who: 'anna', name: 'ANNA', x: 604, say: [[['ANNA', 'Evening, dear! Stew is on, if you are hungry.'], [ME, 'Maybe after the lamps.'], ['ANNA', 'You always say that!']], [['ANNA', 'Evening, dear! Stew is on, if you are hungry.'], [ME, 'What is in it?'], ['ANNA', 'Stew!']], [['ANNA', 'Evening, dear! Stew is on.'], [ME, 'Anna, have I ever once eaten the stew?'], ['ANNA', 'Maybe after the lamps!']]] },
    { who: 'lute', name: 'FELIX', x: 500, play: true, say: [[['FELIX', 'I am writing a song about the village.'], ['FELIX', 'It has one verse so far. It is a very good verse.']], [['FELIX', 'I am writing a song about the village.'], [ME, 'Is there a second verse yet?'], ['FELIX', 'It has one verse so far.']], [['FELIX', 'Funny. I can never get to the second verse.']]] },
    { who: 'lila', name: 'LILA', x: 800, to: 900, v: 58, say: [[['LILA', 'You cannot catch me! Nobody can catch me!']], [['LILA', 'Pip is it! Pip is always it!']], [['LILA', 'How long have we been playing? My legs are not even tired.']]] },
    { who: 'pip', name: 'PIP', x: 776, to: 876, v: 58, say: [[['PIP', 'Wait for me, Lila! That is not fair!']], [['PIP', 'One day I will catch her. Tomorrow, maybe.']], [['PIP', 'When I grow up I want to be as tall as you. When do I grow up?']]] },
    { who: 'rosa', name: 'GRANNY ROSA', x: 1126, water: true, say: [[['GRANNY ROSA', 'These tulips want a lot of water this year.'], [ME, 'They look beautiful, Rosa.'], ['GRANNY ROSA', 'Flatterer.']], [['GRANNY ROSA', 'These tulips want a lot of water this year.'], [ME, 'They have not grown since yesterday.'], ['GRANNY ROSA', 'Neither have you, dear.']], [['GRANNY ROSA', 'I keep pouring. The can never gets empty. Is that not handy?']]] },
    { who: 'maid', name: 'ELSE', x: 1090, to: 1300, v: 26, say: [[['ELSE', 'Off to the well. Then the market. Then the well!']], [['ELSE', 'Did I fetch the water already? I must have.']], [['ELSE', 'You look pale. Did you sleep?'], [ME, 'I close my eyes and then it is evening.']]] },
    { who: 'otto', name: 'OTTO', x: 1420, to: 1530, v: 22, say: [[['OTTO', 'Good harvest this year. Turnips as big as your head.']], [['OTTO', 'Good harvest this year.'], [ME, 'Where is your field, Otto?'], ['OTTO', 'My... It is... Turnips!']], [['OTTO', 'I went to look for my field this morning. I could not find it.']]] },
    { who: 'walker', name: 'HENRIK', x: 1480, to: 1700, v: 30, say: [[['HENRIK', 'Nice evening for a walk, neighbour.']], [['HENRIK', 'Nice evening for a walk.'], [ME, 'You walk here every evening.'], ['HENRIK', 'It is every evening.']], [['HENRIK', 'Left, right, turn around. A man needs his habits.']]] },
    { who: 'guard', name: 'GUARD', x: 1834, say: [[['GUARD', 'Evening. Road is closed after dark.'], [ME, 'It is not dark yet.'], ['GUARD', 'Then it is closed until dark.']], [['GUARD', 'Road is closed. Nobody has come through in ages.'], [ME, 'What about the travelers?'], ['GUARD', 'What travelers?']], [['GUARD', 'You want to go out there?'], ['GUARD', 'Nobody ever told me to stop you, you know. Nobody ever asked.']]] },
  ],
  story: [
    { x: 2010, lines: [[ME, 'The road goes on. Nobody ever mentioned that it goes on.']] },
    { x: 2330, lines: [[ME, 'What if it does rain out here?']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { day: 1, step: 'spot', lit: [false, false, false], tx: 1500, tgo: 1500, gate: 0, asked: new Set() };
    sim.objective = 'Walk to your spot by the well.';
    const talk = (/** @type {string} */ k, /** @type {number} */ x, /** @type {string} */ label, /** @type {any[][]} */ days) => ({ x, r: 18, label, on: () => !(s.step === 'bed' && false), act: () => { s.asked.add(k); sim.talk(days[Math.min(days.length, s.day) - 1]); if (k === 'mira' && s.step === 'mira') { s.step = 'bed'; sim.objective = 'Light the three lamps.'; sim.after = () => { sim.talk([[ME, 'The lamps are already lit. I do not remember doing that.']]); sim.objective = 'Go home and sleep.'; }; } } });
    sim.uses = [
      { x: SPOT, r: 16, label: 'say your line', on: () => s.step === 'greet' || s.step === 'choice', act: () => greet() },
      ...LAMPS.map((x, i) => ({ x, r: 14, label: 'light the lamp', on: () => s.step === 'lamps' && !s.lit[i], act: () => { s.lit[i] = true; sim.sound('ignite'); const n = s.lit.filter((v) => !v).length; if (n) sim.objective = n === 2 ? 'Light two more lamps.' : 'Light one more lamp.'; else { s.step = 'bed'; sim.objective = 'Go home and sleep.'; sim.tell([ME, 'There. A good day. The same as yesterday.']); } } })),
      { x: HOME, r: 14, label: 'sleep', on: () => s.step === 'bed', act: () => sim.fade(() => wake()) },
      talk('mira', MIRA, 'talk to Mira', [
        [['MIRA', 'Fresh bread! Two coppers!']],
        [['MIRA', 'Fresh bread! Two coppers!'], [ME, 'One, please. How was your day, Mira?'], ['MIRA', 'Fresh bread! Two coppers!'], [ME, '...It smells lovely.']],
        [[ME, 'Mira, do you ever want to say something else?'], ['MIRA', 'Fresh bread!'], ['MIRA', '...'], ['MIRA', 'Two coppers!']]]),
      talk('bram', BRAM, 'talk to Bram', [
        [['BRAM', 'Need a blade sharpened? Come back at level 5!'], [ME, 'Level five of what?'], ['BRAM', 'Need a blade sharpened?']],
        [['BRAM', 'Need a blade sharpened? Come back at level 5!'], [ME, 'He has hit that same horseshoe since I was born.']],
        [[ME, 'Bram. When was I born?'], ['BRAM', 'Come back at level 5!']]]),
      talk('tobb', TOBB, 'talk to Tobb', [
        [['TOBB', 'Lovely sunset, lad.'], [ME, 'It is. It is always this one, too.']],
        [['TOBB', 'Lovely sunset, lad.'], [ME, 'Tobb, has the sun ever gone all the way down?'], ['TOBB', 'Lovely sunset, lad.']],
        [['TOBB', 'Lovely sunset, lad.'], ['TOBB', '...You are a long way from your spot.'], [ME, 'You have a second line?'], ['TOBB', 'Go on. Before they notice.']]]),
    ];
    const greet = () => {
      if (s.step === 'greet' && s.day === 1) { sim.talk([[ME, 'Welcome to Willowmere, traveler! Looks like rain!'], ['TRAVELER', '(skip)']]); s.step = 'lamps'; sim.objective = 'Light the three lamps.'; }
      else if (s.step === 'greet' && s.day === 2) { sim.talk([[ME, 'Welcome to Willowmere, traveler! Looks like rain!'], ['TRAVELER', '(skip)'], [ME, 'I said that yesterday. Word for word.'], [ME, 'It did not rain yesterday.']]); s.step = 'mira'; sim.objective = 'Buy bread from Mira.'; }
      else if (s.step === 'greet') { sim.talk(s.day === 3 ? [[ME, 'Welcome to Willowmere, trav-'], [ME, '...'], ['TRAVELER', '...'], [ME, 'What happens if I just... do not say it?']] : [[ME, 'Here we are again.'], ['TRAVELER', '...'], [ME, 'The gate is east. It is right there.']]); s.step = 'choice'; sim.objective = 'Say your line.'; return; }
      else { sim.talk([[ME, 'Welcome to Willowmere, traveler. Looks like rain.'], ['TRAVELER', '(skip)'], [ME, '...Tomorrow, then.']]); s.step = 'bed'; sim.objective = 'Go home and sleep.'; }
      sim.after = sim.after ?? (() => { s.tgo = 1780; });
    };
    const wake = () => {
      s.day++; s.step = 'spot'; s.lit.fill(s.day === 2); s.tx = s.tgo = 1500; sim.place(HOME, 320); sim.card(`DAY ${s.day}`, s.day < 4 ? '' : 'again'); sim.objective = 'Walk to your spot by the well.';
      if (s.day === 2) sim.tell([ME, 'Good morning. Evening. ...Which is it?']); if (s.day === 3) sim.tell([ME, 'The sun has not moved.']);
    };
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v;
    if (s.step === 'spot' && Math.abs(A.x - SPOT) < 18) { s.step = 'come'; s.tgo = SPOT + 46; sim.objective = 'Say your line.'; if (s.day > 1) s.tx = SPOT + 260; else s.tx = SPOT + 330; }
    const d = s.tgo - s.tx, v = 130 * dt; s.tx += Math.abs(d) < v ? d : Math.sign(d) * v; s.tv = Math.abs(d) < v ? 0 : Math.sign(d);
    if (s.step === 'come' && s.tv === 0) s.step = 'greet';
    if (s.step === 'choice' && Math.abs(A.x - SPOT) > 190) { s.step = 'free'; sim.objective = 'RETURN TO YOUR SPOT.'; sim.sound('ui_back'); sim.tell([ME, 'My legs are shaking. They still work.']); }
    if (s.step !== 'free' && A.x > GATE + 20) { sim.place(GATE + 16, 320, true); if (s.gate !== s.day) { s.gate = s.day; sim.tell([ME, 'My feet stop here. They always have.']); } }
    if (s.step === 'free' && A.x > GATE + 34 && !s.out) { s.out = true; sim.objective = 'RETURN TO YOUR SPOT'; sim.tell([ME, '...They did not stop.']); }
    if (s.out && A.x > 2100) sim.objective = '';
  },
  /** where the autopilot wants to be @param {any} sim */
  goal(sim) { const s = sim.v; return s.step === 'lamps' ? LAMPS[s.lit.indexOf(false)] : s.step === 'mira' ? MIRA : s.step === 'bed' ? HOME : s.step === 'choice' || s.step === 'free' ? 2560 : SPOT; },
  /** @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const s = sim.v, T = sim.t, b = r.batch, P = PEOPLE, face = (/** @type {number} */ x) => (A.x > x ? 1 : -1);
    if (s.step === 'come' || s.step === 'greet' || s.step === 'choice' || s.tx < 1700) { const p = P.traveler.pose; p.turn = s.tv || face(s.tx); p.legs = s.tv ? 'walk' : 'stand'; p.stride = (s.tx / 34) % 1; const hop = !s.tv && s.step !== 'choice' ? T % 1.3 : 9, up = hop < 0.45 ? Math.round(Math.sin(hop / 0.45 * Math.PI) * 11) : 0; p.air = up; P.traveler.build(); P.traveler.draw(r, Math.round(s.tx), 320 - up); }
    for (const [R, x, wave] of /** @type {any[]} */ ([[P.mira, MIRA, 1], [P.bram, BRAM + 14, 2], [P.tobb, TOBB, 0]])) {
      const p = R.pose; p.legs = 'stand'; p.turn = Math.abs(A.x - x) < 70 ? face(x) : -1; p.breath = Math.sin(T * 1.8 + x) > 0.4 ? 1 : 0; p.blink = (T + x) % 3.7 < 0.12 ? 1 : 0; p.hands.fill(NaN);
      if (wave === 1 && T % 4 < 0.9) p.hands.set([8, 20 + (Math.floor(T * 6) % 2) * 2, NaN, NaN]);
      if (wave === 2) p.hands.set(T % 4 < 3.6 ? [9, 20 - Math.floor(T * 2) % 2 * 9, 5, 12] : [9, 11, 5, 12]);      // the same horseshoe, every second
      R.build(); R.draw(r, x, 320);
    }
    b.style(ST.prop); b.rect(BRAM - 8, 308, 16, 5, STEEL[0]); b.rect(BRAM - 4, 313, 8, 7, R_DARK[2]); b.rect(MIRA - 40, 304, 30, 4, PALE[1]); b.rect(MIRA - 38, 308, 3, 12, R_DARK[3]); b.rect(MIRA - 14, 308, 3, 12, R_DARK[3]);
    for (let i = 0; i < 3; i++) { b.rect(MIRA - 37 + i * 9, 300, 7, 4, PALE[2]); b.rect(MIRA - 36 + i * 9, 299, 5, 1, PALE[3]); }
    LAMPS.forEach((x, i) => {
      b.style(ST.solid); b.rect(x - 1, 270, 3, 50, R_DARK[2]); b.rect(x - 4, 317, 9, 3, R_DARK[1]); b.rect(x - 5, 256, 11, 2, R_DARK[1]); b.rect(x - 4, 258, 9, 11, R_DARK[0]);
      if (s.lit[i]) { b.style(ST.bulb); b.rect(x - 3, 259, 7, 9, GOLD); r.addLight({ x: x + 0.5, y: 263, color: [1, .45, .14], intensity: .8, radius: 130, kind: 'point', soft: true }); }
    });
    // one bird. It crosses the same sky every nine seconds
    const u = (T % 9) / 9, bx = Math.round(sim.cam.x + 700 - u * 780), by = 96 + Math.round(Math.sin(u * 9) * 6), w = Math.floor(T * 5) % 2;
    b.style(ST.back); b.rect(bx - 4, by - w * 2, 4, 1, R_DARK[0]); b.rect(bx, by, 2, 1, R_DARK[0]); b.rect(bx + 2, by - w * 2, 4, 1, R_DARK[0]);
    if (hash(1, 1) < 0) b.pixel(0, 0, GOLD);
  },
};

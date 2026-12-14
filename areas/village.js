// @ts-check
// WILLOWMERE. He is the first quest NPC and stands on a stone by the well. He cannot move, only say his line, and he
// watches the devs add, delete and test. Then a patch takes the stone away: he falls, and he can walk.
// The others never notice anything. They say the same things over and over.
import { DOG, ST, PEOPLE, hash, ROSE, OCHRE, INK, STEEL, PALE, GOLD, R_DARK } from '../kit.js';

import { drawBird } from '../puzzle.js';
const SPOT = 720, STONE = 272, GATE = 1868, FELIX = 500, LAMPS = [[1228, 200], [1004, 208], [612, 232]], FORGE = 1302, BURN = 5.5, MIRA = 1010, BRAM = 1330, TOBB = 1640;
const ME = 'YOU';
// the crow's way home over the roofs, and what it has picked up from the neighbours
const DUCK = 826;
const PERCH = [[1228, 200], [1010, 208], [884, 192], [762, 208], [600, 232]], CAW = ['CAW! Two coppers!', 'CAW! Level 5! Level 5!', 'CAW! Lovely sunset, lad!', 'CAW! Looks like rain!'];
/** @type {any} */
export default {
  keep: ['q1', 'q2', 'out'], gates: [[1896, 216, 12, 104]], id: 'village', width: 2560, start: SPOT, exit: 2500, next: 'fields', music: 'village', safe: true,
  zones: { cobble: { tone: '#574a4c', top: 'top', pattern: 'courses', cell: [26, 9] }, wood: { tone: '#5a4032', top: 'top', pattern: 'boards', cell: [40, 8] } },
  tones: { top: '#8f6446', leaf: '#6a7848', leaf2: '#7a7040' }, hedge: 'hills',
  ground: [[0, 2560, 320, 'cobble']],
  ledges: [[552, 680, 232, 'wood'], [728, 800, 208, 'wood'], [848, 920, 192, 'wood'], [968, 1040, 208, 'wood'], [1088, 1152, 216, 'wood'], [1200, 1264, 200, 'wood'], [1304, 1384, 216, 'wood'], [1232, 1288, 296, 'wood'], [1264, 1288, 280, 'wood'], [1520, 1568, 296, 'wood']],
  ladders: [[568, 232, 320], [1360, 216, 320]], rides: [], pistons: [], glitches: [], blinks: [], thorns: [],
  high: [[1750, 132]], flowers: [[1640, 254, 90, -370, 1], [1724, 176, 90, -330, 1]], checks: [],
  light: { key: { azimuth: 150, elevation: 40, color: '#f0a898', intensity: .62 }, fill: { near: .4, far: .5 }, haze: { color: '#7a5478', from: .14, to: .46 } },
  regions: [['house', 250, 220, 120, 80], ['ground', 100, 320, 480, 40], ['sky', 20, 20, 200, 80]],
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#8a5f78');
    b.add('sun', 'far', { box: [.3, .36, .0792, .22], kind: 'ellipse' }, '#f0b088', { role: 'light', emis: 40 });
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
  // the neighbours. One line each, for ever
  folk: [
    { who: 'anna', name: 'ANNA', x: 604, say: [[['ANNA', 'Evening, dear! Stew is on, if you are hungry!']]] },
    { who: 'lute', name: 'FELIX', x: FELIX, play: true, say: [[['FELIX', 'I am writing a song. It has one verse so far.']]] },
    { who: 'lila', name: 'LILA', x: 830, to: 930, v: 58, say: [[['LILA', 'You cannot catch me! Nobody can catch me!']]] },
    { who: 'pip', name: 'PIP', x: 806, to: 906, v: 58, say: [[['PIP', 'Wait for me, Lila! That is not fair!']]] },
    { who: 'rosa', name: 'GRANNY ROSA', x: 1126, water: true, say: [[['GRANNY ROSA', 'These tulips want a lot of water this year.']]] },
    { who: 'maid', name: 'ELSE', x: 1090, to: 1300, v: 26, say: [[['ELSE', 'Off to the well. Then the market. Then the well!']]] },
    { who: 'otto', name: 'OTTO', x: 1420, to: 1530, v: 22, say: [[['OTTO', 'Turnips as big as your head!']]] },
    { who: 'walker', name: 'HENRIK', x: 1480, to: 1700, v: 30, say: [[['HENRIK', 'Nice evening for a walk, neighbour.']]] },
    { who: 'guard', name: 'GUARD', x: 1834, say: [[['GUARD', 'Halt, player! Finish the two beginner quests first.'], ['GUARD', 'The roof lamps, and the bread thief.']]] },
  ],
  story: [
    { x: 1740, lines: [['GUARD', 'Halt, player! Finish the two beginner quests first.'], ['GUARD', 'The roof lamps, and the bread thief.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { day: 1, step: 'title', n: 0, q1: false, q2: false, lit: [false, false, false], tx: 1500, tgo: 1500, fire: 0, /** @type {any} */ crow: null, /** @type {any} */ stone: null, copies: 0, duck: false, lift: 0, /** @type {any} */ box: null, out: false };
    sim.objective = ''; const fresh = !(sim.data?.day > 1);
    if (fresh) { s.stone = sim.world.addSolid(SPOT - 16, STONE, 32, 320 - STONE); sim.place(SPOT, STONE); sim.bound = true; } else { s.day = 2; s.step = 'free'; s.duck = true; }
    const point = (/** @type {number} */ x, /** @type {number} */ y) => () => { sim.cOn = true; sim.point(x, y); }, felix = () => sim.folk.find((/** @type {any} */ f) => f.name === 'FELIX');
    const line = [[ME, 'Welcome to Willowmere, traveler! Looks like rain!'], [ME, 'Quest! Light our three roof lamps!'], ['TRAVELER', '(skip)']];
    const boxed = (/** @type {number} */ x, /** @type {number} */ y, /** @type {() => void} */ gone) => [{ do: () => { s.box = { x, y, f: false }; sim.sound('ui_select'); } }, { wait: 1.1 }, { do: () => { s.box.f = true; sim.sound('hit'); sim.cam.addTrauma(.25); gone(); } }, { wait: .25 }, { do: () => { s.box = null; } }, { wait: .5 }];
    const next = () => { s.step = 'come'; s.tx = SPOT + 330; s.tgo = SPOT + 46; sim.objective = ''; };
    // what the devs do between two travelers. He can only watch
    const SHOW = [
      () => sim.scene([{ do: point(980, 200) }, { cam: 960, t: 1.8 }, { say: [['DEV', 'this street looks empty. copy Mira.']] }, ...[1, 2, 3].flatMap((n) => [{ do: () => { s.copies = n; sim.sound('pickup', { pitch: .8 + n * .15 }); } }, { wait: .35 }]), { say: [['MIRA', 'Fresh bread! Two coppers!'], ['DEV 2', 'that is WAY too many Miras.']] }, { do: point(936, 290) }, ...boxed(906, 306, () => { s.copies = 0; }), { say: [['DEV', 'fine. add a duck.']] }, { do: () => { s.duck = true; sim.sound('land_hard'); sim.cam.addTrauma(.3); } }, { wait: 1.2 }, { cam: 'hero', t: 1.2 }], next),
      () => sim.scene([{ do: point(FELIX + 30, 250) }, { cam: FELIX + 40, t: 1.8 }, { say: [['FELIX', 'I am writing a song. It has one verse so far.'], ['DEV', 'does anybody ever talk to Felix?'], ['DEV 2', 'nobody. delete him.']] }, ...boxed(FELIX, 306, () => { felix().gone = true; }), { wait: .8 }, { cam: 'hero', t: 1.4 }, { say: [[ME, 'Felix?']] }], next),
      () => sim.scene([{ do: point(1060, 200) }, { cam: MIRA, t: 1.8 }, { say: [['DEV', 'testing. can they float?']] }, { do: () => { s.up = true; sim.sound('jump', { pitch: .6 }); } }, { until: () => s.lift >= 90 }, { say: [['MIRA', 'Fresh bread! Two coppers!'], ['DEV 2', 'ok. turn it off.']] }, { do: () => { s.up = false; } }, { until: () => s.lift <= 0 }, { do: () => { sim.sound('land_hard'); sim.cam.addTrauma(.5); } }, { wait: .7 }, { say: [['MIRA', 'Fresh bread! Two coppers!'], ['DEV', 'ship it. new patch going out.']] }, { do: point(SPOT + 40, 190) }, { cam: 'hero', t: 1.4 }], patch),
    ];
    const patch = () => { sim.music.hush(); sim.card('PATCH 1.1', '', 3, true); sim.sound('error'); sim.after2 = () => sim.scene([{ say: [['SYSTEM', 'patch 1.1: removed one old stone.']] }, { do: () => { sim.world.removeSolid(s.stone); s.stone = null; sim.sound('explosion', { pitch: 1.6 }); sim.cam.addTrauma(.4); } }, { wait: .9 }, { do: () => { sim.cam.addTrauma(.4); sim.sound('land_hard'); } }, { wait: 1.3 }, { say: [[ME, 'Ow.'], [ME, '...I moved.']] }], () => { s.day = 2; s.step = 'free'; s.tx = s.tgo = 1500; sim.bound = false; sim.cOn = false; sim.music.hush(false); sim.objective = 'You can move!'; sim.hint('ARROWS to walk. SPACE to jump. E to talk.'); sim.save(SPOT); }); };
    const goal = s.goal = () => { const n = +s.q1 + +s.q2; sim.objective = n === 2 ? 'The gate is open. Go!' : `Beginner quests: ${n} of 2`; if (n === 2) sim.open(0); };
    const won = () => { s.step = 'free'; goal(); sim.sound('pickup'); sim.save(sim.ctl.anim.x); if (s.q1 && s.q2) sim.hint('Both quests done. The gate is open!'); };
    s.won = won;
    sim.uses = [
      { x: SPOT, y: STONE, r: 20, label: 'say your line', on: () => s.step === 'greet', act: () => { sim.talk(line); s.step = 'said'; sim.after = () => { s.tgo = 1780; const f = SHOW[s.n++]; f(); }; } },
      { x: FORGE, r: 9, label: 'take a flame', on: () => s.step === 'flame', act: () => { s.step = 'lamps'; s.fire = BURN + 2; sim.sound('ignite'); sim.objective = 'Light the lamps on the roofs!'; } },
      ...LAMPS.map(([x, y], i) => ({ x, y, r: 16, label: 'light the lamp', on: () => s.step === 'lamps' && !s.lit[i], act: () => { s.lit[i] = true; s.fire = BURN; sim.sound('ignite'); const n = s.lit.filter((v) => !v).length; if (n) sim.objective = n === 2 ? 'Two more lamps!' : 'One more lamp!'; else { s.fire = 0; s.q1 = true; won(); } } })),
      { x: MIRA, r: 18, label: 'talk to Mira', on: () => true, act: () => { const go = s.step === 'free' && !s.q2; sim.talk(go ? [['MIRA', 'Fresh bread! Two coppers!'], ['MIRA', 'Quest! Stop the bread thief!']] : [['MIRA', 'Fresh bread! Two coppers!']]); if (go) { s.step = 'crow'; s.crow = { x: MIRA - 24, y: 300, i: 0, dir: 1 }; sim.after = () => { sim.sound('jump', { pitch: 1.8 }); sim.objective = 'Catch the crow!'; sim.hint('There is a ladder by the smithy.'); }; } } },
      { x: BRAM, r: 18, label: 'talk to Bram', on: () => s.step !== 'flame', act: () => { const go = s.step === 'free' && !s.q1; sim.talk([['BRAM', 'Need a blade sharpened? Come back at level 5!'], ...(go ? [['BRAM', 'Quest! Take my fire. Light the three roof lamps!']] : [])]); if (go) { s.step = 'flame'; sim.after = () => { sim.objective = 'Take a flame from the smithy.'; }; } } },
      { x: TOBB, r: 18, label: 'talk to Tobb', on: () => true, act: () => sim.talk([['TOBB', 'Lovely sunset, lad.']]) },
      { x: SPOT, r: 14, label: 'look at your spot', on: () => s.day === 2 && s.step === 'free', act: () => sim.talk([[ME, 'I stood here my whole life.']]) },
      { x: DUCK, r: 14, label: 'look at the duck', on: () => s.duck && s.day === 2, act: () => sim.talk([['DUCK', '...']]) },
    ];
    s.begin = () => { sim.moved = true; s.step = 'wait'; sim.sound('ui_select'); sim.scene([{ cam: 1640, t: .8 }, { do: () => { sim.tell(['', 'There is a village called Willowmere.']); sim.tell(['', 'By the well stands the very first quest NPC. He never moves.']); } }, { cam: SPOT + 30, t: 5 }, { cam: 'hero', t: 1 }], next); };
  },
  /** @param {any} sim @param {number} x */
  resume(sim) { const s = sim.v; s.day = 2; s.step = 'free'; s.duck = true; s.lit.fill(s.q1); sim.bound = false; if (s.stone) { sim.world.removeSolid(s.stone); s.stone = null; } s.goal(); sim.after2 = null; s.felix = true; },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; if (s.day === 2) { const f = sim.folk.find((/** @type {any} */ q) => q.name === 'FELIX'); f.gone = true; }
    if (s.step === 'title') { if (sim.hit('confirm') || sim.hit('interact') || sim.hit('jump') || sim.hit('right') || sim.hit('left') || (sim.demo && sim.t > 1)) s.begin(); return; }
    if (s.stone && s.step === 'greet' && !s.tried && (sim.hit('left') || sim.hit('right') || sim.hit('jump'))) { s.tried = true; sim.hint('You cannot move. You are an NPC. Press E to say your line.'); sim.sound('error'); }
    const d = s.tgo - s.tx, v = 130 * dt; s.tx += Math.abs(d) < v ? d : Math.sign(d) * v; s.tv = Math.abs(d) < v ? 0 : Math.sign(d);
    if (s.step === 'come' && s.tv === 0) { s.step = 'greet'; sim.objective = 'Say your line.'; }
    s.lift = s.up ? Math.min(90, s.lift + 46 * dt) : s.lift > 0 ? Math.max(0, s.lift - (s.fall = (s.fall ?? 0) + 700 * dt) * dt) : 0;
    if (s.step === 'lamps' && !sim.frozen && (s.fire -= dt) <= 0) { s.step = 'flame'; sim.sound('splash'); sim.objective = 'Take a flame from the smithy.'; sim.hint('The flame went out!'); }
    const c = s.crow;
    if (c && s.step === 'crow' && sim.hold <= 0) {                     // it waits until he is close, then goes one roof on
      const [px, py] = PERCH[c.i], dx = px - c.x, dy = py - c.y, d = Math.hypot(dx, dy), v = 250 * dt; c.fly = d > 2;
      if (d > v) { c.x += dx / d * v; c.y += dy / d * v; if (Math.abs(dx) > 2) c.dir = Math.sign(dx); } else { c.x = px; c.y = py; c.dir = Math.sign(A.x - c.x) || 1; }
      if (!c.fly && Math.abs(A.x - c.x) < 44 && Math.abs(A.y - c.y) < 34) {
        if (c.i < PERCH.length - 1) { sim.tell(['CROW', CAW[c.i]]); c.i++; sim.sound('jump', { pitch: 1.8 }); }
        else { c.gone = 1; s.q2 = true; s.won(); sim.tell(['MIRA', 'Fresh bread! Two coppers!']); }
      }
    }
    if (c?.gone) { c.fly = true; c.dir = 1; c.x += 170 * dt; c.y -= 110 * dt; }
    if (A.x > GATE + 60 && !s.out) {
      s.out = true; sim.objective = ''; s.tx = SPOT + 300; s.tgo = SPOT + 46; sim.music.hush();
      sim.scene([{ cam: SPOT + 30, t: 3 }, { wait: 1.4 }, { say: [['TRAVELER', '...'], ['TRAVELER', 'hello? where is the quest guy?']] }, { cam: 'hero', t: 2.4 }, { say: [['GUARD', 'Halt, player! Finish the two beginner quests first.'], [ME, 'Player. Me.']] }, { walk: GATE + 110 }], () => sim.music.hush(false));
    }
  },
  /** where the autopilot wants to be @param {any} sim */
goal(sim) { const s = sim.v; return s.step === 'flame' ? FORGE : s.step === 'lamps' ? LAMPS[s.lit.indexOf(false)][0] : s.step === 'crow' ? PERCH[s.crow.i][0] : s.step !== 'free' ? SPOT : sim.ctl.anim.y < 234 && !s.stone && !(s.q1 && s.q2) ? 505 : !s.q1 ? BRAM : !s.q2 ? MIRA : 2560; },
  /** up the ladder first, when the way is over the roofs @param {any} h */
  route(h) { const s = h.sim.v; return (s.step === 'lamps' || s.step === 'crow') && h.sim.ctl.anim.y > 260 ? [[Infinity, { climb: 'up', x: 1364 }]] : []; },
  /** @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const s = sim.v, T = sim.t, b = r.batch, P = PEOPLE, face = (/** @type {number} */ x) => (A.x > x ? 1 : -1);
    if (s.tx < 1700 && s.step !== 'title' && (s.day === 1 || s.out)) { const p = P.traveler.pose; p.turn = s.tv || (SPOT > s.tx ? 1 : -1); p.legs = s.tv ? 'walk' : 'stand'; p.stride = (s.tx / 34) % 1; const hop = !s.tv ? T % 1.3 : 9, up = hop < 0.45 ? Math.round(Math.sin(hop / 0.45 * Math.PI) * 11) : 0; p.air = up; P.traveler.build(); P.traveler.draw(r, Math.round(s.tx), 320 - up); }
    if (s.stone) { b.style(ST.solid); b.rect(SPOT - 16, STONE, 32, 48, STEEL[0]); b.rect(SPOT - 18, STONE, 36, 5, STEEL[2]); b.rect(SPOT - 18, STONE, 36, 1, STEEL[3]); b.rect(SPOT - 19, 314, 38, 6, STEEL[1]); for (const [x, y, w] of [[-12, 12, 10], [2, 18, 11], [-9, 27, 14], [1, 36, 12]]) b.rect(SPOT + x, STONE + y, w, 1, R_DARK[3]); const y = STONE - 46 + Math.floor(T * 2) % 2 * 2; b.style(ST.glow); b.rect(SPOT - 2, y, 5, 10, GOLD); b.rect(SPOT - 2, y + 12, 5, 4, GOLD); }
    for (const [x, on] of /** @type {[number, boolean][]} */ ([[MIRA, s.step === 'free' && !s.q2], [BRAM + 14, s.step === 'free' && !s.q1]])) if (on && s.day === 2) { const y = 276 + Math.floor(T * 2) % 2 * 2; b.style(ST.glow); b.rect(x - 2, y, 4, 8, GOLD); b.rect(x - 2, y + 10, 4, 3, GOLD); }
    if (s.duck) { b.style(ST.solid); const x = DUCK; b.rect(x - 11, 312, 24, 8, STEEL[1]); b.rect(x - 11, 312, 24, 2, STEEL[3]); b.rect(x - 8, 300, 17, 10, GOLD); b.rect(x - 11, 298, 5, 6, GOLD); b.rect(x + 2, 289, 10, 11, GOLD); b.rect(x + 12, 293, 5, 3, OCHRE[2]); b.rect(x + 8, 292, 2, 2, INK); b.rect(x - 5, 303, 8, 3, OCHRE[3]); b.rect(x - 2, 310, 2, 2, OCHRE[2]); b.rect(x + 4, 310, 2, 2, OCHRE[2]); }
    void DOG; for (let i = 0; i < s.copies; i++) { const p = P.mira.pose; p.legs = 'stand'; p.turn = -1; p.hands.fill(NaN); if (T % 4 < 2) p.hands.set([8, 20 + (Math.floor(T * 6) % 2) * 2, NaN, NaN]); P.mira.build(); P.mira.draw(r, 888 + i * 18, 320); }
    for (const [R, x, wave] of /** @type {any[]} */ ([[P.mira, MIRA, 1], [P.bram, BRAM + 14, 2], [P.tobb, TOBB, 0]])) {
      const p = R.pose; p.legs = 'stand'; p.turn = Math.abs(A.x - x) < 70 ? face(x) : -1; p.breath = Math.sin(T * 1.8 + x) > 0.4 ? 1 : 0; p.blink = (T + x) % 3.7 < 0.12 ? 1 : 0; p.hands.fill(NaN);
      if (wave === 1 && T % 4 < 0.9) p.hands.set([8, 20 + (Math.floor(T * 6) % 2) * 2, NaN, NaN]);
      if (wave === 2) p.hands.set(T % 4 < 3.6 ? [9, 20 - Math.floor(T * 2) % 2 * 9, 5, 12] : [9, 11, 5, 12]);      // the same horseshoe, every second
      R.build(); R.draw(r, x, 320 - (wave === 1 ? Math.round(s.lift) : 0));
    }
    b.style(ST.prop); b.rect(BRAM - 8, 308, 16, 5, STEEL[0]); b.rect(BRAM - 4, 313, 8, 7, R_DARK[2]); b.rect(MIRA - 40, 304, 30, 4, PALE[1]); b.rect(MIRA - 38, 308, 3, 12, R_DARK[3]); b.rect(MIRA - 14, 308, 3, 12, R_DARK[3]);
    for (let i = 0; i < 3; i++) { b.rect(MIRA - 37 + i * 9, 300, 7, 4, PALE[2]); b.rect(MIRA - 36 + i * 9, 299, 5, 1, PALE[3]); }
    LAMPS.forEach(([x, Y], i) => {
      b.style(ST.solid); b.rect(x - 1, Y - 34, 3, 34, R_DARK[2]); b.rect(x - 4, Y - 3, 9, 3, R_DARK[1]); b.rect(x - 5, Y - 48, 11, 2, R_DARK[1]); b.rect(x - 4, Y - 46, 9, 11, R_DARK[0]);
      if (s.lit[i]) { b.style(ST.bulb); b.rect(x - 3, Y - 45, 7, 9, GOLD); r.addLight({ x: x + 0.5, y: Y - 41, color: [1, .45, .14], intensity: .8, radius: 130, kind: 'point', soft: true }); }
    });
    // little flags from roof to roof
    b.style(ST.prop); for (const [a, z, y0, y1] of [[680, 728, 232, 208], [800, 848, 208, 192], [920, 968, 192, 208], [1040, 1088, 208, 216], [1152, 1200, 216, 200], [1264, 1304, 200, 216]]) for (let x = a; x < z; x += 3) { const u = (x - a) / (z - a), y = Math.round(y0 + (y1 - y0) * u + 4 + Math.sin(u * Math.PI) * 12), k = (x - a) / 3; b.rect(x, y, 3, 1, R_DARK[3]); if (k % 3 === 1) { const c = [ROSE[3], OCHRE[3], STEEL[3]][(k / 3 | 0) % 3], w = Math.sin(T * 3 + x) > .3 ? 1 : 0; b.rect(x - 1 + w, y + 1, 5, 2, c); b.rect(x + w, y + 3, 3, 2, c); b.rect(x + 1 + w, y + 5, 1, 1, c); } }
    if (s.step === 'flame') { const k = Math.floor(T * 8) % 2; b.style(ST.glow); b.rect(FORGE - 3, 311 - k, 7, 9 + k, 0xe8702c); b.rect(FORGE - 1, 314 - k, 3, 6 + k, GOLD); r.addLight({ x: FORGE, y: 310, color: [1, .4, .1], intensity: .7, radius: 80, kind: 'point', soft: true }); }
    if (s.step === 'lamps') { const k = Math.floor(T * 10) % 2, x = Math.round(A.x + A.facing * 9), y = Math.round(A.y - 17), big = s.fire > 2.5 || k ? 1 : 0; b.style(ST.solid); b.rect(x, y, 2, 8, PALE[1]); b.style(ST.glow); b.rect(x - 1, y - 5 - k, 4, 5 + k, 0xe8702c); if (big) b.rect(x, y - 3, 2, 3, GOLD); r.addLight({ x, y: y - 4, color: [1, .45, .12], intensity: .3 + Math.min(1, s.fire / BURN) * .5, radius: 90, kind: 'point', soft: true }); }
    if (s.crow && s.crow.y > -40) {
      const c = s.crow, d = c.dir, x = Math.round(c.x), y = Math.round(c.y) - (c.fly ? 11 : 17); drawBird(b, c.x, c.y, d, c.fly, T, R_DARK[0], R_DARK[2]);
      if (!c.gone) { b.rect(d > 0 ? x + 8 : x - 17, y, 9, 5, OCHRE[2]); b.rect(d > 0 ? x + 8 : x - 17, y, 9, 1, OCHRE[3]); }
    }
    // one bird. It crosses the same sky every nine seconds
    const u = (T % 9) / 9, bx = Math.round(sim.cam.x + 700 - u * 780), by = 96 + Math.round(Math.sin(u * 9) * 6), w = Math.floor(T * 5) % 2;
    b.style(ST.back); b.rect(bx - 4, by - w * 2, 4, 1, R_DARK[0]); b.rect(bx, by, 2, 1, R_DARK[0]); b.rect(bx + 2, by - w * 2, 4, 1, R_DARK[0]);
    if (hash(1, 1) < 0) b.pixel(0, 0, GOLD);
  },
  /** @param {any} sim @param {any} r */
  fx(sim, r) { const q = sim.v.box; if (q) sim.marquee(r.fx, q.x, q.y, q.f); },
  /** how long the flame still burns @param {any} sim @param {any} ui */
  ui(sim, ui) { const s = sim.v; if (s.step !== 'lamps') return; const A = sim.ctl.anim, x = Math.round(A.x - sim.cam.x - 21), y = Math.round(A.y - 46), w = Math.round(40 * Math.max(0, Math.min(1, s.fire / BURN))); ui.rect(x, y, 42, 6, INK, 1); ui.rect(x + 1, y + 1, w, 4, s.fire < 2.5 && sim.tick % 10 < 5 ? 0xffffff : 0xe8702c, 1); },
};

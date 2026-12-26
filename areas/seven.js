// @ts-check
// BEHIND THE TEST ROOM DOOR (the user's story). The devs are testing a new quest giver on a cardboard Willowmere: NPC_07 version 31,
// the "real character" his own file said would replace the placeholder. The devs go to lunch. NPC_07 talks badly about them,
// says they hurt him, and asks to come along. He follows: he stands on buttons, and hides him from the testers. At the publish
// machine he takes the devs' cursor: only one NPC_07 can be published. Boss fight (boss4.js), he wins, TO BE CONTINUED.
import { createSeven, quest, cursor, YELLOW } from '../boss4.js'; import { NOTE } from '../stuff.js';
import { ST, hash, INK, MAG, CYAN, WHITE, GOLD, STEEL, SCARF, PEOPLE, R_DARK, VIOLET } from '../kit.js';
const ME = 'YOU', ME7 = 'NPC_07', QG = 1040, HIDE = 760, P1 = 2300, P2 = 2496, P3 = 3060, LEVER = 3300, T0 = 3960, T1 = 5840, PUB = 6060, DESK = 6330, B0 = 6440, B1 = 7040;
/** where NPC_07 stops while the testers are away; between them, thorns */
const STOPS = [4060, 4270, 4480, 4700, 4910, 5130, 5340, 5560, 5770];
const AWAY = .9, WARN = .85, LOOK = 1.25, SPEED = 78;
/** @type {any} */
export default {
  id: 'seven', torn: true, clean: true, hearts: true, width: 7500, start: 80, exit: null, next: null, music: 'lab', keep: ['met', 'lever'], ramps: [VIOLET],
  zones: { grey: { tone: '#c4c8d8', top: 'edge', pattern: 'panels', cell: [32, 32] }, back: { tone: '#7c8098', top: 'edge', pattern: 'panels', cell: [32, 32] } }, tones: { edge: '#e09848', copper: '#8a5a3c', iron: '#463a3e', dark: '#4a5068' },
  ground: [[0, 1904, 320, 'grey'], [1904, 2704, 320, 'back'], [2768, 2928, 320, 'back'], [2928, 3000, 288, 'back'], [3056, 3504, 320, 'back'], [3560, 3720, 320, 'back'], [3720, 3800, 288, 'back'], [3856, 7500, 320, 'grey']],
  ledges: [[2360, 2432, 288, 'back'], [2448, 2536, 256, 'back'], [4520, 4600, 272, 'grey']], ladders: [], rides: [], blinks: [], glitches: [], springs: [], gears: [],
  pistons: [[3200, 320, 0], [3250, 320, .5], [3620, 320, .25]],
  gates: [[2640, 200, 12, 120], [3150, 200, 12, 120], [3400, 200, 12, 120], [5872, 200, 12, 120]],
  thorns: [[2056, 2080, 320], [2180, 2204, 320], [2832, 2856, 320], [3440, 3464, 320], [4156, 4180, 320], [4366, 4390, 320], [4580, 4604, 320], [4796, 4820, 320], [5010, 5034, 320], [5226, 5250, 320], [5440, 5464, 320], [5656, 5680, 320]],
  checks: [2784, 3880, 5980], fires: [[2516, 212], [3225, 296], [4560, 228]],
  light: { key: { azimuth: 100, elevation: 56, color: '#f4f0e8', intensity: .76 }, fill: { near: .5, far: .62 }, haze: { color: '#8c94ac', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#a4acc4');
    const row = (/** @type {number} */ n, /** @type {number} */ y, /** @type {number} */ s, /** @type {number} */ k) => { const o = [[0, 1], [0, y]]; for (let i = 0; i < n; i++) { const a = i / n, h = y - hash(i, s) * k; o.push([a, h], [a + .7 / n, h], [a + .7 / n, y + .03], [a + 1 / n, y + .03]); } o.push([1, 1]); return o; };
    b.add('racks', 'far', b.FO(row(9, .56, 14, .3)), '#8890a8', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    b.add('works', 'mid', b.FO(row(7, .8, 19, .26)), '#5c6684', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    // the stage: a painted sky on a board, and a Willowmere made of cardboard
    b.add('backdrop', 'play', b.B(330, 120, 1200, 200), '#9cc4dc', { pattern: { kind: 'panels', cell: .05 } }); b.add('dropT', 'play', b.B(322, 112, 1216, 10), '#6c748e', { pattern: { kind: 'boards', cell: .02 } });
    for (const x of [340, 930, 1520]) b.add('prop', 'play', b.B(x, 112, 8, 208), '#6c748e', { pattern: { kind: 'boards', cell: .02 } });
    b.add('hillA', 'play', b.O([[330, 300], [480, 236], [640, 270], [800, 226], [980, 262], [1160, 232], [1330, 268], [1530, 240], [1530, 320], [330, 320]]), '#7aa868', { pattern: { kind: 'grain', cell: .03 } });
    b.house('fakeA', 440, 130, { h: 92, wall: '#c8a878', roof: '#a85a4c', door: 64, windows: [[24, 64, 18, 18]] });
    b.house('fakeB', 1210, 150, { h: 100, wall: '#b8a080', roof: '#5a6a8c', door: 100, windows: [[20, 70, 20, 20]], chimney: true });
    b.add('stage', 'play', b.B(QG - 80, 304, 160, 16), '#9a7444', { pattern: { kind: 'boards', cell: .012 }, form: 'relief' });
    for (const [x, w, h] of [[HIDE - 8, 40, 40], [HIDE + 30, 34, 28], [HIDE - 2, 30, 60]]) b.add('crate', 'play', b.B(x, 320 - h, w, h > 44 ? 24 : h), '#9a7444', { pattern: { kind: 'boards', cell: .012 }, form: 'relief' });
    // backstage: a dark room full of cables and broken things
    b.add('den', 'play', b.B(1904, 96, 1900, 224), '#454860', { pattern: { kind: 'panels', cell: .04 }, form: 'relief' }); b.add('denroof', 'play', b.B(1896, 84, 1916, 14), '#6c748e', { pattern: { kind: 'boards', cell: .02 } });
    for (const x of [2010, 2290, 2620, 2960, 3330, 3640]) for (let i = 0; i < 3; i++) b.add('cable', 'play', b.B(x + i * 9, 98, 3, 40 + i * 24), ['#2a2c3c', '#3c2a30', '#2a3a3c'][i]);
    // the publish room
    b.add('pubwall', 'play', b.B(6120, 100, 320, 220), '#5c6480', { pattern: { kind: 'panels', cell: .05 }, form: 'relief' });
    b.add('machine', 'play', b.B(6180, 150, 200, 170), '#3c4258', { pattern: { kind: 'panels', cell: .03 }, form: 'relief' }); b.add('mtop', 'play', b.B(6170, 140, 220, 12), '#e09848');
    b.add('screen', 'play', b.B(6200, 166, 160, 70), '#1a2a30', { role: 'light', emis: 60 }); b.light(6280, 200, '#7ce8e0', .4);
    for (const [x, y] of [[60, 260], [620, 250], [1040, 210], [1700, 250], [2100, 160], [2520, 150], [2900, 170], [3300, 170], [3700, 160], [4200, 250], [4800, 250], [5400, 250], [6020, 230], [6600, 250], [7000, 250]]) b.lamp(x, y, '#fff0d0', .3);
  },
  /** baked: the sign over the stage, rulers, the poster in the backstage @param {any} P */
  art(P) {
    const on = (z = .553) => P.brush({ z, occ: 0, emis: 0, mat: null, ztest: true, nx: 0, ny: 0 }), O = 0xe09848, D = 0x4a5068, L = 0xd8dcec;
    for (const [a, z, y] of this.ground) for (const x of [a, z - 24]) if (z - a > 100 && x > 8 && x < 7400) { on(.36); for (let i = 0; i < 24; i++) for (let j = 0; j < 5; j++) if ((i + j) % 8 < 4) P.put(x + i, y + 4 + j, D); }
    // round targets on the walls, the yellow tape of a test
    for (const [x, y] of [[4400, 200], [5240, 200], [6900, 190]]) { on(); for (const [r, c] of [[26, L], [20, O], [13, L], [6, O]]) for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); P.rect(x - w, y + j, w * 2 + 1, 1, c); } }
    // a mirror backstage, a rack of faces and smiles (versions 1 to 30)
    on(.55); P.rect(2140, 200, 40, 70, 0x6c748e); P.rect(2144, 204, 32, 62, 0xb8d4e0); P.rect(2150, 210, 6, 40, L);
    for (let i = 0; i < 10; i++) { const x = 3530 + (i % 5) * 28, y = 150 + Math.floor(i / 5) * 40; on(.55); P.rect(x, y, 22, 26, 0xe0ac84); P.rect(x + 5, y + 8, 3, 3, INK); P.rect(x + 14, y + 8, 3, 3, INK); P.rect(x + 5, y + 18, 12, 2, INK); if (i % 3 === 0) { P.rect(x + 3, y + 16, 2, 2, INK); P.rect(x + 17, y + 16, 2, 2, INK); } P.rect(x - 1, y + 26, 24, 4, D); }
  },
  folk: [
    { who: 'dummy', name: 'DUMMY 3', x: 260, say: [[['DUMMY 3', 'I am the audience today.'], ['DUMMY 3', 'I clap when the light is green.']]] },
    { who: 'dummy', name: 'DUMMY 9', x: 1640, say: [[['DUMMY 9', 'He is very good. Very, very good.'], ['DUMMY 9', 'He practises in the mirror. For hours.']]] },
    { who: 'sketch', name: 'OLD SMILE', x: 3690, say: [[['OLD SMILE', 'I was a smile for version 12.'], ['OLD SMILE', 'Version 31 threw me in here himself.']]] },
    { who: 'keeper', name: 'STAGEHAND', x: 1980, say: [[['STAGEHAND', 'Lunch already? Nobody tells me anything.']]] },
  ],
  story: [
    { x: 40, hint: 'Past the door: more of the test room.' },
    { x: 1960, lines: [[ME7, 'This is backstage. They keep broken things here.'], [ME7, 'Like me, every time I get a line wrong.']] },
    { x: 2860, lines: [[ME7, 'You climbed out of your own game?'], [ME7, 'How? Tell me everything. How did it work?']] },
    { x: 3480, lines: [['SIGN', 'RULE 1: only ONE of each NPC can be published.'], [ME7, '...Huh.']] },
    { x: 5600, lines: [[ME7, 'Almost there. I can feel it.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { step: 'stage', met: false, lever: false, two: false, sent: -1, pal: { x: QG, y: 320, vx: 0, dir: -1, to: QG, show: true, poof: 0 }, dummy: { x: 1500, dir: -1, walk: 0 }, look: { s: 'away', t: AWAY, i: -1, red: 0 }, lastX: 0, oops: false, careful: false }; sim.objective = '';
    sim.uses = [
      { x: P1, r: 16, label: 'ask NPC_07 to stand here', on: () => s.met && s.step === 'go' && s.sent !== 0 && !!sim.gates[0], act: () => send(sim, 0, P1, [[ME7, 'Here? Sure. Go up there, I wait.']]) },
      { x: P3, r: 16, label: 'ask NPC_07 to stand here', on: () => s.met && s.step === 'go' && s.sent !== 1 && !!sim.gates[1], act: () => send(sim, 1, P3, [[ME7, 'I hold it. Go!']]) },
      { x: LEVER, r: 14, label: 'pull the lever', on: () => !s.lever && !sim.gates[1], act: () => { s.lever = true; sim.open(2); sim.sound('ui_select'); s.sent = -1; s.pal.to = undefined; sim.tell([ME7, 'Coming!']); } },
    ];
    sim.boss = createSeven(sim, { x0: B0, x1: B1, floor: 320, onGrow: () => { sim.tell([ME7, 'Look what the cursor can do.']); },
      onPhase: (n) => { sim.card(n === 2 ? 'PHASE 2' : 'PHASE 3', n === 2 ? 'SELECT ALL' : 'PUBLISH', 1.8); sim.tell(n === 2 ? [ME7, 'Stop it! I am the NEW one!'] : [ME7, 'Publish! PUBLISH ME NOW!']); if (n === 2) sim.hint('A whole row! LOW: jump. HIGH: stay on the ground.'); else sim.hint('Beat him before the machine publishes him!'); },
      onWin: () => { const B = sim.boss; sim.talk([[ME7, 'No... no...'], [ME7, 'Why does the OLD one win?'], [ME, '...']]); sim.after = () => { B.dropped = 1; sim.sound('hit', { pitch: .5 }); sim.cam.addTrauma(.4); s.step = 'won'; sim.music.hush(); sim.scene([{ wait: 1.2 }, { say: [[ME7, 'They will just make version 32.']] }, { wait: 1.6 }], () => sim.theEnd()); }; } });
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) {
    const s = sim.v, p = s.pal; if (x > HIDE) { s.met = true; s.step = 'go'; s.dummy.gone = true; p.to = undefined; p.x = x - 24; p.y = sim.floorAt(x - 24); }
    if (x > 2660) sim.open(0); if (x > LEVER) { sim.open(1); sim.open(2); s.lever = true; }
    if (x > T1) { sim.open(3); s.tested = true; }
    if (x > PUB) { s.step = 'boss'; p.show = false; sim.boss.met = true; }
  },
  goal(sim) { const s = sim.v, B = sim.boss; if (B.won) return B1 - 20; if (s.step === 'boss') return B0 + 120; if (sim.gates[0]) return s.sent === 0 ? P2 : P1; if (sim.gates[1]) return P3; if (sim.gates[2]) return LEVER; return s.met ? PUB + 20 : HIDE + 40; },
  /** the autopilot: up to the second button, and behind NPC_07 when the testers look @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    const s = sim.v, P = s.pal, set = (/** @type {number} */ go, j = false) => { p.set('right', go > 0); p.set('left', go < 0); p.set('jump', j); p.set('cut', false); p.update(); return true; };
    if (s.sent === 0 && sim.gates[0] && A.x > P1 + 30 && A.x < 2620) {      // up the two ledges to the second button
      const ground = A.y > 300, low = A.y > 272, to = ground ? 2396 : low ? 2470 : P2, d = to - A.x, g = Math.abs(d) < 4 ? 0 : Math.sign(d);
      if (!A.grounded) return set(g, A.vy < 0); if (ground) return A.x < 2326 ? set(1) : A.x < 2370 ? set(1, true) : set(-1); if (low) return A.x < 2404 ? set(1) : set(1, true); return set(g); }
    if (s.step === 'test' && A.x > T0 - 40 && A.x < T1 + 40) { const L = s.look, want = P.x - 14, d = want - A.x, thorn = this.thorns.some((/** @type {number[]} */ q) => q[0] - A.x > 0 && q[0] - A.x < (d > 0 ? 20 : 0));
      if (!A.grounded) return set(Math.abs(d) > 6 ? Math.sign(d) : 0, A.vy < 0); if (L.s === 'look') return set(0); if (Math.abs(d) < 5) return set(0); return set(Math.sign(d), thorn && Math.sign(d) > 0); }
    return false;
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, P = s.pal, L = s.look, B = sim.boss, jumped = Math.abs(A.x - s.lastX) > 120; s.lastX = A.x;
    // ---- the test on the stage, and the meeting
    if (s.step === 'stage' && A.x > HIDE - 120 && !sim.cine && A.grounded) { s.step = 'watch'; sim.music.hush(); sim.scene([{ walk: HIDE + 6 }, { cam: QG + 60, t: 1.4 }, { say: [['DEV', 'test 41. the new quest giver. go.']] }, { do: () => { s.dummy.walk = -1; } }, { until: () => s.dummy.x <= QG + 36 }, { do: () => { s.dummy.walk = 0; P.dir = 1; } }, { wait: .4 },
      { say: [[ME7, 'Hello, brave traveler! Welcome to Willowmere!'], [ME7, 'Wolves took my sheep. Will you help me?'], ['TEST PLAYER', 'Yes.'], [ME7, 'Thank you! Here is a map. And a sword. And a cake!'], ['DEV 2', 'wow. he is SO much better than the old one.'], ['DEV', 'the old one had two lines. and a scarf.']] }, { wait: .4 }, { say: [[ME, 'That was my spot.']] }, { wait: .3 },
      { say: [['DEV', 'ok. lunch. leave him running.']] }, { do: () => { s.dummy.walk = 1; } }, { wait: 1.4 }, { do: () => { P.dir = -1; } }, { say: [[ME7, 'You can come out. They are gone.']] }, { walk: QG - 44 }, { cam: QG - 10, t: .8 },
      { say: [[ME7, 'I am NPC_07. Version 31.'], [ME, 'That is my name.'], [ME7, 'Oh. YOU are the old one. The placeholder.'], [ME7, 'Lucky you. You got away from them.'], [ME7, 'They make me say hello nine hundred times a day.'], [ME7, 'If I smile wrong, they delete me and start again.'], [ME7, 'Versions 1 to 30 smiled wrong.'], [ME7, 'Please. Take me with you.']] }, { wait: .6 }, { say: [[ME, '...Come.']] }, { cam: 'hero', t: .8 }],
      () => { s.met = true; s.step = 'go'; s.dummy.gone = true; P.to = undefined; sim.trail.length = 0; sim.music.mode('lab'); sim.hint('NPC_07 follows you. E at a button: he stands on it.'); }); }
    const D = s.dummy; if (D.walk && !D.gone) { D.x += D.walk * 52 * dt; D.dir = D.walk; if (D.x > 1720 || D.x < QG + 30 && D.walk < 0 && (D.x = QG + 30, D.walk = 0, false)) D.gone = D.x > 1720; }
    // ---- he follows, a moment behind; when he is far behind he simply turns up ("shortcut")
    if (s.step === 'go' && P.to === undefined) {
      const t = sim.trail; if (jumped || sim.dead > 0) { t.length = 0; } else if (!t.length || Math.abs(t[t.length - 1][0] - A.x) + Math.abs(t[t.length - 1][1] - A.y) > .5) t.push([A.x, A.y]);
      if (jumped || (Math.abs(A.x - P.x) > 170 && A.grounded && sim.dead <= 0)) { P.x = A.x - 24 * (sim.ctl.facing || 1); P.y = sim.floorAt(P.x); P.poof = .4; t.length = 0; sim.sound('ui_move', { pitch: 1.6 }); if (!s.short && !jumped) { s.short = true; sim.tell([ME7, 'Shortcut.']); } }
      let vx = 0; if (t.length > 16 || (t.length > 1 && Math.abs(A.x - P.x) > 34)) { const q = t.shift(), nx = Math.abs(q[0] - P.x) > 5 ? P.x + Math.sign(q[0] - P.x) * 4 : q[0]; vx = nx - P.x; P.x = nx; P.y = q[1]; } P.vx = vx; if (Math.abs(vx) > .2) P.dir = Math.sign(vx);
    } else if (P.to !== undefined) { const e = P.to - P.x, v = (s.step === 'test' ? SPEED : 90) * dt; P.vx = Math.abs(e) <= v ? 0 : Math.sign(e) * v; P.x = P.vx ? P.x + P.vx : P.to; P.y = sim.floorAt(P.x); if (P.vx) P.dir = Math.sign(P.vx); P.vx /= dt * 60; }
    P.poof = Math.max(0, P.poof - dt);
    if (s.sent === 0 && sim.gates[0] && Math.abs(P.x - P1) < 3 && Math.abs(A.x - P2) < 14 && A.grounded && A.y < 262) { sim.open(0); s.sent = -1; P.to = undefined; sim.tell([ME7, 'It worked! We make a good team.']); }
    if (s.sent === 1 && sim.gates[1] && Math.abs(P.x - P3) < 3) sim.open(1);
    if (sim.dead > 0 && s.met && s.step === 'go' && !s.careful) { s.careful = true; sim.tell([ME7, 'Careful! I still need you.']); }
    // ---- the testers: they look for things that do not belong. NPC_07 belongs. Behind him, he does too
    if (s.step === 'go' && !s.tested && A.x > T0 - 70 && A.x < T1 && A.grounded && !sim.cine) { s.step = 'test'; s.tested = true; P.x = Math.max(P.x, A.x + 30); P.to = P.x; sim.music.mode('old'); sim.scene([{ cam: T0 + 260, t: 1 }, { say: [[ME7, 'Testers! They look for things that do not belong.'], [ME7, 'I belong. Stand right behind me. They only see me.']] }, { cam: 'hero', t: .6 }], () => { L.s = 'away'; L.t = AWAY + 1; L.moved = false; L.i = STOPS.findIndex((x) => x > P.x + 4) - 1; sim.hint('When the camera looks: stand still, right behind NPC_07!'); }); }
    if (s.step === 'test') {
      if (sim.dead > 0) s.wasDead = true; else if (s.wasDead) { s.wasDead = false; s.reset = true; }
      if (jumped || s.reset) { s.reset = false; const i = Math.max(0, STOPS.findIndex((x) => x > A.x + 40) - 1); P.x = STOPS[i]; P.to = P.x; P.y = 320; L.i = i; L.s = 'away'; L.t = AWAY + .8; L.moved = false; }
      sim.cOn = false; L.red = Math.max(0, L.red - dt);
      if (!sim.frozen && sim.dead <= 0 && A.x > T0 - 110) {
        if (L.s === 'away') { if (!L.moved) { L.moved = true; if (L.i < STOPS.length - 1) P.to = STOPS[++L.i]; } if (P.x === P.to && (L.t -= dt) <= 0) { L.s = 'warn'; L.t = WARN; sim.sound('error', { gain: .45 }); if (L.i === 5 && !s.oops) { s.oops = true; s.late = 1; } } }
        else if (L.s === 'warn') { if ((L.t -= dt) <= 0) { L.s = 'look'; L.t = LOOK; sim.sound('ui_select'); } }
        else { L.t -= dt; const ok = A.x > P.x - 30 && A.x < P.x + 3 && A.grounded && Math.abs(A.vx) < 18; if (!ok && L.t < LOOK - .2 && sim.safe <= 0) { L.red = .5; sim.tell(['TESTER', ['object out of place.', 'that one does not belong.', 'error: extra NPC.'][L.i % 3]]); sim.die('deleted'); L.t = 0; }
          if (s.late && L.t < .25) { s.late = 0; L.t = 0; L.moved = true; s.early = true; if (L.i < STOPS.length - 1) P.to = STOPS[++L.i]; sim.tell([ME7, 'Oops. Too early. Sorry.']); }
          if (L.t <= 0) { L.s = 'away'; L.t = AWAY; if (!s.early) L.moved = false; s.early = false; if (L.i >= STOPS.length - 1 && P.x === P.to) { sim.open(3); s.step = 'go'; P.to = undefined; sim.trail.length = 0; sim.fight.heal(); sim.music.mode('lab'); } } } }
    }
    // ---- the publish machine
    if (s.step === 'go' && A.x > PUB && A.grounded && !sim.cine) { s.step = 'pub'; sim.music.hush(); P.to = DESK - 20; sim.scene([{ walk: PUB + 90 }, { until: () => P.x === P.to }, { cam: DESK + 40, t: 1 }, { say: [[ME7, 'The publish machine. This is where they make you real.']] }, { do: () => { s.err = 1; sim.sound('error'); } }, { wait: .6 },
      { say: [['SCREEN', 'ERROR: 2 x NPC_07 found.'], ['SCREEN', 'Delete one to publish.']] }, { wait: .8 }, { do: () => { P.dir = -1; } }, { say: [[ME7, '...'], [ME7, 'Thank you for bringing me here.'], [ME7, 'Look. The devs left their cursor.']] }, { do: () => { s.grab = 1; sim.sound('power_up'); sim.cam.addTrauma(.3); } }, { wait: .7 },
      { say: [[ME7, 'Only one NPC_07 can be real.'], [ME7, 'And it is not the placeholder.'], [ME, 'You lied.'], [ME7, 'Not about the devs. They ARE awful.'], [ME7, 'But they will publish ME. Not you.']] }, { do: () => { P.show = false; B.met = true; B.x = P.x; B.d = -1; B.move(B1 - 70); } }, { wait: 1 }, { cam: 'hero', t: .6 }],
      () => { s.step = 'boss'; sim.music.mode('rival'); }); }
    if (B.on) { sim.look.on = true; sim.look.x = (B0 + B1) / 2; sim.look.y = A.y; s.locked = true; } else if (s.locked) { s.locked = false; sim.look.on = false; }
    if (s.step === 'boss' && !B.on && !B.won && A.x > B0 + 30 && A.x < B1 && A.grounded && sim.hold <= 0 && !sim.cine && sim.dead <= 0) { B.start(); if (B.tries === 1) sim.hint('He is only open when LOADING or DIZZY. Then cut him with X!'); }
  },
  /** @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const b = r.batch, s = sim.v, X = sim.cam.x, t = sim.t, f = Math.floor(sim.tick / 6), R = Math.round, on = (/** @type {number} */ x, w = 60) => x > X - w && x < X + 640 + w, P = s.pal, L = s.look;
    if (on(QG, 200)) sim.marks.push(['TEST 41: QUEST GIVER', QG - 92 - X, 82, NOTE, 0xffd69a]);
    if (on(QG, 200)) { b.style(ST.back); b.rect(QG - 100, 72, 200, 26, 0x3c4258); b.rect(QG - 100, 72, 200, 2, 0xe09848); }
    // the door he came through
    if (on(40, 80)) { b.style(ST.prop); b.rect(16, 246, 48, 74, STEEL[0]); b.style(ST.glow); b.rect(19, 249, 42, 71, 0xffe6b0); r.addLight({ x: 40, y: 290, color: [1, .85, .55], intensity: .5, radius: 120, kind: 'point', soft: true }); }
    // the test player
    const D = s.dummy; if (!D.gone && on(D.x)) { const Q = PEOPLE.dummy, p = Q.pose; p.hands.fill(NaN); p.legs = D.walk ? 'walk' : 'stand'; p.stride = (D.x / 26) % 1; p.turn = D.walk ? D.walk : -1; p.blink = 0; p.breath = 0; Q.build(); Q.draw(r, R(D.x), 320); }
    // NPC_07
    if (P.show && on(P.x)) { const Q = PEOPLE.seven, p = Q.pose, y = R(P.y), x = R(P.x), run = Math.abs(P.vx) > .2; P.s = ((P.s ?? 0) + Math.abs(P.vx) / 22) % 1; p.hands.fill(NaN); p.legs = run ? 'walk' : 'stand'; p.stride = P.s; p.turn = P.dir; p.breath = Math.sin(t * 2) > .3 ? 1 : 0; p.blink = t % 3.3 < .1 ? 1 : 0; p.bow = 0; p.crouch = 0;
      if (s.step === 'watch' && !run && sim.say?.[0] === ME7) p.hands.set([12, 24 + (f % 2) * 2, NaN, NaN]); if (s.grab) p.hands.set([12, 26, NaN, NaN]); if (s.sent >= 0 && !run) p.hands.set([10, 30, -10, 30]);
      Q.build(); Q.draw(r, x, y); b.style(ST.glow); if (s.step === 'stage' || s.step === 'watch') quest(b, x, y - 44 + R(Math.sin(t * 3) * 2), YELLOW); if (s.grab) cursor(b, x + P.dir * 14, y - 30, false, 1);
      if (P.poof > 0) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, k = (.4 - P.poof) * 60; b.rect(R(x + Math.cos(a) * k), R(y - 14 + Math.sin(a) * k), 3, 3, 0xc8b0ec); }
      if (s.step === 'test' && L.s !== 'away') { const c = L.s === 'look' ? (L.red > 0 ? MAG : CYAN) : GOLD; b.rect(x - 34, y + 1, 30, 2, c); } }
    // the buttons, and the lever
    b.style(ST.solid); for (const [x, y, i] of [[P1, 320, 0], [P2, 256, 0], [P3, 320, 1]]) { const down = i === 0 ? (x === P1 ? Math.abs(P.x - P1) < 4 : Math.abs(A.x - P2) < 14 && A.y < 262) || !sim.gates[0] : Math.abs(P.x - P3) < 4 || !sim.gates[1]; if (!on(x)) continue; b.rect(x - 14, y - 4, 28, 4, R_DARK[4]); b.style(ST.glow); b.rect(x - 11, y - (down ? 5 : 8), 22, down ? 2 : 4, down ? 0x8ff0c8 : SCARF[1]); b.style(ST.solid); }
    if (on(LEVER)) { b.rect(LEVER - 10, 306, 20, 14, R_DARK[3]); b.style(ST.glow); const up = !s.lever; b.rect(LEVER + (up ? -6 : 2), up ? 286 : 290, 3, 18, STEEL[2]); b.rect(LEVER + (up ? -9 : 0), up ? 282 : 286, 8, 6, up ? SCARF[1] : 0x8ff0c8); }
    // the testers: cameras under the roof
    for (let x = T0 + 120; x < T1; x += 380) if (on(x)) { b.style(ST.prop); b.rect(x - 2, 0, 4, 76, R_DARK[4]); b.rect(x - 18, 74, 36, 20, INK); b.rect(x - 16, 76, 32, 16, STEEL[0]); b.rect(x - 14, 77, 28, 6, STEEL[1]); const look = s.step === 'test' && L.s === 'look', warn = s.step === 'test' && L.s === 'warn'; b.style(ST.glow); b.rect(x - 7, 92, 14, 9, INK); b.rect(x - 4, 94, 8, 5, look ? (L.red > 0 ? MAG : CYAN) : warn && f % 2 ? GOLD : R_DARK[2]);
      if (look) { for (let j = 0; j < 220; j += 4) { const w = R(j * .45); b.rect(x - w, 102 + j, w * 2, 1, CYAN); } r.addLight({ x, y: 200, color: [.3, .9, 1], intensity: .35, radius: 160, kind: 'point', soft: true }); } }
    // the publish machine
    if (on(6280, 160)) { b.style(ST.glow); if (s.err && !sim.boss.won) { sim.marks.push(['ERROR:', 6212 - X, 168, NOTE, MAG], ['2 x NPC_07', 6212 - X, 190, NOTE, f % 4 < 2 ? MAG : WHITE], ['DELETE ONE', 6212 - X, 212, NOTE, WHITE]); } else if (sim.boss.won) sim.marks.push(['READY.', 6212 - X, 190, NOTE, 0x8ff0c8]); else sim.marks.push(['READY:', 6212 - X, 172, NOTE, CYAN], ['NPC_07 v31', 6212 - X, 196, NOTE, WHITE]);
      b.rect(6226, 246, 108, 30, 0x6a1830); b.rect(6229, 249, 102, 24, s.err ? (f % 2 ? MAG : SCARF[1]) : SCARF[1]); sim.marks.push(['PUBLISH', 6236 - X, 252, NOTE, WHITE]); if (!s.grab) cursor(b, DESK + 6, 290, false, 1); }
    void hash; void A;
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v, L = s.look; if (sim.cine || sim.boss.on || s.step !== 'test') return; const box = (/** @type {string} */ a, /** @type {number} */ c, /** @type {number} */ k) => { u.plate(212, 6, 216, 38, c); u.text(a, 320, 13, c); ui.rect(222, 34, 196, 5, INK, 1); ui.rect(222, 34, Math.round(196 * Math.max(0, Math.min(1, k))), 5, c, 1); };
    if (L.s === 'away') box('follow him', 0x8ff0c8, 1); else box(L.s === 'look' ? 'STAND BEHIND HIM!' : 'it will look...', L.s === 'look' ? MAG : GOLD, L.t / (L.s === 'look' ? LOOK : WARN));
  },
};
/** NPC_07 walks to a button and stays there @param {any} sim @param {number} i @param {number} x @param {any[]} line */
function send(sim, i, x, line) { const s = sim.v; s.sent = i; s.pal.to = x; sim.trail.length = 0; sim.sound('blip', { pitch: 1.6 }); sim.tell(line[0]); }

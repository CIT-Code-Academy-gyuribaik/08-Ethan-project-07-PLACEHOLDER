// @ts-check
// THE TEST ROOM. Behind the EXIT: the place where the devs test things before they publish them. Test dummies, rules that change
// while he plays, a shelf of characters that were cut, testers who look for things that do not belong, and a boss that is not finished.
import { critter } from '../critters.js';
import { createParkour } from '../parkour.js'; import { createNew } from '../boss3.js'; import { NOTE } from '../stuff.js';
import { ST, hash, INK, MAG, CYAN, WHITE, GOLD, STEEL, OCHRE, SCARF, PALE, SEA, PEOPLE } from '../kit.js';
const ME = 'YOU', HOME = 4960, B0 = 7740, B1 = 8300, DOOR = 8760, STEP = 1.5;
/** the rules the devs play with: [from, to, kind, seconds of the first, seconds of the second] @type {any[][]} */
const RULES = [[900, 1790, 'ice', 2.6, 3.2], [1810, 2900, 'jump', 2.8, 2.4], [3080, 3800, 'swap', STEP, STEP], [4000, 4700, 'hot', 2.3, 1.5]];
/** where testers look: [from, to, seconds away, warning, seconds looking, what the dummies do: S stand, J jump] @type {any[][]} */
const LOOKS = [[5600, 6180, 2.5, .85, 1.1, 'SS'], [6330, 7020, 2.3, .85, 1.3, 'JSJJS'], [7080, 7600, 1.9, .75, 1.1, 'SJJSJS']];
/** the dummies: [x, floor, what they do when nobody looks] */
const DUMMIES = [[170, 320, 'jump'], [300, 320, 'walk'], [470, 320, 'wave'], [880, 320, 'wave'], [5680, 320, 'walk'], [5800, 320, 'wave'], [6010, 320, 'walk'], [6120, 320, 'wave'], [6370, 320, 'walk'], [6460, 320, 'wave'], [6590, 320, 'walk'], [6800, 320, 'wave'], [6960, 320, 'walk'], [7110, 320, 'wave'], [7250, 288, 'walk'], [7420, 288, 'wave'], [8460, 320, 'jump'], [8560, 320, 'wave']];
const HAIRY = 0x6a4630;
const ruleAt = (/** @type {number} */ x) => RULES.findIndex((q) => x > q[0] && x < q[1]), lookAt = (/** @type {number} */ x) => LOOKS.findIndex((q) => x > q[0] && x < q[1]);
/** @type {any} */
export default {
  id: 'testroom', torn: true, clean: true, hearts: true, width: 9000, start: 90, exit: null, next: 'course', music: 'lab', arrive: 'fall', keep: ['sticker'],
  zones: { grey: { tone: '#c4c8d8', top: 'edge', pattern: 'panels', cell: [32, 32] } }, tones: { edge: '#e09848', copper: '#8a5a3c', iron: '#463a3e', dark: '#4a5068' },
  ground: [[0, 984, 320, 'grey'], [1040, 1240, 320, 'grey'], [1296, 1480, 320, 'grey'], [1536, 1992, 320, 'grey'], [1992, 2160, 240, 'grey'], [2216, 2344, 240, 'grey'], [2344, 2464, 160, 'grey'], [2824, 3112, 240, 'grey'], [3736, 3920, 240, 'grey'],
    [3920, 4088, 320, 'grey'], [4088, 4152, 288, 'grey'], [4152, 4288, 320, 'grey'], [4288, 4352, 288, 'grey'], [4352, 4496, 320, 'grey'], [4496, 4560, 288, 'grey'], [4560, 5640, 320, 'grey'],
    [5696, 5880, 320, 'grey'], [5936, 6480, 320, 'grey'], [6536, 6700, 320, 'grey'], [6756, 7176, 320, 'grey'], [7176, 7296, 288, 'grey'], [7352, 7496, 288, 'grey'], [7552, 9000, 320, 'grey']],
  ledges: [], ladders: [], rides: [], blinks: [], glitches: [], springs: [], gears: [], pistons: [[620, 320, 0], [700, 320, .5]],
  swaps: [[3168, 232, 60, 6, 0], [3284, 224, 60, 6, 1], [3400, 216, 60, 6, 0], [3516, 224, 60, 6, 1], [3632, 232, 60, 6, 0]],
  thorns: [[780, 806, 320], [1128, 1152, 320], [1384, 1408, 320], [1650, 1676, 320], [4208, 4232, 320], [4412, 4436, 320], [6404, 6428, 320], [6612, 6636, 320], [6880, 6906, 320]],
  flowers: [[2556, 100, 200, -300], [2720, 92, 200, -290]],
  checks: [3030, 4800, 6240, 7650], fires: [[2188, 196], [4220, 272], [5908, 272], [7324, 240]],
  light: { key: { azimuth: 100, elevation: 56, color: '#f4f0e8', intensity: .78 }, fill: { near: .5, far: .62 }, haze: { color: '#8c94ac', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#a4acc4');
    const row = (/** @type {number} */ n, /** @type {number} */ y, /** @type {number} */ s, /** @type {number} */ k) => { const o = [[0, 1], [0, y]]; for (let i = 0; i < n; i++) { const a = i / n, h = y - hash(i, s) * k; o.push([a, h], [a + .7 / n, h], [a + .7 / n, y + .03], [a + 1 / n, y + .03]); } o.push([1, 1]); return o; };
    b.add('racks', 'far', b.FO(row(9, .56, 4, .3)), '#8890a8', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    b.add('works', 'mid', b.FO(row(7, .8, 9, .26)), '#5c6684', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    // the sign over every test
    for (const [x0, x1] of RULES) { const m = Math.round((x0 + Math.min(x1, x0 + 700)) / 2); for (const x of [m - 62, m + 58]) b.add('cord', 'play', b.B(x, 0, 4, 66), '#4a5068'); b.add('board', 'play', b.B(m - 84, 66, 168, 34), '#3c4258'); b.add('rim', 'play', b.B(m - 84, 66, 168, 3), '#e09848'); }
    // the shelf of things that were cut: a dark room inside the bright one
    b.add('den', 'play', b.B(4740, 110, 720, 210), '#4a4c64', { pattern: { kind: 'panels', cell: .04 }, form: 'relief' }); b.add('roof', 'play', b.B(4728, 98, 744, 14), '#6c748e', { pattern: { kind: 'boards', cell: .02 } });
    for (const [x, w, h] of [[4844, 40, 34], [4886, 30, 24], [4850, 28, 60], [5290, 44, 40], [5336, 30, 28], [5296, 30, 66], [5400, 36, 30]]) b.add('crate', 'play', b.B(x, 320 - h, w, h > 44 ? 26 : h), '#9a7444', { pattern: { kind: 'boards', cell: .012 }, form: 'relief' });
    for (const y of [168, 214]) b.add('shelf', 'play', b.B(4900, y, 340, 6), '#9a7444', { pattern: { kind: 'boards', cell: .02 } });
    // the way on
    b.add('wallend', 'play', b.B(DOOR - 90, 120, 330, 200), '#5c6480', { pattern: { kind: 'panels', cell: .05 }, form: 'relief' });
    for (const [x, y] of [[40, 270], [540, 250], [880, 250], [1340, 250], [1760, 250], [2080, 190], [2400, 112], [2960, 190], [3850, 190], [4600, 260], [5580, 250], [6220, 250], [6660, 240], [7060, 250], [7620, 250], [8380, 250], [8620, 250]]) b.lamp(x, y, '#fff0d0', .3);
    for (const x of [4800, 5060, 5250, 5440]) b.lamp(x, 136, '#ffb468', .26);
  },
  /** baked: rulers and arrows painted on the walls, things that wait to be tested, and what lies on the shelf @param {any} P */
  art(P) {
    const on = (z = .553, ny = 0) => P.brush({ z, occ: 0, emis: 0, mat: null, ztest: true, nx: 0, ny }), O = 0xe09848, D = 0x4a5068, L = 0xd8dcec, G = 0xa8aec4, M = 0x7c849e; /** @type {(x: number, y: number, w: number, h: number) => void} */
    const box = (x, y, w, h) => { on(.55); P.rect(x, y, w, h, G); P.rect(x, y, w, 2, L); P.rect(x + w - 4, y + 2, 4, h - 2, M); for (let i = 12; i < w; i += 12) P.rect(x + i, y + 2, 1, h - 2, M); for (let j = 12; j < h; j += 12) P.rect(x, y + j, w, 1, M); P.rect(x, y, 1, h, L); };
    // a ruler up the wall: how high can he jump?
    for (const [x, y, h] of [[1900, 320, 150], [2290, 240, 130], [1010, 290, 120], [6210, 320, 120], [8420, 320, 120]]) { on(); P.rect(x, y - h, 3, h, O); for (let i = 0; i <= h; i += 8) P.rect(x + 3, y - i - 1, i % 40 ? 5 : 12, i % 40 ? 1 : 2, i % 40 ? O : L); }
    // round targets and arrows
    for (const [x, y] of [[620, 210], [5750, 220], [6560, 200], [7240, 190], [8000, 190]]) { on(); for (const [r, c] of [[30, L], [24, O], [17, L], [10, O], [4, L]]) for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); P.rect(x - w, y + j, w * 2 + 1, 1, c); } }
    for (const [x, y] of [[240, 220], [1440, 230], [2900, 150], [4600, 200], [5560, 200], [7010, 210], [8560, 200]]) { on(); P.rect(x, y - 4, 34, 9, O); for (let i = 0; i < 14; i++) P.rect(x + 34 + i, y - 13 + i, 1, 27 - i * 2, O); }
    // yellow and black at every edge one can fall from
    for (const [a, z, y] of this.ground) for (const x of [a, z - 24]) if (z - a > 100 && x > 8 && x < 8900) { on(.36); for (let i = 0; i < 24; i++) for (let j = 0; j < 5; j++) if ((i + j) % 8 < 4) P.put(x + i, y + 4 + j, D); }
    // a tree, a house and a cow that are still boxes
    const tree = (/** @type {number} */ x, /** @type {number} */ y) => { box(x + 18, y - 50, 14, 50); box(x, y - 96, 50, 48); box(x + 10, y - 116, 30, 22); }, cow = (/** @type {number} */ x, /** @type {number} */ y) => { box(x, y - 34, 46, 22); for (const q of [2, 10, 32, 40]) box(x + q, y - 12, 6, 12); box(x + 42, y - 44, 18, 16); on(.549); P.rect(x + 8, y - 30, 12, 8, D); P.rect(x + 26, y - 24, 10, 8, D); P.rect(x + 52, y - 40, 3, 3, INK); P.rect(x + 42, y - 48, 3, 5, O); P.rect(x + 56, y - 48, 3, 5, O); };
    tree(520, 320); cow(410, 320); box(1560, 250, 70, 70); tree(1720, 320); box(1574, 226, 42, 24); cow(2870, 240); tree(4620, 320); tree(6150, 320); box(6820, 280, 40, 40); cow(7086, 320); tree(8330, 320); cow(8480, 320);
    // the shelf of cut things: a hat, a rod, half a chair, a sun with a bite, two moons, a boot, a very old heart
    const S = (/** @type {number[][]} */ l) => { on(.548); for (const [x, y, w, h, c] of l) P.rect(x, y, w, h, c); };
    S([[4912, 160, 24, 4, SCARF[0]], [4917, 150, 14, 10, SCARF[1]], [4950, 152, 4, 16, OCHRE[1]], [4950, 150, 18, 3, OCHRE[2]], [4964, 152, 3, 16, OCHRE[1]], [4950, 134, 3, 18, OCHRE[2]]]); S([[4990, 148, 20, 20, GOLD], [4987, 152, 26, 12, GOLD], [5004, 146, 10, 9, 0x4a4c64], [5040, 156, 12, 12, L], [5060, 152, 16, 16, L], [5064, 157, 4, 4, G], [5070, 161, 3, 3, G]]); S([[5094, 152, 9, 16, HAIRY], [5094, 162, 18, 6, HAIRY], [5130, 154, 8, 6, 0xb83a44], [5140, 154, 8, 6, 0xb83a44], [5130, 158, 18, 4, 0xb83a44], [5134, 162, 10, 3, 0xb83a44], [5137, 165, 4, 3, 0xb83a44], [5172, 140, 3, 28, OCHRE[1]], [5175, 140, 20, 2, OCHRE[2]], [5194, 142, 1, 18, L], [5210, 150, 22, 18, D], [5213, 153, 16, 10, SEA]]);
    for (let i = 0; i < 9; i++) { const h = 14 + Math.floor(hash(i, 60) * 18); S([[4910 + i * 13, 214 - h, 11, h, [O, M, SEA, SCARF[0], D][i % 5]], [4912 + i * 13, 218 - h, 7, 2, L]]); } for (let i = 0; i < 4; i++) box(5050 + i * 46, 192 - (i % 2) * 8, 34, 22 + (i % 2) * 8);
  },
  folk: [
    { who: 'dummy', name: 'DUMMY 12', x: 390, say: [[['DUMMY 12', 'Hello! I get hit by things.'], ['DUMMY 12', 'Yesterday it was a door. Today it is a cow!']]] },
    { who: 'sketch', name: 'NPC_03', x: HOME + 60, say: [[['NPC_03', 'They cut me because I talk too much.'], ['NPC_03', 'Too much! Me! I said to them, I said...'], ['NPC_03', '...hey, where are you going?']]] },
    { who: 'sailor', name: 'FISHERMAN', x: 5130, say: [[['FISHERMAN', 'They cut the fishing. They forgot to cut the fish.'], ['FISHERMAN', 'He is called Steve.']]] },
    { who: 'keeper', name: 'LADDER MAN', x: 5350, say: [[['LADDER MAN', 'People used to climb me.'], ['LADDER MAN', 'Then they made ladders.']]] },
  ],
  story: [
    { x: 60, hint: 'This is where the devs test things before they publish them.' },
    { x: 560, lines: [['DEV', 'run the hit test again. harder.']] },
    { x: 860, lines: [['DEV', 'new idea. the floor is ICE.'], ['DEV 2', 'players will hate it.'], ['DEV', 'ok. no ice. no wait. ice.']] },
    { x: 1800, lines: [['DEV 2', 'how high should they jump?'], ['DEV', 'very high. or not at all.']] },
    { x: 1900, hint: 'Wait for the BIG jump, then go up!' },
    { x: 2360, hint: 'Flowers! Q, and Q again in the air!' },
    { x: 2960, hint: 'The blocks change by themselves. Jump just BEFORE they do!' },
    { x: 3860, lines: [['DEV', 'the floor is lava.'], ['DEV 2', 'that is a game for children.'], ['DEV', 'the floor is SOMETIMES lava.']] },
    { x: 3930, hint: 'When the floor turns red, stand on a block!' },
    { x: 5500, lines: [['DEV 2', 'something in here does not belong. look at every object.']] },
    { x: 5560, hint: 'A tester! When it looks, do what the dummies do!' },
    { x: 6340, hint: 'Your flute makes the dummies dance. Testers love to watch that!' },
    { x: 7560, lines: [['DEV', 'all objects are fine. bring in the new boss.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    sim.v = { sticker: false, step: 'go', c: 0, zone: -1, on: 0, was: -1, look: { z: -1, s: 'away', t: 2, n: 0, ok: 0, red: 0 }, fun: 0, rest: 0, last: 0, door: 0 }; sim.objective = '';
    sim.uses = [{ x: 5010, r: 13, label: 'talk to the cube', on: () => true, act: () => sim.talk([['THE CUBE', 'I was the first one. Before the trees. Before the sky.'], ['THE CUBE', 'I am a cube.']]) }, { x: 5210, r: 13, label: 'talk to the puddle', on: () => true, act: () => sim.talk([['THE SWAMP', 'I was a whole level once.'], ['THE SWAMP', 'Please do not step in me.']]) }];
    const on = sim.moves.on; sim.park = createParkour(sim, this); sim.moves.on = on;      // here the blocks listen to the clock, not to the flute
    sim.boss = createNew(sim, { x0: B0, x1: B1, floor: 320, onWin: () => { sim.talk([['BOSS_NEW', 'Did I... pass?'], ['DEV', 'it lost. to a DUMMY. cut it.'], ['BOSS_NEW', 'Oh.'], [ME, 'You were good.'], ['BOSS_NEW', '...Really?'], [ME, 'There is a room for you. Go left.']]); sim.after = () => { sim.v.step = 'won'; sim.music.mode('old'); }; } });
  },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > HOME) sim.v.sticker = true; if (x > B1) { sim.boss.won = sim.boss.met = sim.boss.gone = true; sim.v.step = 'won'; } },
  goal: (/** @type {any} */ sim) => sim.boss.won ? DOOR + 4 : B0 + 60,
  /** the autopilot where the rules are strange @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    const s = sim.v, set = (/** @type {number} */ go, j = false) => { p.set('right', go > 0); p.set('left', go < 0); p.set('jump', j); p.set('cut', false); p.update(); return true; }, left = s.zone >= 0 ? RULES[s.zone][3 + s.on] - s.c : 9, m = sim.moves;
    if (A.x > 1940 && A.x < 2350 && (A.x < 1994 || A.x > 2120)) {      // up the two big steps, and the gap between them
      if (!A.grounded) return set(1, A.vy < 0); const edge = A.x < 2000 ? 1976 : A.x < 2165 ? 2150 : 2328; if (A.x < edge) return set(1); return s.on === 0 && left > 1.2 ? set(1, true) : set(0); }
    if (A.x > 2440 && A.x < 2824) { if (m.pull < 0 && m.near() >= 0 && (A.grounded ? A.x > 2452 : m.flung < 3)) m.play(); return set(1); }
    if (A.x > 3085 && A.x < 3736) { if (!A.grounded) { const next = this.swaps.find((/** @type {number[]} */ q) => q[0] + 30 > (s.from ?? 0)); return set(!next || A.x < next[0] + 34 ? 1 : 0, A.vy < 0); }
      const own = this.swaps.find((/** @type {number[]} */ q) => A.x > q[0] - 6 && A.x < q[0] + q[2] + 6), end = own ? own[0] + 58 : 3108, want = own ? 1 - own[4] : 0; if (A.x < end - 4) return set(1); const go = own && own[0] > 3600 ? left > .05 : sim.park.colour !== want && left < .3; if (go) { s.from = A.x + 40; return set(1, true); } return set(0); }
    if (A.x > 3980 && A.x < 4640) {                                    // from block to block while the floor is a floor
      if (!A.grounded) return set(1, A.vy < 0); const fresh = s.on === 0 && s.c < .5, up = A.y < 300, g = this.ground.find((/** @type {any[]} */ q) => A.x >= q[0] - 4 && A.x < q[1] + 4);
      if (up) return A.x < g[1] - 22 ? set(1) : fresh || A.x > g[1] - 18 ? set(1, A.x > g[1] - 7) : set(0); if (A.x < 4012 && !fresh) return set(0); return set(1, A.x < 4500 && g[1] - A.x < 26); }
    const L = s.look; if (L.z >= 0 && L.s !== 'away' && sim.dead <= 0) { s.jig = true; const J = LOOKS[L.z][5][L.n % LOOKS[L.z][5].length] === 'J'; if (!A.grounded && L.s === 'warn') { const over = sim.floorAt(A.x) === 320 && !this.ground.some((/** @type {any[]} */ g) => A.x > g[0] + 4 && A.x < g[1] - 4); return set(over || this.thorns.some((/** @type {number[]} */ q) => A.x > q[0] - 16 && A.x < q[1] + 12) ? 1 : 0, A.vy < 0); } return set(0, J && (A.grounded ? !s.held : A.vy < 0)); }
    if (L.z >= 0 && L.s === 'away' && L.n > 0 && !A.grounded && s.jig) return set(0); s.jig = false;
    if (A.x > 5560 && A.x < 7660) { if (!A.grounded) return set(1, A.vy < 0); const g = this.ground.find((/** @type {any[]} */ q) => A.x >= q[0] - 5 && A.x < q[1] + 5), next = this.ground[this.ground.indexOf(g) + 1], d = g[1] - A.x; return set(1, (next && next[2] < g[2] ? d < 26 : next && next[0] > g[1] && d < 10) || this.thorns.some((/** @type {number[]} */ q) => q[0] - A.x > 0 && q[0] - A.x < 18)); }
    return false;
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, F = sim.ctl.feel, L = s.look, B = sim.boss; if (sim.tick - s.last > 2 && s.last) { L.z = -1; s.fun = 0; } s.last = sim.tick;
    // ---- the rules
    const z = ruleAt(A.x); if (z !== s.zone) { s.zone = z; s.c = 0; s.on = 0; } const Q = z < 0 ? null : RULES[z];
    if (Q && !sim.frozen) { const b = s.c; s.c += dt; const len = Q[3 + s.on]; for (const k of [.75, .5, .25]) if (b < len - k && s.c >= len - k) sim.sound('blip', { pitch: 1.5 - k, gain: .35 }); if (s.c >= len) { s.c = 0; s.on ^= 1; if (Q[2] === 'swap') sim.park.flip(); else sim.sound(s.on ? 'ui_select' : 'ui_back'); } }
    const kind = Q?.[2], ice = kind === 'ice' && s.on === 1 && A.grounded; F.RUN_ACCEL = ice ? 340 : 1200; F.RUN_DECEL = ice ? 150 : 1400; F.RUN_TURN = ice ? 420 : 1800; F.JUMP_SPEED = kind === 'jump' ? (s.on ? 190 : 430) : 285;
    if (kind === 'hot' && s.on === 1 && s.c > .12 && A.grounded && A.y > 316 && !sim.frozen) sim.die('thorns'); sim.park.update(dt, A);
    // ---- the shelf
    if (!s.sticker && A.x > HOME - 30 && A.grounded && !sim.cine && sim.dead <= 0) { s.sticker = true; sim.music.mode('old'); sim.scene([{ walk: HOME + 6 }, { say: [['NPC_03', 'Psst! You have no sticker!'], [ME, 'Sticker?'], ['THE CUBE', 'The testers look for things that do not belong.'], ['NPC_03', 'They found me in one second. Here, take mine.']] }, { do: () => { sim.sound('power_up'); s.glow = 1; } }, { wait: .6 }, { say: [['NPC_03', 'Now you are a TEST OBJECT. Do what the dummies do!'], [ME, 'Come with me.'], ['NPC_03', 'Out there? ...Maybe later.']] }], () => { sim.card('TEST OBJECT', '', 1.8); }); }
    if (s.sticker && A.x > 5490 && A.x < 5560 && !s.back) { s.back = true; sim.music.mode('lab'); } s.glow = Math.max(0, (s.glow ?? 0) - dt);
    // ---- the testers
    const q = sim.dead > 0 ? -1 : lookAt(A.x); if (q !== L.z) { L.z = q; L.s = 'away'; L.t = q < 0 ? 0 : LOOKS[q][2]; L.n = 0; L.ok = 0; if (q < 0 && A.x > 5400) sim.fight.heal(); } L.red = Math.max(0, L.red - dt); s.held = !A.grounded; s.rest = Math.max(0, s.rest - dt);
    if (sim.tune > .9 && s.rest <= 0 && q >= 0 && L.s === 'away') { s.fun = 3.2; s.rest = 9; sim.tell(['DEV 2', 'haha. look. they dance.']); } if (s.fun > 0) s.fun -= dt;
    if (q >= 0) { const [a, , away, warn, look, list] = LOOKS[q], J = list[L.n % list.length] === 'J'; sim.cOn = true; if (!sim.frozen) {
      if (L.s === 'away') { if (s.fun <= 0 && (L.t -= dt) <= 0) { L.s = 'warn'; L.t = warn; sim.sound('error', { gain: .45, pitch: J ? 1.5 : 1 }); } }
      else if (L.s === 'warn') { if ((L.t -= dt) <= 0) { L.s = 'look'; L.t = look; L.ok = 0; sim.sound('ui_select'); } }
      else { L.t -= dt; if (!A.grounded) L.ok += dt; const bad = J ? L.t <= 0 && L.ok < .28 : L.t < look - .15 && (!A.grounded || Math.abs(A.vx) > 16), end = L.t <= 0 || bad;
        if (bad && sim.safe <= 0) { L.red = .5; sim.tell(['DEV 2', ['that dummy is strange.', 'hm? did that one just move?', 'this object has a bug.'][L.n % 3]]); sim.die('deleted'); } if (end) { L.s = 'away'; L.t = away; L.n++; } } }
      if (L.s === 'look') sim.point(A.x + 14, A.y - 58); else if (L.s === 'warn') sim.point(A.x + 40, 110); else { const d = DUMMIES.filter((k) => k[0] > a && k[0] < LOOKS[q][1]), k = d[Math.floor(sim.t / 1.1) % d.length]; sim.point((k?.[0] ?? a) + 14, 226); } }
    else if (s.step === 'go') sim.cOn = false;
    // ---- the boss that is not finished
    if (A.x > B0 + 30 && A.x < B1 && !B.on && !B.won && sim.hold <= 0 && !sim.cine && sim.dead <= 0 && A.grounded) { if (!B.met) { B.met = true; sim.music.hush(); sim.scene([{ walk: B0 + 90 }, { cam: B1 - 200, t: 1.3 }, { say: [['DEV', 'this is the new boss. it is almost done.'], ['DEV 2', 'it has no face.'], ['DEV', 'it has a NOTE with a face.']] }, { wait: .3 }, { say: [['BOSS_NEW', 'Hello. I am... TEXT GOES HERE.']] }, { cam: 'hero', t: .8 }], () => { B.start(); sim.hint('Cut it with X! Jump over the waves!'); }); } else B.start(); }
    if (s.step === 'won' && !B.gone && !sim.frozen) { B.d = -1; B.walks = true; B.x -= 70 * dt; if (B.x < sim.cam.x - 60) B.gone = true; }
    // ---- the last door. Behind it: the new quest giver (areas/seven.js)
    if (s.step === 'won' && A.x > DOOR - 6 && A.grounded && !sim.cine) { s.step = 'door'; sim.music.hush(); sim.scene([{ walk: DOOR }, { wait: .9 }, { do: () => { s.step = 'open'; sim.sound('ui_open'); } }, { until: () => s.door >= 1 }, { wait: 1.4 }], () => sim.leave('course', { out: 14, hold: 6, in: 30, color: 0xffe6b0 })); }
    if (s.step === 'open') s.door = Math.min(1, s.door + dt * .7);
  },
  /** @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const b = r.batch, s = sim.v, X = sim.cam.x, t = sim.t, f = Math.floor(sim.tick / 6), R = Math.round, on = (/** @type {number} */ x, w = 60) => x > X - w && x < X + 640 + w, L = s.look;
    RULES.forEach((q, i) => { const m = R((q[0] + Math.min(q[1], q[0] + 700)) / 2); if (on(m, 100)) sim.marks.push([['TEST 1: ICE?', 'TEST 2: JUMP', 'TEST 3: BLOCKS', 'TEST 4: LAVA'][i], m - 72 - X, 77, NOTE, 0xffd69a]); });
    const Q = s.zone < 0 ? null : RULES[s.zone], soon = Q && Q[3 + s.on] - s.c < .75 && f % 2;
    for (const [a, z, y] of this.ground) { if (z < X || a > X + 640) continue; b.style(ST.glow);
      if (Q?.[2] === 'ice' && a < 1790 && z > 900 && (s.on ? !soon : soon)) { const p = Math.max(a, 900), e = Math.min(z, 1790); b.rect(p, y, e - p, 4, 0xb0f0f0); b.rect(p, y, e - p, 1, WHITE); for (let x = p + 8; x < e - 16; x += 30) { b.rect(x, y + 6, 13, 1, WHITE); b.rect(x + 4, y + 9, 6, 1, CYAN); } }
      if (y === 320 && a >= 3900 && a < 4700) { const p = Math.max(a, 4000), e = Math.min(z, 4700), hot = Q?.[2] === 'hot' && s.on === 1; if (hot || (Q?.[2] === 'hot' && soon)) { b.rect(p, y, e - p, 5, SCARF[hot ? 2 : 1]); if (hot) { for (let x = p; x < e; x += 7) b.rect(x, y - 2 - R(hash(x, f) * 6), 5, 4, hash(f, x) > .5 ? GOLD : SCARF[2]); r.addLight({ x: (p + e) / 2, y: y - 8, color: [1, .35, .1], intensity: .7, radius: 130, kind: 'point', soft: true }); } } else { b.style(ST.back); for (let x = p; x < e; x += 16) b.rect(x, y + 1, 8, 2, SCARF[1]); } } }
    // dummies: yellow, with the round marks of things that get hit
    for (const [x0, y, how] of /** @type {[number, number, string][]} */ (DUMMIES)) { if (!on(x0)) continue; const P = PEOPLE.dummy, p = P.pose, z = lookAt(x0), me = z >= 0 && z === L.z, J = me && LOOKS[z][5][L.n % LOOKS[z][5].length] === 'J', test = me && L.s !== 'away', dance = me && s.fun > 0, w = (t * .5 + x0 * .37) % 2; let x = x0, hop = 0; p.legs = 'stand'; p.hands.fill(NaN); p.turn = 1; p.breath = 0; p.blink = 0;
      if (test) { if (J) hop = Math.abs(Math.sin(t * 5 + .2)) * 24; } else if (dance) { hop = Math.abs(Math.sin(t * 8 + x0)) * 5; p.turn = f % 4 < 2 ? 1 : -1; p.hands.set(f % 4 < 2 ? [8, 30, -8, 20] : [8, 20, -8, 30]); } else if (how === 'walk') { x = x0 - 22 + (w < 1 ? w : 2 - w) * 44; p.turn = w < 1 ? 1 : -1; p.legs = 'walk'; p.stride = (t * .75) % 1; s.dw ??= {}; s.dw[x0] = x; } else if (how === 'jump') hop = Math.max(0, Math.sin(t * 4)) * 22; else if (how === 'wave') p.hands.set([10, 24 + f % 3 * 2, NaN, NaN]);
      const Y = R(y - hop), q = R(x); P.build(); P.draw(r, q, Y); mark(b, q, Y); }
    for (const k of sim.folk) if (k.who === 'dummy' && on(k.at)) mark(b, R(k.at), 320);
    // the cube, the swamp and Steve
    if (on(5110, 320)) { b.style(ST.prop); const c = 5010, h = R(Math.sin(t * 2)); critter(b, 'cube', c, 320 - Math.max(0, h), -1, t % 4 > .15 ? 0 : 1);
      critter(b, 'swamp', 5212, 320, -1, Math.floor(t * 1.5) % 2); const u = (t * .7) % 1; b.rect(5201, R(314 - u * 10), 2, 2, SEA);
      critter(b, 'steve', 5156, 320 - R(Math.max(0, Math.sin(t * 3)) * 3), -1, Math.floor(t * 4) % 2); }
    // the door
    if (on(DOOR, 120)) { b.style(ST.prop); b.rect(DOOR - 24, 246, 48, 74, STEEL[0]); b.rect(DOOR - 21, 249, 42, 71, INK); const w = R(s.door * 21); b.style(ST.glow); if (w) b.rect(DOOR - w, 249, w * 2, 71, 0xffe6b0); b.style(ST.prop); b.rect(DOOR - 21, 249, 21 - w, 71, STEEL[2]); b.rect(DOOR + w, 249, 21 - w, 71, STEEL[1]); b.style(ST.glow); for (let y = 250; y < 320; y += 2) if (!w) b.rect(DOOR, y, 1, 2, 0xffe6b0); r.addLight({ x: DOOR, y: 290, color: [1, .85, .55], intensity: .3 + s.door * .7, radius: 70 + s.door * 130, kind: 'point', soft: true }); }
    sim.park.draw(b); void A; void MAG; void PALE;
  },
  /** @param {any} sim @param {any} r @param {any} A */
  fx(sim, r, A) {
    const s = sim.v, fx = r.fx, L = s.look, x = Math.round(A.x), y = Math.round(A.y); if (s.sticker && sim.dead <= 0 && !sim.done) { fx.rect(x - 3, y - 15, 7, 6, INK, 1); fx.rect(x - 2, y - 14, 5, 4, s.glow > 0 ? WHITE : 0xffa04c, 1); }
    if (L.z >= 0 && L.s !== 'away') { const c = L.s === 'look' ? (L.red > 0 ? MAG : CYAN) : GOLD; for (const q of [...DUMMIES.filter((k) => lookAt(k[0]) === L.z).map((k) => [s.dw?.[k[0]] && L.s === 'warn' ? k[0] : k[0], k[1]]), [x, y]]) { const a = Math.round(q[0]) - 15, b = Math.round(q[1]) - 36; for (const [i, j, w, h] of [[0, 0, 8, 2], [0, 0, 2, 8], [22, 0, 8, 2], [28, 0, 2, 8], [0, 38, 8, 2], [0, 32, 2, 8], [22, 38, 8, 2], [28, 32, 2, 8]]) fx.rect(a + i, b + j, w, h, c, 1); } if (L.s === 'look') { const u = (sim.t * 2.4) % 1; fx.rect(x - 15, y - 36 + Math.round(u * 38), 30, 1, CYAN, 1); } }
    if (s.door > 0) fx.rect(sim.cam.x, 0, 640, 360, 0xffe6b0, s.door * .5);
  },
  /** what the devs want right now @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v, L = s.look; if (sim.cine || sim.boss.on) return; const box = (/** @type {string} */ a, /** @type {number} */ c, /** @type {number} */ k) => { u.plate(212, 6, 216, 38, c); u.text(a, 320, 13, c); ui.rect(222, 34, 196, 5, INK, 1); ui.rect(222, 34, Math.round(196 * Math.max(0, Math.min(1, k))), 5, c, 1); };
    if (s.zone >= 0) { const q = RULES[s.zone], i = s.on; const [a, c] = { ice: [['FLOOR: FLOOR', 0xe4e0e4], ['FLOOR: ICE', CYAN]], jump: [['JUMP: BIG', GOLD], ['JUMP: tiny', 0xb8a0a8]], swap: [['BLOCKS: PINK', MAG], ['BLOCKS: BLUE', CYAN]], hot: [['FLOOR: FLOOR', 0xe4e0e4], ['FLOOR: LAVA!', 0xff8a58]] }[/** @type {'ice'} */ (q[2])][q[2] === 'swap' ? sim.park.colour : i]; box(String(a), Number(c), 1 - s.c / q[3 + i]); }
    else if (L.z >= 0) { const q = LOOKS[L.z], J = q[5][L.n % q[5].length] === 'J'; if (L.s === 'away') box(s.fun > 0 ? 'they dance!' : 'nobody looks', 0x8ff0c8, s.fun > 0 ? 1 : L.t / q[2]); else box(J ? 'JUMP!' : 'STAND STILL!', L.s === 'look' ? MAG : GOLD, L.t / (L.s === 'look' ? q[4] : q[3])); }
  },
};
/** @param {any} b @param {number} x @param {number} y */
function mark(b, x, y) { b.style(ST.glow); for (const [h, r] of [[21, 3], [12, 2]]) { b.rect(x - r, y - h - r, r * 2, r * 2, INK); b.rect(x - r, y - h - r, r, r, WHITE); b.rect(x, y - h, r, r, WHITE); } }

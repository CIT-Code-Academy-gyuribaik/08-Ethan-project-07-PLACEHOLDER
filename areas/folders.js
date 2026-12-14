// @ts-check
// BETWEEN THE FOLDERS. He fell out of the settings, into the gap behind them. Pink and blue blocks: only one colour is
// there at a time, and every time he plays the flute they change places.
import { createParkour } from '../parkour.js'; import { ST, hash, MAG, CYAN, WHITE, GOLD, INK } from '../kit.js';
const ME = 'YOU', W = 6504, P = 0, B = 1, pad = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ c) => [x, y, w, 6, c], wall = (/** @type {number} */ x, /** @type {number} */ h, /** @type {number} */ c) => [x, 0, 12, h, c];
/** @type {any} */
export default {
  id: 'folders', torn: true, broken: true, arrive: 'fall', width: W, start: 90, exit: 6430, next: 'games', music: 'folders',
  zones: { bar: { tone: '#3a4a50', top: 'top', pattern: 'panels', cell: [32, 16] } }, tones: { top: '#e8d088', leaf: '#4a7a78', beam: '#58808c' },
  ground: [[0, 416, 320, 'bar'], [928, 1120, 272, 'bar'], [1424, 1568, 264, 'bar'], [2096, 2200, 264, 'bar'], [2576, 2760, 120, 'bar'], [3168, 3328, 256, 'bar'], [3880, 4128, 200, 'bar'], [4736, 4880, 248, 'bar'], [5960, 6504, 248, 'bar']],
  ledges: [], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], gears: [], springs: [],
  swaps: [pad(470, 300, 60, P), pad(585, 290, 60, B), pad(700, 282, 60, P), pad(815, 274, 60, B), wall(1030, 270, P), pad(1170, 262, 60, B), wall(1264, 330, B), pad(1300, 262, 60, P),
    pad(2250, 232, 50, B), pad(2332, 200, 50, P), pad(2414, 168, 50, B), pad(2496, 138, 50, P), pad(2810, 150, 46, B), pad(2900, 180, 46, P), pad(2990, 210, 46, B), pad(3080, 236, 46, P),
    pad(3478, 224, 66, B), pad(3670, 186, 66, P), pad(4180, 196, 46, P), pad(4274, 192, 46, B), pad(4368, 188, 46, P), wall(4434, 300, P), pad(4462, 194, 46, B), pad(4556, 204, 46, P), wall(4622, 310, P), pad(4650, 214, 46, B),
    pad(5030, 212, 64, B), wall(5118, 330, B), pad(5150, 206, 50, P), pad(5344, 170, 64, P), wall(5432, 320, P), pad(5466, 166, 50, B), pad(5570, 182, 46, P), pad(5664, 200, 46, B), pad(5758, 216, 46, P)],
  thorns: [[240, 266, 320], [3236, 3262, 256], [6090, 6116, 248]],
  flowers: [[1660, 200, 200, -300], [1824, 188, 200, -300], [1988, 196, 190, -290], [3420, 198, 200, -300], [3610, 162, 200, -300], [3800, 124, 190, -290], [4970, 186, 200, -300], [5284, 146, 200, -300], [5886, 156, 200, -300]],
  checks: [1450, 2620, 4040, 4800], fires: [[1330, 214], [2520, 92], [3703, 138], [4391, 140]],
  light: { key: { azimuth: 100, elevation: 50, color: '#d8f0e8', intensity: .62 }, fill: { near: .42, far: .5 }, haze: { color: '#24404c', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#1c3444');
    const row = (/** @type {number} */ n, /** @type {number} */ y, /** @type {number} */ s) => { const o = [[0, 1], [0, y]]; for (let i = 0; i < n; i++) { const a = i / n, w = 1 / n, h = y - hash(i, s) * .16; o.push([a + w * .06, h], [a + w * .1, h - .05], [a + w * .4, h - .05], [a + w * .45, h], [a + w * .94, h], [a + w * .94, y + .05]); } o.push([1, y], [1, 1]); return o; };      // folders, standing in rows
    b.add('racks', 'far', b.FO(row(8, .46, 4)), '#2c5060', { form: 'relief', pattern: { kind: 'panels', cell: .1 } });
    b.add('works', 'mid', b.FO(row(6, .8, 9)), '#26424e', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    for (const [x, y] of [[180, 320], [370, 320], [960, 272], [1530, 264], [2190, 264], [2740, 120], [3190, 256], [4110, 200], [4860, 248], [6050, 248], [6320, 248]]) b.lamp(x, y - 30, '#ffe0a0', .24);
  },
  folk: [],
  story: [{ x: 60, lines: [['DEV 2', 'uh. he fell out of the settings. he is BETWEEN the folders.'], ['DEV', 'there is nothing between the folders.']] }, { x: 330, hint: 'Pink or blue? Play your flute (Q) and they change places!' }, { x: 940, hint: 'A wall? Play your flute!' }, { x: 1440, hint: 'A flower changes the colours too!' }, { x: 2650, lines: [['DEV', 'why does his FLUTE do that?'], ['DEV 2', 'same button. nobody checked.']] }, { x: 6160, lines: [[ME, 'I like this button.']] }],
  /** @param {any} sim */ init(sim) { sim.v = {}; sim.objective = ''; sim.uses = []; sim.park = createParkour(sim, this); },
  goal: () => W, bot: (/** @type {any} */ sim, /** @type {any} */ p, /** @type {any} */ A) => sim.park.bot(p, A),
  /** @param {any} sim @param {number} dt @param {any} A */ update(sim, dt, A) { sim.park.update(dt, A); },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, X = sim.cam.x, t = sim.t, R = Math.round; b.style(ST.back);
    for (let i = 0; i < 16; i++) { const z = .3 + hash(i, 2) * .5, x = ((hash(i, 1) * 800 - X * z + t * 5) % 800 + 800) % 800 - 80, y = R(40 + hash(i, 3) * 250 + Math.sin(t * .7 + i) * 8), c = sim.park.colour ? CYAN : MAG; b.rect(R(X + x), y, 18, 22, 0x3c6470); b.rect(R(X + x), y, 18, 1, 0x7ca0a8); b.rect(R(X + x) + 13, y, 5, 5, INK); for (let j = 0; j < 3; j++) b.rect(R(X + x) + 3, y + 8 + j * 4, 12 - j * 3, 1, i % 5 ? 0x7ca0a8 : c); }      // loose pages
    sim.park.draw(b); void WHITE; void GOLD;
  },
};

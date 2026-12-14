// @ts-check
// THE ROOFTOPS. The train stops behind the harbour town, and the only way to the water goes over the roofs.
//   loose tiles that fall · washing lines that throw him up · flowers that grow out of the chimneys (the flute)
import { createParkour } from '../parkour.js'; import { ST, hash, GOLD, R_DARK, OCHRE, STEEL, SCARF, WHITE, TOP, ROSE, INK } from '../kit.js';
const ME = 'YOU', W = 6800;
/** @type {any} */
export default {
  id: 'roofs', width: W, start: 60, exit: 6740, next: 'sea', music: 'roofs', lanterns: true,
  zones: { house: { tone: '#6c5674', top: 'tile', pattern: 'courses', cell: [24, 9] }, quay: { tone: '#3c4660', top: 'stone', pattern: 'courses', cell: [30, 11] } }, tones: { tile: '#b86a58', stone: '#8c98b8', leaf: '#4c7868' },
  ground: [[0, 416, 320, 'quay'], [472, 640, 288, 'house'], [704, 816, 264, 'house'], [1056, 1240, 248, 'house'], [1288, 1400, 160, 'house'], [1448, 1560, 248, 'house'], [2096, 2272, 248, 'house'], [2608, 2792, 208, 'house'], [2992, 3200, 224, 'house'], [3800, 3960, 248, 'house'], [4008, 4112, 160, 'house'], [4944, 5160, 248, 'house'], [6032, 6160, 160, 'house'], [6208, 6800, 304, 'quay']],
  ledges: [], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], gears: [], springs: [[1222, 248, 440], [3942, 248, 440]],
  tiles: [[868, 250, 44], [944, 240, 44], [1010, 246, 34], [2312, 232, 44], [2392, 216, 44], [3240, 226, 40], [3320, 214, 40], [3400, 224, 40], [3480, 236, 40], [3560, 222, 40], [3640, 234, 40], [3720, 246, 40], [5212, 232, 40], [5292, 220, 40], [5466, 190, 64], [5656, 162, 66], [5848, 136, 70]],
  thorns: [[560, 584, 288], [1130, 1156, 248], [2180, 2206, 248], [3880, 3904, 248], [5050, 5076, 248], [6480, 6506, 304]],
  flowers: [[1650, 190, 200, -300], [1814, 178, 200, -300], [1978, 186, 190, -290], [2500, 156, 200, -300], [2880, 146, 200, -290], [4200, 112, 200, -300], [4364, 104, 200, -300], [4528, 116, 200, -300], [4692, 128, 200, -300], [4856, 150, 190, -290], [5400, 160, 200, -300], [5590, 132, 200, -300], [5780, 104, 200, -300], [5966, 80, 200, -300]],
  checks: [1480, 3080, 5010], fires: [[1032, 196], [2414, 168], [3660, 186]],
  light: { key: { azimuth: 60, elevation: 44, color: '#c4ccff', intensity: .6 }, fill: { near: .4, far: .5 }, haze: { color: '#4a4c80', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#3c4278');
    b.add('moon', 'far', { box: [.36, .1, .0341, .17], kind: 'ellipse' }, '#f0e8d8', { role: 'light', emis: 50 });
    const town = (/** @type {number} */ base, /** @type {number} */ amp, /** @type {number} */ n, /** @type {number} */ s) => { const o = [[0, 1], [0, base]]; for (let i = 0; i < n; i++) { const a = i / n, w = 1 / n, h = base - hash(i, s) * amp; o.push([a, h], [a + w * .16, h], [a + w * .42, h - .07], [a + w * .68, h], [a + w * .84, h], [a + w * .84, base + .03]); } o.push([1, base], [1, 1]); return o; };
    b.add('town', 'far', b.FO(town(.56, .12, 13, 3)), '#4a4c86', { pattern: { kind: 'courses', cell: .03 } });
    b.add('near', 'mid', b.FO(town(.74, .14, 10, 8)), '#36365e', { form: 'relief', pattern: { kind: 'courses', cell: .03 } });
    for (const [x, y] of [[340, 320], [740, 264], [1085, 248], [1380, 160], [2120, 248], [2640, 208], [3180, 224], [3830, 248], [4090, 160], [5130, 248], [6140, 160], [6300, 304], [6640, 304]]) { b.add('post', 'play', b.B(x, y - 42, 3, 42), '#3a2c34'); b.lamp(x + 1, y - 46, '#ffc890', .26); }
  },
  folk: [{ who: 'leo', name: 'ROOF MAN', x: 250, say: [[['ROOF MAN', 'The street is closed, player. It was never finished.'], ['ROOF MAN', 'Everybody here goes over the roofs.'], [ME, 'Everybody?'], ['ROOF MAN', 'Well. The cats.']]] }, { who: 'maid', name: 'WASHING LADY', x: 6420, say: [[['WASHING LADY', 'You jumped on my washing, player!'], [ME, 'Sorry.']]] }],
  story: [{ x: 80, lines: [['SIGN', 'HARBOUR TOWN. Way to the sea: UP.']] }, { x: 660, hint: 'Loose tiles fall when you stand on them. Keep moving!' }, { x: 1070, hint: 'The washing line throws you up!' }, { x: 1450, hint: 'Flowers in the chimneys! Q, and Q again in the air!' }, { x: 5020, hint: 'Tile, flower, tile, flower. Do not stop!' }, { x: 6230, lines: [[ME, 'I can hear the water.']] }],
  /** @param {any} sim */ init(sim) { sim.v = {}; sim.objective = ''; sim.uses = []; sim.park = createParkour(sim, this); },
  goal: () => W, bot: (/** @type {any} */ sim, /** @type {any} */ p, /** @type {any} */ A) => sim.park.bot(p, A),
  /** @param {any} sim @param {number} dt @param {any} A */ update(sim, dt, A) { sim.park.update(dt, A); },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, X = sim.cam.x, t = sim.t, R = Math.round;
    for (const [a, z, y, k] of this.ground) if (k === 'house' && z > X - 20 && a < X + 660) {      // windows, some lit; a gutter under the roof
      b.style(ST.wall); b.rect(a - 3, y + 7, z - a + 6, 3, R_DARK[1]); b.rect(a - 3, y + 7, z - a + 6, 1, STEEL[0]); for (let y0 = y + 24, j = 0; y0 < 350; y0 += 42, j++) for (let x = a + 14, i = 0; x < z - 22; x += 34, i++) { const lit = hash(a + i, j) > .45; b.style(ST.wall); b.rect(x - 2, y0 - 2, 18, 24, R_DARK[2]); b.style(lit ? ST.pane : ST.wall); b.rect(x, y0, 14, 20, lit ? (hash(i, a) > .7 ? 0xffb468 : GOLD) : 0x2a3050); b.style(ST.wall); b.rect(x + 6, y0, 2, 20, R_DARK[2]); b.rect(x, y0 + 9, 14, 2, R_DARK[2]); b.rect(x - 3, y0 + 21, 20, 3, STEEL[0]); if (lit && hash(j, x) > .8) { b.rect(x + 2, y0 + 12, 5, 8, INK); b.rect(x + 3, y0 + 8, 4, 4, INK); } } }
    for (const [x, y] of this.flowers) if (Math.abs(x - X - 320) < 360) {                        // every flower has its own tall chimney
      b.style(ST.back); const c = y + 66; b.rect(x - 13, c, 26, 360 - c, 0x5a4058); b.rect(x - 13, c, 3, 360 - c, 0x7c5c74); b.rect(x + 9, c, 4, 360 - c, 0x3a2c44); for (let j = c + 12, i = 0; j < 356; j += 9, i++) { b.rect(x - 13, j, 26, 1, 0x3a2c44); b.rect(x - 6 + (i % 2) * 8, j, 1, 9, 0x3a2c44); } b.rect(x - 17, c - 4, 34, 6, 0x7c5c74); b.rect(x - 17, c - 4, 34, 1, STEEL[2]); }
    for (const [x, y] of this.springs) if (Math.abs(x - X - 320) < 400) { b.style(ST.solid); const d = sim.sprung?.x === x ? Math.max(0, 14 - (sim.tick - sim.sprung.t)) : 0; for (const s of [-34, 18]) { b.rect(x + s, y - 40, 3, 40, OCHRE[0]); b.rect(x + s, y - 40, 1, 40, OCHRE[1]); } for (let i = -32; i <= 18; i++) { const q = R(Math.sin((i + 32) / 50 * Math.PI) * (6 + d)); b.rect(x + i, y - 38 + q, 1, 1, WHITE); } [[-28, SCARF[1]], [-14, TOP[2]], [2, ROSE[2]]].forEach(([i, c], k) => { const q = R(5 + d * .8 + Math.sin(t * 2 + k) * 1.5); b.rect(x + i, y - 37 + q, 12, 14, c); b.rect(x + i, y - 37 + q, 12, 2, WHITE); }); }
    sim.park.draw(b);
  },
};

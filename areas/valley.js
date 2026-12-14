// @ts-check
// THE FLOWER VALLEY. Between the mountain and the castle there is nearly no ground, only giant flowers. The flute's own place.
//   flowers that float up and down · a climb from flower to flower · mushrooms · thorns that hang from the sky
import { createParkour } from '../parkour.js'; import { ST, hash, WHITE, SCARF, ROSE, GOLD, STEEL } from '../kit.js';
const ME = 'YOU', W = 7120, F = (/** @type {number} */ x, /** @type {number} */ y) => [x, y, 200, -300];
/** @type {any} */
export default {
  id: 'valley', width: W, start: 60, exit: 7060, next: 'castle', music: 'valley', lanterns: true,
  zones: { earth: { tone: '#4a5a58', top: 'grass', pattern: 'courses', cell: [34, 14] } }, tones: { grass: '#78b078', leaf: '#58907c' },
  ground: [[0, 384, 304, 'earth'], [920, 1056, 304, 'earth'], [1104, 1200, 216, 'earth'], [1744, 1888, 232, 'earth'], [2088, 2240, 96, 'earth'], [2952, 3088, 240, 'earth'], [3568, 3688, 232, 'earth'], [4728, 4864, 288, 'earth'], [5560, 5704, 112, 'earth'], [6528, 7120, 288, 'earth']],
  ledges: [[3128, 3168, 272, 'earth'], [3240, 3280, 256, 'earth'], [3352, 3392, 240, 'earth'], [3456, 3504, 232, 'earth']], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], gears: [],
  ownSprings: true, springs: [[1040, 304, 440], [3150, 272, 390], [3260, 256, 390], [3370, 240, 390], [3480, 232, 390]],
  thorns: [[180, 206, 304], [980, 1004, 304], [1820, 1844, 232], [2176, 2196, 96], [3626, 3648, 232]],
  flowers: [F(470, 238), F(634, 226), [798, 234, 190, -290], F(1290, 155), F(1450, 150), F(1612, 158), [1970, 170, 90, -340], [2050, 92, 90, -300], F(2330, 70), F(2490, 92), F(2652, 116), F(2814, 140), F(3780, 170), F(3944, 158), F(4106, 152), F(4268, 158), F(4432, 152), [4594, 168, 190, -290], F(4950, 226), F(5114, 214), F(5278, 204), [5440, 188, 90, -340], [5520, 110, 90, -300], F(5790, 56), F(5950, 82), F(6112, 108), F(6276, 134), F(6440, 162)],
  float: { 3: [0, 18, 3.2], 4: [0, 22, 2.8], 5: [0, 18, 3.4], 9: [14, 12, 4], 10: [14, 12, 4], 13: [0, 20, 3], 15: [0, 20, 2.8], 17: [0, 14, 3.2], 19: [0, 22, 2.6], 20: [12, 14, 3.6], 24: [12, 10, 3.4], 25: [0, 18, 2.8], 26: [12, 10, 3.4] },
  vines: [[2410, 4], [4025, 66], [4350, 66], [4186, 60]], checks: [1772, 2990, 4770], fires: [[1150, 168], [2260, 60], [3425, 160]],
  light: { key: { azimuth: 125, elevation: 44, color: '#ffe8c8', intensity: .8 }, fill: { near: .5, far: .62 }, haze: { color: '#b8c8d8', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#88b4c8');
    b.add('sun', 'far', { box: [.56, .16, .0369, .19], kind: 'ellipse' }, '#fff0c0', { role: 'light', emis: 50 });
    b.add('ridge', 'far', b.FO([[0, .3], [.06, .24], [.13, .5], [.2, .62], [.3, .5], [.36, .36], [.44, .56], [.54, .66], [.64, .5], [.7, .34], [.78, .52], [.88, .6], [.95, .34], [1, .28], [1, 1], [0, 1]]), '#7098a8', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('hills', 'mid', b.FO([[0, .6], [.1, .7], [.22, .8], [.34, .68], [.46, .82], [.6, .74], [.74, .84], [.86, .7], [1, .64], [1, 1], [0, 1]]), '#4c7c80', { form: 'relief', pattern: { kind: 'clumps', cell: .04 } });
    for (const [x, y] of [[300, 304], [1120, 216], [1870, 232], [3070, 240], [4830, 288], [5610, 112], [6700, 288], [6950, 288]]) { b.add('post', 'play', b.B(x, y - 44, 4, 44), '#4a3a38'); b.lamp(x + 2, y - 48, '#ffd8a0', .24); }
  },
  folk: [{ who: 'maid', name: 'GARDENER', x: 120, say: [[['GARDENER', 'I only planted one, player.'], ['GARDENER', 'Then somebody held down the paste key.']]] }, { who: 'guard', name: 'LOST GUARD', x: 6800, say: [[['LOST GUARD', 'I went out to pick one flower.'], ['LOST GUARD', 'That was in version 0.3.']]] }],
  story: [{ x: 60, lines: [[ME, 'So many.']] }, { x: 300, hint: 'Nearly no ground here! Q from flower to flower!' }, { x: 1110, hint: 'These flowers float. Wait until one comes close!' }, { x: 1780, hint: 'Hold LEFT or RIGHT while you fly. You choose where it throws you!' }, { x: 3590, hint: 'Mind the thorns that hang down. Do not fly too high!' }, { x: 4800, hint: 'Up, up, and then the long way down!' }, { x: 6620, lines: [[ME, 'Again?'], [ME, '...No. The castle.']] }],
  /** @param {any} sim */ init(sim) { sim.v = {}; sim.objective = ''; sim.uses = []; sim.park = createParkour(sim, this); },
  goal: () => W, bot: (/** @type {any} */ sim, /** @type {any} */ p, /** @type {any} */ A) => sim.park.bot(p, A),
  /** @param {any} sim @param {number} dt @param {any} A */ update(sim, dt, A) { sim.park.update(dt, A); },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, X = sim.cam.x, t = sim.t, R = Math.round;
    b.style(ST.back); for (const [u, w] of [[.2, 26], [.9, 34], [1.7, 22], [2.6, 30]]) { const x = R(u * 560 - X * .22 + X); if (x < X - 40 || x > X + 660) continue; for (let i = 0; i < w; i += 3) { const s = 70 + hash(i, w) * 60, q = (t * s + hash(w, i) * 60) % 60; b.rect(x + i, 212, 3, 148, i % 2 ? 0x8cb8c8 : 0xa4ccd8); for (let j = -60; j < 148; j += 60) { const y = 212 + j + q; if (y > 212 && y < 340) b.rect(x + i, R(y), 2, 16, WHITE); } } b.rect(x - 5, 208, w + 10, 5, 0x4c7c80); b.rect(x - 5, 208, w + 10, 1, 0x78b078); }
    for (const [x, y] of this.springs) if (Math.abs(x - X - 320) < 360) { const d = sim.sprung?.x === x ? Math.max(0, 14 - (sim.tick - sim.sprung.t)) : 0, h = d > 8 ? -4 : d > 3 ? 2 : 0; b.style(ST.solid); b.rect(x - 5, y - 10 - h, 10, 10 + h, 0xe8dcc8); b.rect(x + 2, y - 10 - h, 3, 10 + h, 0xb8a898); for (let j = 0; j < 8; j++) { const w = R(17 * Math.sqrt(1 - ((7 - j) / 8.4) ** 2)); b.rect(x - w, y - 18 - h + j, w * 2, 1, j < 2 ? ROSE[2] : SCARF[1]); } for (const [i, j] of [[-9, -14], [2, -16], [8, -13]]) b.rect(x + i, y + j - h, 4, 2, WHITE); }
    b.style(ST.glow); for (let i = 0; i < 26; i++) { const x = ((hash(i, 1) * 700 + t * (8 + i % 5 * 3) - X * .7) % 700 + 700) % 700, y = 60 + hash(i, 2) * 270 + Math.sin(t * .9 + i) * 14; b.rect(R(X + x - 30), R(y), i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? GOLD : STEEL[3]); }
    sim.park.draw(b);
  },
};

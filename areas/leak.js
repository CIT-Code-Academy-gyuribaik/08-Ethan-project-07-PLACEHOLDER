// @ts-check
// THE TORN WORLD. Behind the paper everything he ever walked past lies in one heap, and it glitches. The devs let mobs loose on him.
import { shapeRect, formFlat, paintSurface } from '../engine/pixelcore.js';
import { ST, hash, INK, MAG, CYAN, PLUM } from '../kit.js'; import { wireSign } from '../stuff.js';
const ME = 'YOU', LOCK = 4170;
/** @type {any} */
export default {
  id: 'leak', torn: true, broken: true, specks: true, hearts: true, arrive: 'fall', width: 6500, start: 90, exit: 6420, next: 'options', music: 'night', hedge: 'hills',
  zones: { mix: { tone: '#544a6a', top: 'moss', pattern: 'courses', cell: [30, 10] }, wood: { tone: '#6a4630', top: 'moss', pattern: 'boards', cell: [40, 8] } },
  tones: { moss: '#8a7a3c', leaf: '#7a4a78', leaf2: '#4a6a78', iron: '#463a3e' },
  ground: [[0, 900, 320, 'mix'], [964, 1500, 320, 'mix'], [1800, 2540, 320, 'mix'], [2600, 2720, 304, 'mix'], [2780, 2910, 288, 'mix'], [2966, 3110, 272, 'mix'], [3170, 3300, 296, 'mix'], [3360, 4300, 320, 'mix'], [4470, 6500, 320, 'mix']],
  ledges: [[1110, 1190, 272, 'wood'], [3560, 3640, 272, 'wood'], [4620, 4700, 272, 'wood'], [5900, 5980, 272, 'wood']], ladders: [], pistons: [],
  thorns: [[1020, 1050, 320], [2830, 2856, 288], [5840, 5880, 320], [170, 196, 320], [612, 640, 320], [3830, 3866, 320], [5620, 5646, 320], [6380, 6410, 320]], blinks: [[1540, 312, 44], [1622, 300, 44], [1704, 308, 44]], rides: [{ path: [[4304, 320], [4424, 320]], w: 40 }],
  glitches: [[3440, 3530, 320], [4520, 4610, 320], [6020, 6140, 320]], flowers: [[4960, 254, 90, -370, 1], [4876, 176, 90, -330, 1], [4960, 98, 90, -330, 1], [5330, 254, 90, -370, 1], [5414, 176, 90, -330, 1]], high: [[5440, 132], [4986, 54]], checks: [1830, 3384, 4740],
  gates: [[LOCK, 216, 12, 104]],
  mobs: [['crawl', 470, 320, 110], ['crawl', 760, 320, 90], ['fly', 1330, 236, 80], ['crawl', 1380, 320, 90], ['fly', 2660, 206, 60], ['spit', 3060, 272, 0], ['crawl', 3720, 320, 80], ['fly', 4580, 220, 80], ['spit', 5990, 320, 0], ['crawl', 6230, 320, 90], ['fly', 6260, 226, 70], ['fly', 900, 226, 60], ['crawl', 2640, 304, 40], ['spit', 3880, 320, 0], ['fly', 5680, 220, 60]],
  arenas: [{ x0: 1900, x1: 2440, hint: 'They locked you in. Beat them all!', waves: [[['crawl', 2300, 320, 0], ['crawl', 2380, 320, 0]], [['fly', 2060, 220, 0], ['fly', 2330, 210, 0]], [['spit', 2390, 320, 0], ['crawl', 1960, 320, 0], ['fly', 2180, 200, 0]]] },
    { x0: 4900, x1: 5480, waves: [[['spit', 4950, 320, 0], ['spit', 5430, 320, 0]], [['crawl', 4960, 320, 0], ['crawl', 5040, 320, 0], ['crawl', 5400, 320, 0]], [['fly', 5060, 200, 0], ['fly', 5200, 220, 0], ['fly', 5340, 200, 0], ['crawl', 5420, 320, 0]]] }],
  cuts: ['gold', 'pink', 'white', 'blue'].map((color, i) => ({ kind: 'wire', color, ok: color === 'blue', x: 3950 + i * 46, y: 252, w: 4, h: 62, done: (/** @type {any} */ sim) => { sim.open(0); sim.tell(['DEV 2', 'he READ the sign?!']); } })),
  light: { key: { azimuth: 62, elevation: 46, color: '#e0a8d8', intensity: .66 }, fill: { near: .42, far: .5 }, haze: { color: '#5a3a68', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#3e2c54');
    // pieces of everywhere: the hills, the cubes, the pines, upside down too
    b.add('hills', 'far', b.FO([[0, .5], [.08, .42], [.16, .5], [.16, .3], [.22, .3], [.22, .54], [.34, .46], [.44, .58], [.5, .34], [.56, .58], [.66, .5], [.66, .28], [.73, .28], [.73, .56], [.86, .44], [1, .56], [1, 1], [0, 1]]), '#4c3a66', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('roof', 'far', b.FO([[0, 0], [1, 0], [1, .1], [.9, .06], [.84, .2], [.78, .08], [.6, .12], [.52, .05], [.44, .22], [.36, .06], [.2, .14], [.12, .05], [0, .12]]), '#4c3a66', { form: 'relief', pattern: { kind: 'courses', cell: .03 } });
    b.add('works', 'mid', b.FO([[0, .76], [.1, .7], [.1, .78], [.26, .72], [.4, .78], [.4, .68], [.52, .68], [.52, .78], [.7, .72], [.86, .78], [1, .7], [1, 1], [0, 1]]), '#3c3054', { form: 'relief', pattern: { kind: 'clumps', cell: .05 } });
    const T = { bark: '#4a3a48' }; for (const [x, h, r] of [[140, 120, 34], [620, 150, 44], [1250, 110, 36], [2500, 140, 36], [3700, 150, 44], [4800, 130, 36], [5640, 150, 46], [6320, 120, 38]]) b.tree(x, 320, h, r, T);
    b.house('h0', 260, 130, { h: 84, wall: '#6a5260', roof: '#7a3c50', windows: [[22, 60, 20, 20], [84, 60, 20, 20]], door: 64 });
    b.house('h1', 3440, 120, { h: 92, wall: '#5a5a78', roof: '#3c5a70', windows: [[20, 66, 20, 20]], door: 84 });
    b.house('h2', 5560, 150, { h: 80, wall: '#6a5260', roof: '#7a3c50', windows: [[24, 58, 20, 20], [104, 58, 20, 20]], door: 74 });
    for (const [x, y] of [[1000, 290], [1480, 290], [1940, 284], [2420, 284], [2660, 270], [3040, 222], [3240, 254], [3880, 290], [4280, 290], [4500, 290], [4930, 284], [5450, 284], [6080, 290], [6400, 290]]) b.lamp(x, y, '#ff9ad0');
  },
  gears: [],
  /** @param {any} P @param {any} h */
  art(P, h) { void h; for (let i = 0; i < 34; i++) { const x = 80 + i * 190 + Math.floor(hash(i, 1) * 90), y = 40 + Math.floor(hash(i, 2) * 130), w = 2 + Math.floor(hash(i, 3) * 4), n = 2 + Math.floor(hash(i, 4) * 3); for (let a = 0; a < w; a++) for (let c = 0; c < n; c++) paintSurface(P, shapeRect(x + a * 16, y + c * 16, 16, 16), formFlat(), { ramp: [INK, PLUM, MAG], body: (a + c) & 1 ? 0 : 1, occ: 0, light: { unlit: true } }, { z: .57 }); } },
  folk: [],
  story: [
    { x: 60, lines: [[ME, 'What did I do?']] },
    { x: 300, lines: [['DEV', 'there! let the mobs out. ALL of them.']] },
    { x: 340, hint: 'X cuts. You have three hearts!' },
    { x: 1080, hint: 'In the air: hold DOWN and press X to bounce on them.' },
    { x: 1520, lines: [['DEV 2', 'the sky has a hole in it. the SKY.']] },
    { x: 2560, lines: [['DEV', 'he beat them? he has no hit points. he never HAD hit points.']] },
    { x: 3700, hint: 'Only one wire opens the gate. Read the sign!' },
    { x: 4480, lines: [['DEV 2', 'launch day is tomorrow. look at it. LOOK at it.']] },
    { x: 5700, lines: [['DEV', 'he beat ALL of them? who made these mobs?']] },
  ],
  /** @param {any} sim */ init(sim) { sim.v = { step: 'go' }; sim.objective = ''; sim.uses = []; },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > LOCK) sim.open(0); },
  /** @param {any} sim */ goal(sim) { return sim.gates[0] && sim.ctl.anim.x < LOCK ? 4084 : 6460; },
  /** @param {any} h */ route(h) { return [[1490, { to: 1484 }], [1530, h.blink()], [4290, { to: 4288 }], [4320, { ride: h.R[0], until: 1 }], [6460, { to: 6460 }]]; },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, f = Math.floor(sim.tick / 8), X = sim.cam.x; wireSign(sim, r, 3830, 150, ['It is NOT the pink one.', 'It does not hang', 'next to the pink one.'], !sim.gates[0]);
    b.style(ST.back); for (let i = 0; i < 12; i++) { const x = 300 + i * 540, y = 60 + Math.floor(hash(i, 8) * 80) + Math.round(Math.sin(sim.t + i) * 5); if (x < X - 80 || x > X + 720) continue; for (let k = 0; k < 6; k++) b.rect(x + Math.floor((hash(f, k + i) - .5) * 8), y + k * 5, 30 + Math.floor(hash(k, i) * 24), 4, k % 3 ? PLUM : k % 2 ? MAG : CYAN); }
  },
};

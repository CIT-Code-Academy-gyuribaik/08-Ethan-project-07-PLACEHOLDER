// @ts-check
// THE REST OF THE PAPER. He woke up in the white grid and walks on. The devs' own tools lie around: a pencil that draws ground,
// a ruler that flings, dots to connect, a paper cutter. With the cutter he cuts his way out, and THAT breaks the world.
import { drawDoodles } from '../decor.js';
import { ST, hash, INK, WHITE, ASH, R_DARK, OCHRE, GOLD, STEEL, MAG, CYAN } from '../kit.js';
import { Q } from '../paper.js'; import { createPens, createDots, NOTE } from '../stuff.js'; import { font } from '../engine/pixelcore.js';
const ME = 'YOU', TEAR = 4260;
const PENS = [{ x: 830, y: 320, t: 2.6, plats: [[936, 312, 60], [1036, 302, 60], [1138, 310, 60]] }, { x: 3370, y: 320, t: 2.5, plats: [[3456, 312, 54], [3548, 302, 54], [3640, 292, 54], [3732, 300, 54], [3824, 310, 48]] }];
const DOTS = [[2390, 262], [2110, 262], [2300, 300], [2250, 258], [2190, 300]];
/** @type {any} */
export default {
  id: 'desk', flat: true, paper: true, width: 4480, start: 70, next: 'leak', music: 'void', free: [],
  zones: { paper: { tone: '#b4c0dc', top: 'edge', pattern: 'panels', cell: [16, 16] } }, tones: { edge: '#e8eefc', line: '#9cb0dc' },
  ground: [[0, 900, 320, 'paper'], [1238, 1640, 320, 'paper'], [1640, 2000, 232, 'paper'], [2000, 3000, 320, 'paper'], [3170, 3420, 320, 'paper'], [3910, 4480, 320, 'paper']],
  ledges: [], ladders: [], rides: [], pistons: [], blinks: [], glitches: [], thorns: [[1400, 1430, 320], [2560, 2590, 320], [240, 266, 320], [470, 506, 320], [600, 626, 320], [1510, 1536, 320], [3310, 3336, 320]], springs: [[1600, 320, 440]],
  gates: [[2460, 216, 12, 104]], checks: [1900, 3230],
  power: ['cutter', 2700, 320],
  cuts: [{ kind: 'sheet', x: 2800, y: 0, w: 14, h: 320, n: 2 }, { kind: 'rope', x: 2960, y: 262, w: 5, h: 44, n: 1, plank: [2996, 320, 178] }, { kind: 'sheet', x: 4000, y: 0, w: 14, h: 320, n: 2 }, { kind: 'sheet', x: 4080, y: 0, w: 14, h: 320, n: 2 }, { kind: 'tear', x: TEAR, y: 0, w: 22, h: 320, n: 4, done: (/** @type {any} */ sim) => sim.v.rip() }],
  light: { key: { azimuth: 90, elevation: 60, color: '#ffffff', intensity: .9 }, fill: { near: .7, far: .8 }, haze: { color: '#dfe6f6', from: .05, to: .3 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#e6ecfa');
    b.add('sheet', 'far', b.FO([[0, .3], [.2, .3], [.2, .22], [.46, .22], [.46, .36], [.7, .36], [.7, .26], [1, .26], [1, 1], [0, 1]]), '#d6def2', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    b.add('sheet2', 'mid', b.FO([[0, .74], [.3, .74], [.3, .68], [.6, .68], [.6, .76], [1, .76], [1, 1], [0, 1]]), '#c6d0ea', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    for (const [x, y] of [[200, 60], [1100, 60], [1800, 60], [2600, 60], [3400, 60], [4200, 60]]) b.lamp(x, y, '#ffffff', .5);
  },
  gears: [], art() {}, folk: [],
  story: [
    { x: 160, lines: [[ME, 'It keeps going.']] },
    { x: 700, hint: 'Press E at the pencil. Then be quick!' },
    { x: 1450, hint: 'The ruler flings you up.' },
    { x: 2030, hint: 'Connect the dots! 1, 2, 3, 4, 5.' },
    { x: 2620, lines: [['DEV 2', 'is he still in the drawing room?'], ['DEV', 'sure. where else would he go?']] },
    { x: 2740, hint: 'Press X to cut the paper!' },
    { x: 2850, hint: 'Cut the rope!' },
    { x: 4110, lines: [[ME, 'This is the edge of the paper.'], [ME, 'And there is something behind it.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { step: 'look', white: 0, t: 0, shake: 0 }; sim.objective = ''; sim.pens = createPens(sim, PENS); sim.uses = [...sim.pens.uses];
    sim.puz = createDots(sim, { dots: DOTS, floor: 320, done: () => { sim.open(0); sim.cam.addTrauma(.4); sim.hint('You drew a key!'); } });
    s.rip = () => {                                                    // the one thing he should never have done
      s.step = 'rip'; s.t = 0; sim.music.hush(); sim.cam.addTrauma(1); sim.sound('explosion');
      sim.scene([{ wait: 1.1 }, { say: [[ME, '...oh.']] }, { do: () => { sim.broken = true; sim.sound('error'); sim.sound('explosion', { pitch: .6 }); sim.cam.addTrauma(1); } }, { wait: 1.6 }, { say: [['DEV 2', 'why is my screen RED?'], ['DEV', 'he cut through the paper. he cut through EVERYTHING.'], ['DEV 2', 'this is not one little npc any more.'], ['DEV', 'stop him. use everything we have.']] }, { do: () => { s.step = 'fall'; sim.sound('growl'); sim.cam.addTrauma(1); } }, { wait: 1.2 }], () => sim.leave('leak', { out: 20, hold: 8, in: 24, color: MAG }));
    };
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (x > 2460) { sim.puz.won = true; sim.open(0); } },
  /** @param {any} sim @param {number} dt */
  update(sim, dt) { const s = sim.v; sim.pens.update(dt); if (s.step !== 'look') s.t += dt; if (s.step === 'fall') s.white = Math.min(1, s.white + dt); },
  /** @param {any} sim */
  goal(sim) { const x = sim.ctl.anim.x, p = sim.pens.next(x); if (x < 900) return Number.isFinite(p) && p < 900 ? p : 1300; if (x < 2460 && !sim.puz.won) return x < 2040 ? 2040 : sim.puz.goal(); if (x > 3180 && x < 3420) return Number.isFinite(p) ? p : 3950; return x < 3180 ? 3200 : TEAR - 14; },
  /** @param {any} _h */ route(_h) { return []; },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const s = sim.v, b = r.batch, X = sim.cam.x, dark = sim.broken, ln = dark ? R_DARK[3] : ASH[2], f = Math.floor(sim.tick / 5);
    b.style(ST.paper); b.rect(X, 0, 640, 360, dark ? INK : WHITE); b.style(ST.line);
    for (let x = Math.floor(X / Q) * Q; x < X + 650; x += Q) b.rect(x, 0, 1, 360, ln); for (let y = 0; y < 360; y += Q) b.rect(X, y, 640, 1, ln);
    // notes the devs left on the paper
    b.style(ST.pic); if (!dark) drawDoodles(b, this, X); const note = (/** @type {number} */ x, /** @type {number} */ y, /** @type {string[]} */ l) => { if (Math.abs(x - X - 320) > 460) return; const w = Math.max(...l.map((t) => font.measure(t, NOTE))) + 22; b.rect(x, y, w, 14 + l.length * 20, GOLD); b.rect(x, y, w, 4, 0xeccc84); l.forEach((t, i) => sim.marks.push([t, x + 11 - X, y + 10 + i * 20, NOTE, INK])); };
    note(300, 150, ['TO DO: draw more people', 'TO DO: sleep']); note(1290, 130, ['do NOT leave the cutter', 'on the paper again!!']); note(2560, 150, ['who keeps moving', 'my cutter?']); note(3900, 120, ['edge of the paper', 'nothing behind it', '(i hope)']);
    b.style(ST.floor); for (const [a, z, y] of this.ground) { const q = Math.max(a, X), w = Math.min(z, X + 640) - q; if (w <= 0) continue; b.rect(q, y, w, 360 - y, dark ? INK : WHITE); for (let x = Math.ceil(q / Q) * Q; x < q + w; x += Q) b.rect(x, y, 1, 360 - y, ln); for (let k = Math.ceil(y / Q) * Q; k < 360; k += Q) b.rect(q, k, w, 1, ln); b.rect(q, y, w, 3, dark ? MAG : INK); if (a >= X) b.rect(a, y, 3, 360 - y, dark ? MAG : INK); if (z <= X + 640) b.rect(z - 3, y, 3, 360 - y, dark ? MAG : INK); }
    sim.pens.draw(r);
    { const x = 1556, y = 320; b.style(ST.solid); b.rect(x, y - 13, 62, 5, INK); b.rect(x + 1, y - 12, 60, 3, OCHRE[3]); for (let i = 0; i < 60; i += 5) b.rect(x + 1 + i, y - 12, 1, i % 20 ? 1 : 2, INK); }
    if (s.step !== 'look') {                                           // what comes in through the cut
      b.style(ST.glow); const w = Math.min(150, 6 + s.t * 22), n = Math.min(44, Math.floor(s.t * 26)); for (let y = 0; y < 320; y += 4) { const q = Math.round(w * (.4 + hash(f, y) * .6) * (1 - Math.abs(y - 170) / 260)); b.rect(TEAR + 11 - (q >> 1), y, q, 4, INK); b.rect(TEAR + 11 - (q >> 1) - 5, y, 5, 4, hash(y, f) > .5 ? MAG : CYAN); b.rect(TEAR + 11 + (q >> 1), y, 5, 4, hash(y, f) > .5 ? CYAN : MAG); }
      for (let i = 0; i < n; i++) { let cx = TEAR + 10, cy = 40 + hash(i, 1) * 260; const a = hash(i, 2) * 6.28; for (let k = 0; k < s.t * 14; k++) { cx += Math.cos(a + (hash(i, k) - .5) * 2) * 9; cy += Math.sin(a + (hash(k, i) - .5) * 2) * 7; b.rect(Math.round(cx), Math.round(cy), 5, 2, (i + k) % 3 ? (i % 2 ? MAG : CYAN) : INK); } }
    } void STEEL;
  },
  /** @param {any} sim @param {any} r */
  fx(sim, r) { const s = sim.v, f = Math.floor(sim.tick / 3); if (s.step === 'look') return; if (s.t < .25) r.fx.rect(sim.cam.x, 0, 640, 360, WHITE, 1 - s.t * 4); if (sim.broken) for (let y = 0; y < 360; y += 12) if (hash(y, f) > .72) r.fx.rect(sim.cam.x + hash(f, y) * 500, y, 60 + hash(y, f + 1) * 240, 5, hash(y, 3) > .5 ? MAG : CYAN, .9); },
};

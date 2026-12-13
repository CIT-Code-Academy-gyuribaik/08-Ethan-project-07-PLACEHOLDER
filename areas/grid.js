// @ts-check
// THE WHITE GRID. Where the devs draw people. On the wall: every movement of his. Some of them nobody drew.
// Then the floor lets go of him, and his own picture starts to smile.
import { FONT_BOLD } from '../engine/pixelcore.js';
import { createMirror } from '../mirror.js';
import { Q, BIG, drawHim } from '../paper.js';
import { ST, hash, MAG, INK, WHITE, GOLD, ASH, R_DARK } from '../kit.js';
const ME = 'YOU', NOTE = 1410, HOLE = 2080, PIC = 2180, C = 2960, FLOOR = 320;
/** what is on the wall: [x, label, pose, drawn by a dev?] */
const FRAMES = /** @type {[number, string, string, boolean][]} */ ([[270, 'stand', 'stand', true], [420, 'say line', 'talk', true], [570, 'wave', 'wave', true], [770, 'walk 1', 'w0', true], [920, 'walk 2', 'w1', true], [1070, 'walk 3', 'w2', true], [1220, 'walk 4', 'w3', true], [1560, 'jump', 'jump', false], [1700, 'climb', 'climb', false], [1840, 'run away', 'run', false], [1980, 'say no', 'no', false], [PIC, 'npc_07', 'stand', true]]);
/** @type {any} */
export default {
  id: 'grid', flat: true, arrive: 'fall', width: 3280, start: 120, next: 'desk', free: [2810], music: 'void', paper: true, falls: HOLE,
  zones: { paper: { tone: '#b4c0dc', top: 'edge', pattern: 'panels', cell: [16, 16] } }, tones: { edge: '#e8eefc', line: '#9cb0dc' },
  ground: [[0, 16, FLOOR, 'paper']], floors: [[16, 2400, FLOOR], [2640, 3280, FLOOR]],      // the floors are drawn, so a whole one can vanish
  ledges: [], ladders: [], rides: [], pistons: [], thorns: [], blinks: [], glitches: [], memories: [[680, 262], [1270, 262]], checks: [2810],
  light: { key: { azimuth: 90, elevation: 60, color: '#ffffff', intensity: .9 }, fill: { near: .7, far: .8 }, haze: { color: '#dfe6f6', from: .05, to: .3 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#e6ecfa');
    b.add('sheet', 'far', b.FO([[0, .3], [.1, .3], [.1, .22], [.26, .22], [.26, .36], [.42, .36], [.42, .26], [.6, .26], [.6, .34], [.78, .34], [.78, .24], [1, .24], [1, 1], [0, 1]]), '#d6def2', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    b.add('sheet2', 'mid', b.FO([[0, .74], [.2, .74], [.2, .68], [.46, .68], [.46, .76], [.7, .76], [.7, .7], [1, .7], [1, 1], [0, 1]]), '#c6d0ea', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    for (const [x, y] of [[120, 60], [700, 60], [1410, 60], [2160, 40], [2700, 60], [3220, 60]]) b.lamp(x, y, '#ffffff', .5);
  },
  gears: [],
  /** @param {any} P @param {any} h */
  art() {},
  folk: [],
  story: [
    { x: 150, lines: [[ME, 'It is so white.']] },
    { x: 380, lines: [[ME, 'That is me.']] },
    { x: 1500, lines: [[ME, 'These are empty.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { step: 'look', done: FRAMES.map((f) => f[3]), at: /** @type {number[]} */ ([]), mad: 0, out: 0, dark: 0, white: 0, /** @type {any} */ floor: sim.world.addSolid(16, FLOOR, 2384, 40) }; sim.world.addSolid(2640, FLOOR, 640, 40); sim.objective = ''; sim.uses = [];
    sim.boss = createMirror(sim, { c: C, half: 280, floor: FLOOR, hp: 5,
      onPhase: () => sim.scene([{ wait: .5 }, { say: [['YOU?', 'Ow. Ow. OW.'], ['YOU?', 'You learned that from me.'], ['YOU.', 'No more mirror.']] }, { do: () => { s.dark = .01; sim.cam.addTrauma(.8); sim.sound('explosion'); sim.music.mode('mirror2'); } }, { wait: .8 }], () => sim.hint('He runs where you ran. Keep moving! Lead him under the pen.')),
      onWin: () => sim.scene([{ wait: .6 }, { say: [['YOU.', 'If I go, who are you?'], [ME, 'Me.']] }, { do: () => { s.white = 2.2; sim.sound('explosion'); sim.cam.addTrauma(1); } }, { wait: 1 }, { do: () => s.wake() }, { wait: 2.4 }, { say: [[ME, '...'], [ME, 'It was only in my head.']] }, { wait: .6 }], () => sim.hint('The paper goes on. Walk to the right.')) });
    s.wake = () => { s.step = 'wake'; s.mad = s.dark = s.out = 0; sim.boss.gone = true; if (!s.floor) s.floor = sim.world.addSolid(16, FLOOR, 2384, 40); sim.look.on = false; sim.place(PIC, FLOOR); sim.music.mode('old'); };
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (x > 2600) { sim.v.step = 'arena'; sim.v.done.fill(true); } else if (x > NOTE) sim.v.step = 'sheet'; },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    if (sim.v.step === 'wake' && A.x > 2350 && !sim.leaving) { sim.place(2350, FLOOR, true); sim.leave(); }
    const s = sim.v, B = sim.boss; s.white = Math.max(0, s.white - dt); if (s.dark > 0) s.dark = Math.min(1, s.dark + dt * 1.5);
    if (s.step === 'look' && A.x > NOTE - 30 && sim.hold <= 0) {
      s.step = 'note'; sim.music.hush(); sim.scene([{ walk: NOTE }, { wait: .6 }, { say: [['NOTE', 'NPC_07. job: first quest giver.'], ['NOTE', 'status: PLACEHOLDER. swap for a real character later.']] }, { wait: .5 }], () => { sim.card('PLACEHOLDER', '', 4, true); sim.cam.addTrauma(.5); sim.sound('explosion'); sim.after2 = () => { sim.talk([[ME, 'A placeholder.'], [ME, 'I was never supposed to stay.']]); sim.after = () => { s.step = 'sheet'; sim.music.hush(false); }; }; });
    }
    if (s.step === 'sheet') FRAMES.forEach((f, i) => {
      if (s.done[i] || Math.abs(A.x - f[0]) > 16) return; s.done[i] = true; s.at[i] = sim.t; sim.sound('pickup', { pitch: .8 + i * .06 }); sim.cam.addTrauma(.12);
      if (s.done.every(Boolean)) { s.step = 'self'; sim.scene([{ walk: f[0] + 30 }, { wait: .5 }, { say: [[ME, 'Nobody drew these.'], [ME, 'I did them myself.']] }, { wait: .5 }, { say: [[ME, 'I am me.']] }]); }
    });
    if (s.step === 'note' || s.step === 'look' || s.step === 'sheet') { if (A.x > HOLE - 20) sim.place(HOLE - 22, A.y, true); }
    if (A.x > PIC + 60 && A.x < 2600 && s.step !== 'fall' && s.step !== 'wake') sim.place(PIC + 58, A.y, true); if (s.step === 'self' && A.x > PIC - 14 && !sim.cine) { s.step = 'fall'; sim.music.hush(); sim.scene([{ wait: 1.2 }, { do: () => { sim.world.removeSolid(s.floor); s.floor = null; sim.cam.addTrauma(.6); sim.sound('land_hard'); } }, { wait: 2.6 }]); }
    if (s.step === 'fall' && A.y > 352) { s.step = 'arena'; s.white = .8; sim.look.x = C - 4; sim.look.on = true; sim.place(2810, 60); }
    if (s.step === 'arena') {
      sim.look.on = true; sim.look.y = FLOOR - 16; if (!sim.cine) sim.look.x = C - 4; if (A.x < 2690 && !B.on) sim.place(2692, A.y, true);
      if (s.grin) s.mad = Math.min(1, s.mad + dt * .5); if (s.step2) s.out = Math.min(1, s.out + dt * 1.1); if (B.met) s.out = 1;
      if (!B.on && !B.won && A.grounded && sim.hold <= 0 && !sim.cine && sim.dead <= 0) {
        if (!B.met) { sim.music.hush(); sim.scene([{ cam: C - 4, t: .8 }, { wait: 1 }, { do: () => { s.grin = true; sim.sound('error'); } }, { wait: 2.4 }, { say: [['YOU?', 'Welcome to Willowmere, traveler.']] }, { do: () => { B.mx = B.f0 = 2 * C - A.x; B.my = FLOOR; s.step2 = true; sim.sound('growl'); sim.cam.addTrauma(.5); } }, { until: () => s.out >= 1 }, { do: () => { B.met = true; sim.sound('land_hard'); sim.cam.addTrauma(.5); } }, { wait: .7 }, { say: [['YOU?', 'Looks like... me.'], ['YOU?', 'Go on. Hit me. See what happens.']] }], () => { B.start(); sim.hint('He copies you. Do not touch him! Make the PEN hit him.'); }); }
        else B.start();
      }
    }
  },
  /** @param {any} sim */
  goal(sim) { const s = sim.v; return s.step === 'arena' ? 2810 : s.step === 'wake' ? 2380 : s.step === 'look' ? NOTE : PIC; },
  /** @param {any} _h */ route(_h) { return []; },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const s = sim.v, b = r.batch, X = sim.cam.x, dark = s.dark > 0 && s.dark * 640;
    b.style(ST.paper); b.rect(X, 0, 640, 360, dark ? INK : WHITE);
    b.style(ST.line); const c = dark ? R_DARK[3] : ASH[2]; for (let x = Math.floor(X / Q) * Q; x < X + 650; x += Q) b.rect(x, 0, 1, FLOOR, c); for (let y = 0; y < FLOOR; y += Q) b.rect(X, y, 640, 1, c);
    const f7 = Math.floor(sim.tick / 7), box = (/** @type {number} */ x, /** @type {number} */ col) => { b.style(ST.pic); for (const [a, y, w, h] of [[-70, 130, 141, 2], [-70, 290, 141, 2], [-70, 130, 2, 160], [69, 130, 2, 160]]) b.rect(x + a, y, w, h, col); };
    if (X > 2300) {                                                    // his drawing. It smiles, and then it is not on the paper any more
      box(C, dark ? ASH[1] : INK); sim.marks.push([s.out >= 1 ? '...' : 'npc_07', C - 66 - X, 116, FONT_BOLD, dark ? WHITE : INK]); const B = sim.boss, u = s.out * s.out * (3 - 2 * s.out);
      if (s.out < 1) { b.style(ST.body); const q = Math.max(1, Math.round(BIG - 4 * u)); if (s.mad > .3) for (let n = 0; n < 6; n++) if (hash(f7 >> 1, n) < s.mad) b.rect(C - 70 + Math.floor(hash(n, f7 >> 1) * 14) * Q + 1, 140 + Math.floor(hash(f7 >> 1, n + 40) * 15) * Q + 1, Q - 1, Q - 1, n % 3 ? INK : MAG); drawHim(b, 'front', C + (B.mx - C) * u, 285 + 35 * u, q, { face: s.mad > .7 ? 2 : s.mad > .25 ? 1 : 0, mad: s.mad > .1 ? s.mad : 0, f: f7 }); }
    }
    FRAMES.forEach(([x, name, pose, drawn], i) => {
      if (Math.abs(x - X - 320) > 400) return; const on = s.done[i], k = drawn ? 1 : on ? Math.min(1, (sim.t - (s.at[i] ?? -9)) / .8) : 0;
      box(x, on ? INK : ASH[1]);
      b.style(ST.body); if (k > 0) drawHim(b, x === PIC ? 'front' : pose, x, 285, BIG, { face: x === PIC ? 0 : undefined, on: k < 1 ? (a, j) => hash(a + j * 34, i) < k : undefined });      // his own ones draw themselves, square by square
      sim.marks.push([on ? name : 'nobody drew this', x - 66 - X, 116, FONT_BOLD, on ? INK : 0x46548c]);
    });
    if (Math.abs(NOTE - X - 320) < 400) { b.style(ST.pic); b.rect(NOTE - 46, 190, 92, 74, GOLD); b.rect(NOTE - 46, 190, 92, 8, 0xeccc84); for (let i = 0; i < 4; i++) b.rect(NOTE - 36, 208 + i * 12, [70, 58, 66, 34][i], 4, i === 1 ? MAG : R_DARK[3]); }
    const ln = dark ? R_DARK[3] : ASH[2]; b.style(ST.floor);
    for (const [a, z] of [...(s.floor ? [[0, 2400]] : []), [2640, 3280]]) { const q = Math.max(a, X), w = Math.min(z, X + 640) - q; if (w <= 0) continue; b.rect(q, FLOOR, w, 40, dark ? INK : WHITE); b.rect(q, FLOOR, w, 3, dark ? MAG : INK); for (let x = Math.ceil(q / Q) * Q; x < q + w; x += Q) b.rect(x, FLOOR + 3, 1, 37, ln); for (let y = 10; y < 40; y += Q) b.rect(q, FLOOR + y, w, 1, ln); }
  },
  /** @param {any} sim @param {any} r */
  fx(sim, r) { sim.boss.ink(r); if (sim.v.white > 0) r.fx.rect(sim.cam.x, 0, 640, 360, WHITE, Math.min(1, sim.v.white)); },
};

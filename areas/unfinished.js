// @ts-check
// THE GREY PLACE. Nobody finished it. The devs delete the map behind him, and then the road ends. They catch him.
import { shapeRect, formFlat, paintSurface } from '../engine/pixelcore.js';
import { ST, hash, CYAN, INK, SEA, WHITE, blank } from '../kit.js';
import { createLetters } from '../puzzle.js';
const Q = (/** @type {number} */ u) => 2340 + u, ARENA = 5096, EDGE = 5960, ME = 'YOU';
/** @type {any} */
export default {
  gates: [[1140, 216, 12, 104]], id: 'unfinished', width: 6400, start: 90, next: 'grid', music: 'void', broken: true, specks: true, codeFrom: 2400,
  zones: { grey: { tone: '#625d6a', top: 'grey', pattern: 'panels', cell: [16, 16] }, void: { tone: '#4a4668', top: 'void', pattern: 'panels', cell: [16, 16] } },
  tones: { grey: '#77717f', void: '#5d5984' },
  ground: [[0, 424, 320, 'grey'], [744, 1184, 320, 'grey'], [1504, 1904, 320, 'grey'], [1960, Q(4), 320, 'grey'], [Q(60), Q(284), 320, 'grey'], [Q(340), Q(444), 304, 'void'], [Q(500), Q(644), 288, 'void'], [Q(708), Q(852), 304, 'void'], [Q(900), Q(980), 288, 'void'], [Q(1028), Q(1116), 272, 'void'], [Q(1164), Q(1284), 288, 'void'],
    [Q(1348), Q(1556), 320, 'void'], [Q(1612), Q(1796), 304, 'void'], [Q(1844), Q(1940), 288, 'void'], [Q(1988), Q(2068), 272, 'void'], [Q(2116), Q(2236), 256, 'void'], [Q(2236), Q(2476), 320, 'void'], [Q(2532), Q(2700), 320, 'void'], [ARENA, EDGE, 320, 'void']],
  ledges: [[464, 528, 296, 'grey'], [568, 632, 272, 'grey'], [672, 720, 296, 'grey'], [1640, 1720, 272, 'grey'], [Q(164), Q(188), 304, 'grey'], [5360, 5424, 272, 'void']],
  ladders: [], rides: [], pistons: [], thorns: [[2262, 2290, 320], [2900, 2926, 288], [3106, 3132, 304], [4030, 4058, 304], [5560, 5596, 320], [5700, 5726, 320], [5820, 5850, 320]],
  blinks: [[1224, 312, 40], [1300, 300, 40], [1376, 292, 40], [1448, 304, 40]],
  glitches: [[1560, 1628, 320], [1740, 1860, 320], [2060, 2180, 320], [Q(1390), Q(1500), 320], [Q(2290), Q(2400), 320]],
  high: [[5526, 54]], flowers: [[5500, 254, 90, -370, 1], [5416, 176, 90, -330, 1], [5500, 98, 90, -330, 1]],
  checks: [1520, Q(76), Q(920), Q(1860)],
  boxes: { tele: .7, cool: 1.3, zones: [[160, 400], [1520, 1880], [1980, Q(2690)]], from: 160 },
  chase: { from: Q(20), to: EDGE, speed: 114, lag: 215 },
  light: { key: { azimuth: 125, elevation: 48, color: '#d8a8a0', intensity: .55 }, fill: { near: .37, far: .46 }, haze: { color: '#4a3a56', from: .15, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#4a4468');
    b.add('cubes', 'far', b.FO([[0, .5], [.07, .5], [.07, .3], [.15, .3], [.15, .56], [.24, .56], [.24, .38], [.31, .38], [.31, .6], [.42, .6], [.42, .44], [.5, .44], [.5, .64], [.64, .64], [.64, .5], [.72, .5], [.72, .68], [1, .68], [1, 1], [0, 1]]), '#453f60', { form: 'relief', pattern: { kind: 'panels', cell: .05 } });
    b.add('works', 'mid', b.FO([[0, .72], [.12, .72], [.12, .66], [.26, .66], [.26, .76], [.44, .76], [.44, .82], [1, .82], [1, 1], [0, 1]]), '#3a3048', { form: 'relief', pattern: { kind: 'panels', cell: .07 } });
    b.hall(0, Q(140), [[190, 400, 46], [520, 700, 50], [1200, 1480, 40], [1780, 1940, 60], [2200, 2320, 70]], { tone: '#625d6a', pattern: { kind: 'panels', cell: .09 }, form: 'flat', sill: '#77717f' });
    for (const [x, y] of [[120, 290], [440, 262], [780, 296], [1130, 290], [1540, 290], [1890, 290], [2100, 290], [Q(250), 290]]) b.lamp(x, y, '#ffe6c8');
    for (const [x, y] of [[Q(392), 280], [Q(780), 280], [Q(1072), 244], [Q(1450), 296], [Q(1700), 280], [Q(2170), 230], [Q(2360), 296], [Q(2620), 296], [5200, 292], [5400, 292], [5560, 292], [5760, 280], [5930, 290]]) b.lamp(x, y, '#8fd8ff');
  },
  gears: [[860, 150, 64, 36, 6, 'grey', .49, 1.5], [1080, 130, 40, 1, 4, 'grey', .48, -2.5], [1620, 130, 54, 1, 0, 'grey', .49, 1.5], [2080, 140, 60, 8, 4, 'grey', .49, 1.5]],
  /** @param {any} P @param {any} h */
  art(P, h) {
    for (const [x, y, w, hh] of [[40, 60, 96, 64], [420, 120, 64, 80], [900, 236, 48, 84], [1500, 60, 96, 48], [1980, 70, 80, 96], [2360, 90, 80, 48]])
      for (let j = 0; j < hh; j += 16) for (let i = 0; i < w; i += 16) paintSurface(P, shapeRect(x + i, y + j, Math.min(16, w - i), Math.min(16, hh - j)), formFlat(), { ramp: [INK, SEA, SEA], body: ((i + j) >> 4) & 1 ? 0 : 1, occ: 0, light: { unlit: true } }, { z: .52 });
    for (let x = this.codeFrom + 90, b = 0; x < 5800; x += 176, b++) for (let l = 0, ind = 0, y = 40 + (b * 29) % 40; l < 17; l++, y += 11) {
      const q = (/** @type {number} */ k) => hash(b * 31 + l, k); if (q(1) < .14) { ind = 0; continue; }
      let cx = x + ind * 10; ind = Math.max(0, Math.min(3, ind + (q(2) > .6 ? 1 : q(2) < .3 ? -1 : 0)));
      for (let w = 0, n = 1 + Math.floor(q(3) * 4); w < n && cx < x + 150; w++) { const len = 8 + Math.floor(q(4 + w) * 26), c = q(9 + w); paintSurface(P, shapeRect(cx, y, len, 3), formFlat(), { ramp: c > .86 ? [SEA, WHITE] : c > .7 ? [SEA, CYAN] : h.ramp('void'), body: c > .7 ? 0 : 3, emis: 26, occ: 0 }, { z: .56 }); cx += len + 5; }
    }
  },
  story: [
    { x: 790, lines: [['NPC_04', 'line goes here.'], ['NPC_05', 'line goes here.'], ['NPC_06', 'line goes here.'], [ME, 'They have no faces.']], hold: true },
    { x: 900, lines: [['DEV', 'this door has a password. it is the one thing that never, ever happened.']] },
    { x: 925, hint: 'Jump into the letters to spell the password.' },
    { x: 1190, lines: [['DEV', 'there is nothing there to stand ON. go home.']] },
    { x: 1530, lines: [['DEV', 'you are three sprites and a sentence!']] },
    { x: 1980, lines: [['DEV 2', 'he is FAST. who made him fast?']] },
    { x: Q(20), lines: [['DEV', 'fine. i am deleting the whole map.']] },
    { x: Q(520), lines: [['DEV', 'why is he JUMPING. i never gave him a jump.']] },
    { x: Q(1370), lines: [[ME, 'Leave me alone!']] },
    { x: Q(1860), lines: [['DEV 2', 'should we stop him?'], ['DEV', 'no need. we never finished this road.']] },
    { x: ARENA + 60, lines: [[ME, 'Roads do not end.'], ['DEV', 'this one does.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const grey = sim.ramp('grey');
    sim.v = { step: 'run', up: 0, white: 0, clones: [820, 856, 892].map((x, i) => ({ x, R: blank(`npc${i + 4}`, grey) })) }; sim.objective = ''; sim.uses = [];
    sim.puz = createLetters(sim, { word: 'RAIN', letters: [['N', 925], ['S', 962], ['R', 999], ['O', 1036], ['I', 1073], ['A', 1110]], y: 262, floor: 320, sign: [1076, 184], wrong: () => sim.tell(['DEV', 'nope. wrong.']), done: () => { sim.open(0); sim.cam.addTrauma(.4); sim.tell(['DEV', 'how did you... fine. FINE.']); } });
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (x > 1140) { sim.puz.won = true; sim.puz.got = 4; sim.open(0); } },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; if (s.step === 'run' && A.x > EDGE - 34) {           // nowhere left to run
      s.step = 'caught'; sim.chasing = false; sim.sound('hit'); sim.music.hush(); const at = { x: EDGE - 40, y: 306 };
      sim.scene([{ walk: EDGE - 40 }, { cam: EDGE + 30, t: 1.4 }, { wait: .8 }, { say: [[ME, '...'], ['DEV', 'end of the road, little guy.']] }, { do: () => { sim.cOn = true; sim.point(at.x + 26, at.y - 10); } }, { wait: .9 }, { do: () => { s.hold = at; sim.sound('ui_select'); } }, { say: [['DEV 2', 'do we delete him?'], ['DEV', 'no. bring him to the drawing room. i want to see what is wrong with him.']] },
        { do: () => { s.step = 'lift'; sim.sound('growl'); } }, { until: () => s.up > 190 }], () => sim.leave('grid', { out: 26, hold: 10, in: 40, color: 0xffffff }));
    }
    if (s.step === 'lift') { s.up += 80 * dt; s.white = Math.max(0, (s.up - 110) / 80); sim.place(EDGE - 40, 320 - s.up, true); sim.ctl.vy = 0; sim.point(EDGE - 14, 296 - s.up); if (s.hold) s.hold.y = 306 - s.up; }
  },
  /** @param {any} sim */
  goal(sim) {
    return sim.puz.won ? EDGE - 20 : sim.puz.goal();
  },
  /** @param {any} h */
  route(h) { return [[1170, { to: 1168 }], [1200, h.blink()], [1520, { to: 1520 }], [5800, { to: 5800 }]]; },
  /** @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const s = sim.v, b = r.batch;
    for (const c of s.clones) { const q = c.R.pose; q.legs = 'stand'; q.hands.set([11, 18, -11, 18]); q.turn = A.x > c.x ? 1 : -1; c.R.build(); if (Math.abs(c.x - sim.cam.x - 320) < 380) c.R.draw(r, c.x, 320); }
    if (sim.v.step !== 'run') { const f = Math.floor(sim.tick / 5); b.style(ST.glow); for (let y = 0; y < 360; y += 8) { const w = Math.floor(hash(f, y) * 20); b.rect(EDGE + 2 + Math.floor(hash(y, 1) * 30) + w, y, 4, 3, hash(y, f) > .5 ? WHITE : SEA); } }
  },
  /** @param {any} sim @param {any} r */
fx(sim, r) { const q = sim.v.hold; if (q) sim.marquee(r.fx, q.x, q.y, false); if (sim.v.white > 0) r.fx.rect(sim.cam.x, 0, 640, 360, WHITE, Math.min(1, sim.v.white)); },
};

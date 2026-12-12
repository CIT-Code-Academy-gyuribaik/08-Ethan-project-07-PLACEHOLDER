// @ts-check
// THE OLD ROAD. A night forest nobody wrote a line about. Somebody notices he is gone and pulls him back;
// he resists, the script breaks, and THAT is where the glitches come from.
import { ST, hash, MAG, CYAN, INK, WHITE, PLUM, R_DARK } from '../kit.js';
const ME = 'YOU', BREAK = 2900, HOLE = 5568;
/** @type {any} */
export default {
  id: 'road', width: 5760, start: 90, next: 'clockworks', music: 'night',
  zones: { earth: { tone: '#413a3a', top: 'moss', pattern: 'courses', cell: [44, 10] }, log: { tone: '#54402f', top: 'moss', pattern: 'boards', cell: [60, 7] } },
  tones: { moss: '#5f7048', leaf: '#456450', leaf2: '#3c5a58' },
  ground: [[0, 624, 320, 'earth'], [680, 1000, 320, 'earth'], [1000, 1160, 296, 'earth'], [1160, 1424, 320, 'earth'], [1480, 1640, 304, 'earth'], [1696, 1800, 280, 'earth'], [1848, 2040, 256, 'earth'], [2040, 2304, 320, 'earth'], [2432, 2448, 320, 'earth'], [2576, 3200, 320, 'earth'],
    [3520, 3904, 320, 'earth'], [3960, 4104, 296, 'earth'], [4104, 4424, 320, 'earth'], [4744, 5000, 288, 'earth'], [5000, 5160, 312, 'earth'], [5216, HOLE, 320, 'earth']],
  ledges: [[280, 360, 280, 'log'], [840, 920, 272, 'log'], [2136, 2216, 272, 'log'], [3640, 3728, 272, 'log'], [4216, 4304, 280, 'log'], [5280, 5360, 272, 'log']],
  ladders: [], pistons: [], checks: [740, 1200, 1500, 1870, 2260, 2600, 3140, 3540, 3980, 4390, 4770, 5230],
  rides: [{ path: [[2306, 320], [2390, 320]], w: 40, raft: true }, { path: [[2450, 320], [2534, 320]], w: 40, raft: true }],
  thorns: [[460, 484, 320], [1290, 1314, 320], [1930, 1954, 256], [2700, 2724, 320]],
  blinks: [[3240, 312, 40], [3316, 304, 40], [3392, 296, 40], [3464, 304, 36], [4460, 312, 40], [4536, 300, 40], [4612, 292, 40], [4684, 288, 40]],
  glitches: [[3600, 3740, 320], [3790, 3880, 320], [4140, 4250, 320], [4300, 4400, 320], [4820, 4950, 288], [5250, 5330, 320], [5400, 5500, 320]],
  memories: [[320, 254], [652, 262], [880, 246], [1668, 254], [2176, 246], [3356, 262], [3684, 246], [4260, 254], [5320, 246]],
  light: { key: { azimuth: 62, elevation: 44, color: '#a8b8f0', intensity: .6 }, fill: { near: .37, far: .46 }, haze: { color: '#3a4470', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#3c4470');
    b.add('moon', 'far', { box: [.12, .1, .03, .15], kind: 'ellipse' }, '#e8e4d0', { role: 'light', emis: 70 });
    b.add('peaks', 'far', b.FO([[0, .56], [.06, .4], [.12, .54], [.2, .34], [.29, .55], [.37, .42], [.46, .56], [.55, .36], [.64, .54], [.74, .4], [.83, .56], [.92, .44], [1, .54], [1, 1], [0, 1]]), '#383e64', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    /** @type {number[][]} */ const pines = [[0, 1], [0, .6]]; for (let i = 0; i < 44; i++) { const x = i / 44, h = .4 + hash(i, 2) * .16; pines.push([x + .002, .66], [x + .0105, h], [x + .02, .66]); } pines.push([1, .6], [1, 1]);
    b.add('pines', 'mid', b.FO(pines), '#2c3450', { form: 'relief', pattern: { kind: 'streaks', along: 'v', cell: .02 }, edge: { kind: 'chip', amp: .01, cell: .02 } });
    const T = { bark: '#453a3a', leaf: '#3c5448', leaf2: '#33483f' };
    for (let x = 60, i = 0; x < 5500; x += 120 + Math.floor(hash(i, 5) * 90), i++) {
      const g = this.ground.find((/** @type {any[]} */ q) => x > q[0] + 24 && x < q[1] - 24); if (!g || (x > 2780 && x < 3060)) continue;
      b.tree(x, g[2], 110 + Math.floor(hash(i, 7) * 70), 36 + Math.floor(hash(i, 9) * 24), T);
    }
    b.add('ruin', 'play', b.B(2800, 220, 20, 100), '#565262', { pattern: { kind: 'courses', cell: .026 }, form: 'relief' }); b.add('ruin', 'play', b.B(3010, 248, 20, 72), '#565262', { pattern: { kind: 'courses', cell: .026 }, form: 'relief' }); b.add('ruin', 'play', b.O([[2790, 222], [2796, 206], [2890, 196], [2886, 212]]), '#565262', { pattern: { kind: 'courses', cell: .026 } });
    const leaf = (/** @type {string} */ id, /** @type {number[][]} */ o) => b.add(id, 'fore', b.FO(o), '#10131f', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
    leaf('l0', [[0, 0], [.1, 0], [.085, .07], [.06, .04], [.04, .14], [.02, .1], [.004, .4], [0, .4]]); leaf('l1', [[.16, 0], [.3, 0], [.28, .08], [.25, .05], [.22, .13], [.19, .05]]); leaf('l2', [[.36, 0], [.46, 0], [.44, .09], [.4, .05]]); leaf('l3', [[.58, 0], [.74, 0], [.72, .06], [.69, .12], [.65, .05], [.61, .1]]); leaf('l4', [[.8, 0], [1, 0], [1, .2], [.96, .12], [.9, .16], [.84, .06]]);
  },
  folk: [
    { who: 'peddler', name: 'PEDDLER', x: 1070, say: [[['PEDDLER', 'Pots, pans, needles! Going to Willowmere, friend?'], [ME, 'Coming from it. How far have you walked?'], ['PEDDLER', 'Since... hm. I have been just about to arrive for as long as I can remember.']]] },
    { who: 'wood', name: 'WOODCUTTER', x: 1600, chop: true, say: [[['WOODCUTTER', 'Mind the branches, lad.'], [ME, 'Do you ever finish a tree?'], ['WOODCUTTER', 'Nearly. This one is nearly done.']]] },
    { who: 'maid', name: 'ELSE', x: 2090, say: [[['ELSE', 'You too? I went to fetch water and just... kept walking.'], [ME, 'What is across the river?'], ['ELSE', 'I do not know. Is that not wonderful?']]] },
  ],
  story: [
    { x: 200, lines: [[ME, 'I have never stood here before. I have never stood anywhere before.']] },
    { x: 410, lines: [[ME, 'Thorns. Jump over them.']] },
    { x: 760, lines: [[ME, 'It is so quiet. No one is waiting for me to speak.']] },
    { x: 1180, lines: [[ME, 'An owl. It calls every four seconds. Exactly four.']] },
    { x: 1500, lines: [[ME, 'A signpost. Both arms are empty.']] },
    { x: 1860, lines: [[ME, 'I can see the village from here. The sun is still in the same place over it.']] },
    { x: 2210, lines: [[ME, 'A river. I wonder who put it here, if nobody ever comes.']] },
    { x: 3250, lines: [[ME, 'The ground keeps forgetting to be there. Wait until it remembers.']], when: 'broken' },
    { x: 3540, lines: [[ME, 'Those things came out of the crack. Out of MY crack.']], when: 'broken' },
    { x: 3970, lines: [['???', 'it is spreading. what did he DO?'], ['???', 'he said no. he does not have a no.']], when: 'broken' },
    { x: 4760, lines: [['???', 'just leave it. the road ends soon anyway.']], when: 'broken' },
    { x: 5240, lines: [[ME, 'Ends? Roads do not end. They go somewhere.']], when: 'broken' },
  ],
  /** @param {any} sim */
  init(sim) { sim.v = { tug: 0, m: 0, pulled: 0, flash: 0 }; sim.objective = ''; sim.uses = []; },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (x > BREAK) { sim.broken = true; sim.v.tug = 3; } },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; s.flash = Math.max(0, s.flash - dt);
    if (s.tug === 0 && A.x > BREAK) { s.tug = 1; sim.music.hush(); sim.talk([['???', 'huh. the greeter is not on his spot.'], [ME, 'Who said that?'], ['???', 'weird. ok. putting him back.']]); sim.after = () => { s.tug = 2; s.m = 0.15; sim.sound('growl'); }; }
    if (s.tug === 2) {                                                 // pulled home: hammer SPACE to say no
      sim.bound = true; if (sim.hit('confirm') || (sim.demo && sim.tick % 9 === 0)) { s.m += 0.085; sim.sound('hit'); sim.cam.addTrauma(0.12); }
      s.m = Math.max(0, s.m - dt * 0.2); const k = A.x - (46 - s.m * 40) * dt; sim.place(Math.max(BREAK - 170, k), 320, true, 1);
      if (s.m >= 1) { s.tug = 3; sim.bound = false; sim.broken = true; s.flash = 0.7; sim.cam.addTrauma(0.9); sim.sound('explosion'); sim.music.hush(false);
        sim.talk([[ME, 'NO.'], ['SYSTEM', 'script error, line 1: unexpected "NO"'], ['???', 'what. what was that. undo. UNDO.'], [ME, 'Did I do that?']]); sim.slow = true; }
    }
    sim.slack = s.tug === 2;
    if (A.y > 352 && A.x > HOLE) sim.leave();
  },
  falls: HOLE,
  goal() { return 5640; },
  /** @param {any} h */
  route(h) { const { R } = h; return [[2290, { to: 2294 }], [2320, { ride: R[0], until: 1 }], [2430, { to: 2440 }], [2445, { ride: R[1], until: 1 }], [3180, { to: 3184 }], [3230, h.blink()], [3510, { to: 3530 }], [4400, { to: 4408 }], [4450, h.blink()], [5640, { to: 5640 }]]; },
  /** the cracks, the pull @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const b = r.batch, f = Math.floor(sim.tick / 7), cam = sim.cam.x;
    b.style(ST.prop); b.rect(1560, 268, 3, 36, R_DARK[3]); b.rect(1546, 270, 30, 7, R_DARK[4]); b.rect(1552, 281, 26, 7, R_DARK[4]);
    const owl = sim.t % 4 < 0.3 ? 1 : 0; b.rect(1226, 224 - owl, 8, 10 + owl, R_DARK[3]); b.rect(1227, 227 - owl, 2, 2, WHITE); b.rect(1231, 227 - owl, 2, 2, WHITE);
    if (sim.broken) for (let i = 0; i < 26; i++) {                       // the sky itself is torn, worse the farther he gets
      const x = 2860 + i * 104 + Math.floor(hash(i, 1) * 60), y = 40 + Math.floor(hash(i, 2) * 170), n = 3 + Math.floor(hash(i, 3) * 4); if (x < cam - 60 || x > cam + 700) continue;
      b.style(ST.back); for (let k = 0; k < n; k++) { const w = 8 + Math.floor(hash(f + k, i) * 44), dx = Math.floor((hash(f, k + i) - .5) * 16); b.rect(x + dx, y + k * 4, w, 3, k % 3 === 0 ? CYAN : k % 3 === 1 ? MAG : INK); }
    }
  },
  /** @param {any} sim @param {any} r @param {any} A */
  fx(sim, r, A) {
    const s = sim.v, fx = r.fx;
    if (s.tug === 2) { const f = Math.floor(sim.tick / 4); for (let i = 0; i < 9; i++) { const y = A.y - 26 + i * 3, w = 40 + Math.floor(hash(f, i) * 120); fx.rect(Math.round(A.x - 8 - w - hash(i, f) * 60), Math.round(y), w, 1, WHITE, .7); } }
    if (s.flash > 0) { fx.rect(sim.cam.x, 0, 640, 360, WHITE, Math.min(1, s.flash * 1.6)); const f = Math.floor(sim.tick / 3); for (let y = 0; y < 360; y += 12) if (hash(y, f) > .5) fx.rect(sim.cam.x + hash(f, y) * 300, y, 340, 5, hash(y, 3) > .5 ? MAG : CYAN, 1); }
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v; if (s.tug !== 2) return;
    u.plate(160, 56, 320, 50, WHITE); u.text('HAMMER SPACE TO RESIST', 320, 64, WHITE); ui.rect(176, 86, 288, 11, PLUM, 1); ui.rect(176, 86, Math.round(288 * Math.min(1, s.m)), 11, Math.floor(sim.tick / 4) % 2 ? MAG : WHITE, 1);
  },
};

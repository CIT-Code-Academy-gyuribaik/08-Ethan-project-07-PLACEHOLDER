// @ts-check
// THE SETTINGS. The mobs did not stop him, so the devs open the settings of the game and turn everything they find.
//   speed 150 % · the picture upside down · left and right swapped · zoom 200 % · gravity that will not stay
import { ST, hash, INK, MAG, CYAN, WHITE, GOLD, STEEL, PLUM } from '../kit.js'; import { NOTE } from '../stuff.js';
const ME = 'YOU', BEAT = 3, LAST = 5000;
/** [from, to, what, label, value before, value after, the handle's way 0..1 → 0..1] @type {any[][]} */
export const ROWS = [[400, 1320, 'fast', 'GAME SPEED', '100%', '150%', .3, .85], [1500, 2290, 'flip', 'PICTURE', 'NORMAL', 'UPSIDE DOWN', .1, .9], [2420, 2960, 'swap', 'CONTROLS', 'NORMAL', 'SWAPPED', .1, .9], [3110, 3900, 'zoom', 'ZOOM', '100%', '200%', .25, .95], [4080, 4760, 'grav', 'GRAVITY', '100%', '', .5, .5]];
/** @type {any} */
export default {
  id: 'options', torn: true, broken: true, hearts: true, arrive: 'fall', width: 5460, start: 90, exit: 5380, next: 'folders', music: 'menu',
  zones: { bar: { tone: '#3c4468', top: 'top', pattern: 'panels', cell: [40, 20] } }, tones: { top: '#a8b8e8', leaf: '#4a6a78', beam: '#58608c' },
  ground: [[0, 620, 320, 'bar'], [676, 900, 320, 'bar'], [956, 1080, 296, 'bar'], [1136, 1700, 320, 'bar'], [1756, 1860, 296, 'bar'], [1916, 2040, 272, 'bar'], [2096, 3240, 320, 'bar'], [3290, 3380, 304, 'bar'], [3430, 3520, 288, 'bar'], [3670, 4140, 320, 'bar'], [4240, 4380, 320, 'bar'], [4480, 4620, 320, 'bar'], [4720, 5460, 320, 'bar']],
  ledges: [[1260, 1330, 272, 'bar'], [2180, 2250, 272, 'bar'], [3760, 3830, 272, 'bar']], ladders: [], pistons: [], blinks: [], rides: [{ path: [[3524, 288], [3626, 312]], w: 40, speed: 60 }],
  thorns: [[470, 500, 320], [780, 810, 320], [1010, 1030, 296], [1580, 1606, 320], [3700, 3726, 320], [340, 366, 320], [1480, 1506, 320], [4300, 4326, 320], [5270, 5300, 320], [5370, 5396, 320]], glitches: [[1150, 1240, 320], [2110, 2170, 320]],
  high: [[4950, 132]], flowers: [[4840, 254, 90, -370, 1], [4924, 176, 90, -330, 1]], checks: [1400, 2350, 3030, 3990], gears: [],
  mobs: [['crawl', 590, 320, 30], ['fly', 860, 236, 60], ['crawl', 1660, 320, 40], ['fly', 1980, 190, 50], ['crawl', 3180, 320, 60], ['fly', 3340, 226, 40], ['crawl', 3830, 320, 60], ['spit', 5180, 320, 0], ['crawl', 1500, 320, 40], ['fly', 4320, 216, 50], ['crawl', 5320, 320, 60]],
  arenas: [{ x0: 2440, x1: 2940, hint: 'Left is right! Beat them anyway!', waves: [[['crawl', 2860, 320, 0], ['crawl', 2500, 320, 0]], [['fly', 2560, 216, 0], ['fly', 2820, 206, 0], ['crawl', 2880, 320, 0]]] }],
  cuts: [{ kind: 'sheet', x: LAST, y: 220, w: 10, h: 100, n: 4, done: (/** @type {any} */ sim) => { sim.v.off = true; sim.cam.addTrauma(.5); sim.tell(['DEV 2', 'he CUT the settings menu.']); } }],
  light: { key: { azimuth: 100, elevation: 50, color: '#b8c4f8', intensity: .62 }, fill: { near: .42, far: .5 }, haze: { color: '#2c3458', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#262c4c');
    b.add('racks', 'far', b.FO([[0, .4], [.1, .4], [.1, .26], [.24, .26], [.24, .46], [.36, .46], [.36, .3], [.5, .3], [.5, .42], [.62, .42], [.62, .22], [.78, .22], [.78, .44], [.9, .44], [.9, .32], [1, .32], [1, 1], [0, 1]]), '#323a60', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    b.add('works', 'mid', b.FO([[0, .74], [.16, .74], [.16, .66], [.34, .66], [.34, .78], [.56, .78], [.56, .68], [.74, .68], [.74, .76], [1, .76], [1, 1], [0, 1]]), '#2a3052', { form: 'relief', pattern: { kind: 'panels', cell: .05 } });
    for (const [x0, x1] of ROWS) { const m = (x0 + x1) / 2; b.add('board', 'play', b.B(m - 190, 58, 380, 76), '#3a4270', { pattern: { kind: 'panels', cell: .05 } }); b.add('rim', 'play', b.B(m - 190, 58, 380, 3), '#a8b8e8'); b.add('rim', 'play', b.B(m - 190, 131, 380, 3), '#58608c'); for (const x of [m - 170, m + 164]) b.add('cord', 'play', b.B(x, 0, 5, 58), '#58608c'); }
    for (const x of [200, 560, 1000, 1400, 1680, 2080, 2350, 2700, 3030, 3340, 3700, 3990, 4320, 4560, 4860, 5160, 5340]) b.lamp(x, 292 - (x % 3) * 4, '#9ac0ff', .26);
  },
  folk: [],
  story: [
    { x: 60, lines: [['DEV', 'the mobs did nothing. open the SETTINGS.']] },
    { x: 260, lines: [['DEV 2', 'game speed. let us see him keep up.']] },
    { x: 1340, lines: [['DEV', 'how is he FASTER than us? turn the picture around.']] },
    { x: 1420, hint: 'Your screen will flip. You are still fine!' },
    { x: 2300, lines: [['DEV 2', 'swap his left and right!']] },
    { x: 3000, lines: [['DEV', 'zoom in. all the way. he will not see a thing.']] },
    { x: 3930, lines: [['DEV 2', 'gravity! down! no, up! no, DOWN!']] },
    { x: 3960, hint: 'Wait for LOW gravity, then jump!' },
    { x: 4800, lines: [[ME, 'Stop touching that.']] },
    { x: 5060, lines: [['DEV', 'fine. if he likes it so much, give him ANOTHER game.']] },
  ],
  /** @param {any} sim */ init(sim) { sim.v = { step: 'go', off: false, g: 0, /** @type {number[]} */ at: ROWS.map((r) => r[6]) }; sim.objective = ''; sim.uses = []; },
  goal: () => 5420,
  /** @param {any} h */
  route(h) { const s = h.sim.v, low = () => ({ run: (/** @type {any} */ p) => { p.input.set('right', false); p.input.set('left', false); p.input.set('jump', false); const u = s.g % (BEAT * 2); return u < 1.2; } }); return [[3500, { to: 3500 }], [3560, { ride: h.R[0], until: 1 }], [4130, { to: 4124 }], [4135, low()], [4370, { to: 4364 }], [4375, low()], [4610, { to: 4604 }], [4615, low()]]; },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; s.mod = ''; s.g += dt; sim.cOn = false;
    ROWS.forEach((r, i) => { const on = !s.off && (r[2] === 'swap' ? sim.fight.arena === 0 : A.x > r[0] && A.x < r[1]), near = A.x > r[0] - 260 && A.x < r[1] + 60; if (on) s.mod = r[2]; const low = s.g % (BEAT * 2) < BEAT, to = r[2] === 'grav' && on ? (low ? .08 : .94) : on ? r[7] : r[6], b = s.at[i]; s.at[i] += (to - b) * Math.min(1, dt * 7); if (near) { sim.cOn = true; sim.point((r[0] + r[1]) / 2 - 150 + s.at[i] * 300, 112); } });
    if (s.mod !== s.was) { if (s.was !== undefined) { sim.sound('ui_select'); sim.cam.addTrauma(.15); } s.was = s.mod; }
    if (s.mod === 'grav' && !A.grounded && !sim.frozen) sim.ctl.vy += (s.g % (BEAT * 2) < BEAT ? -420 : 480) * dt;
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, X = sim.cam.x, s = sim.v, f = Math.floor(sim.tick / 9);
    ROWS.forEach((q, i) => { const m = (q[0] + q[1]) / 2; if (m < X - 220 || m > X + 860) return; const on = s.mod === q[2], x = Math.round(m - 150 + s.at[i] * 300), low = s.g % (BEAT * 2) < BEAT, v = s.off ? 'OFF' : q[2] === 'grav' ? (on ? (low ? 'LOW' : 'HIGH') : '100%') : on ? q[5] : q[4];
      b.style(ST.back); b.rect(m - 152, 113, 304, 6, INK); b.style(ST.glow); b.rect(m - 150, 115, x - m + 150, 2, on ? MAG : CYAN); b.style(ST.prop); b.rect(x - 5, 106, 11, 20, STEEL[3]); b.rect(x - 5, 106, 11, 2, WHITE); b.rect(x - 1, 110, 2, 12, STEEL[0]); for (let k = 0; k <= 10; k++) b.rect(m - 150 + k * 30, 124, 1, 3, STEEL[2]);
      sim.marks.push([q[3], m - 176 - X, 70, NOTE, 0xc8d4f8], [v, m + 40 - X, 70, NOTE, on ? (f % 2 ? 0xff8ac0 : MAG) : CYAN]); });
    // broken windows drift behind
    b.style(ST.back); for (let i = 0; i < 14; i++) { const x = 120 + i * 390, y = 160 + Math.floor(hash(i, 4) * 60) + Math.round(Math.sin(sim.t + i) * 4); if (x < X - 90 || x > X + 700) continue; const w = 40 + Math.floor(hash(i, 5) * 34); b.rect(x, y, w, 28, PLUM); b.rect(x + 1, y + 7, w - 2, 20, INK); b.rect(x + w - 6, y + 2, 4, 3, MAG); b.rect(x + 5, y + 12, 12 + i % 9, 2, CYAN); b.rect(x + 5, y + 17, 18, 2, STEEL[1]); }
    void GOLD;
  },
};

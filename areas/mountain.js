// @ts-check
// THE WHITE MOUNTAIN. Behind the lighthouse, in the first light of the morning.
//   ice: he slides · a chasm with nothing but giant flowers in it (the flute) · wind that pushes him back, then carries him · an avalanche · the snow giant
import { createGiant } from '../boss2.js';
import { ST, hash, WHITE, STEEL, INK, SCARF, R_DARK, OCHRE } from '../kit.js';
const ME = 'YOU', RUN0 = 3420, RUN1 = 4700, A0 = 5000, A1 = 5480, HEAD = [2090, 2760], TAIL = [2760, 3250], BEAT = 5.9;
/** the run down: stairs of ice, every gap a little wider @type {any[][]} */
const DOWN = [[3400, 3540, 200], [3540, 3640, 208], [3640, 3740, 216], [3796, 3900, 224], [3900, 4010, 232], [4070, 4180, 240], [4180, 4290, 248], [4356, 4470, 264], [4470, 4560, 272], [4624, 4760, 288]];
/** @type {any} */
export default {
  id: 'mountain', width: 6000, start: 60, exit: 5940, next: 'valley', music: 'peak', lanterns: true,
  zones: { rock: { tone: '#5c6884', top: 'snow', pattern: 'courses', cell: [36, 13] }, ice: { tone: '#4c7c9c', top: 'ice', pattern: 'panels', cell: [30, 18] } },
  tones: { snow: '#dce8f4', ice: '#a8dcec', pine: '#3c5a60' },
  ground: [[0, 600, 320, 'rock'], [600, 800, 312, 'ice'], [800, 1060, 304, 'ice'], [1116, 1300, 304, 'ice'], [1356, 1470, 288, 'rock'],
    [2010, 2200, 288, 'rock'], [2250, 2340, 272, 'rock'], [2390, 2500, 256, 'rock'], [2556, 2640, 272, 'rock'], [2690, 2800, 256, 'rock'], [2916, 3000, 256, 'rock'], [3118, 3230, 240, 'rock'], [3230, 3400, 208, 'rock'],
    ...DOWN.map((q) => [...q, 'ice']), [4760, 6000, 320, 'rock']],
  ledges: [[1130, 1178, 264, 'rock'], [5640, 5720, 272, 'rock']], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], springs: [],
  thorns: [[700, 724, 312], [900, 930, 304], [1210, 1236, 304], [2290, 2310, 272], [2740, 2760, 256], [130, 156, 320], [470, 500, 320], [3340, 3356, 208]],
  flowers: [[1560, 226, 200, -300], [1724, 214, 200, -300], [1888, 222, 190, -290], [5800, 250, 70, -420, 1]],
  high: [[5838, 150]], checks: [1390, 2040, 3270, 4860], gears: [], fires: [[915, 256], [1955, 158], [2750, 208], [4592, 228]],
  light: { key: { azimuth: 130, elevation: 40, color: '#ffe0d0', intensity: .8 }, fill: { near: .5, far: .6 }, haze: { color: '#a8b4d8', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#8c9cc8');
    b.add('sun', 'far', { box: [.3, .34, .0372, .17], kind: 'ellipse' }, '#ffd8b0', { role: 'light', emis: 50 });
    b.add('peaks', 'far', b.FO([[0, .62], [.07, .34], [.13, .5], [.22, .2], [.31, .52], [.38, .36], [.46, .56], [.56, .16], [.66, .5], [.74, .32], [.82, .54], [.92, .24], [1, .46], [1, 1], [0, 1]]), '#7c8cb8', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('ridge', 'mid', b.FO([[0, .74], [.1, .62], [.2, .7], [.32, .56], [.46, .72], [.58, .6], [.7, .72], [.84, .58], [1, .7], [1, 1], [0, 1]]), '#64749c', { form: 'relief', pattern: { kind: 'streaks', cell: .025 } });
    b.house('hut', 180, 110, { h: 66, roofH: 40, wall: '#6a5048', roof: '#8a98b0', door: 80, chimney: true, windows: [[16, 48, 20, 20]] });
    for (const [x, y, h] of [[60, 320, 70], [420, 320, 90], [470, 320, 60], [2120, 288, 70], [3300, 208, 60], [4820, 320, 80], [5560, 320, 96], [5620, 320, 66], [5880, 320, 84]]) { b.add('stem', 'play', b.B(x - 2, y - 14, 5, 14), '#4a3a38'); for (let i = 0; i < 3; i++) { const w = h * (.34 - i * .08), t = y - 10 - i * h * .26; b.add('fir', 'play', b.O([[x - w, t], [x, t - h * .42], [x + w, t]]), '#3c5a60', { form: { kind: 'plane', pitch: 40 }, pattern: { kind: 'streaks', cell: .012 } }); b.add('cap', 'play', b.O([[x - w * .42, t - h * .24], [x, t - h * .43], [x + w * .42, t - h * .24], [x, t - h * .2]]), '#dce8f4'); } }
    for (const [x, y] of [[560, 320], [1440, 288], [2180, 288], [3380, 208], [5560, 320]]) { b.add('post', 'play', b.B(x, y - 46, 4, 46), '#4a3a38'); b.lamp(x + 2, y - 50, '#ffc890', .28); }
  },
  folk: [{ who: 'wood', name: 'MOUNTAIN MAN', x: 380, say: [[['MOUNTAIN MAN', 'I climb this mountain every day, player!'], ['MOUNTAIN MAN', 'I have never seen the top. I always start again.']]] }, { who: 'leo', name: 'COLD MAN', x: 5680, say: [[['COLD MAN', 'You woke the giant? He was my alarm clock.']]] }],
  story: [
    { x: 80, lines: [['SIGN', 'THE WHITE MOUNTAIN. For real players only!'], [ME, 'Of course.']] },
    { x: 540, hint: 'Ice! You slide on it. Jump early!' },
    { x: 1376, hint: 'Press Q to fly to the flowers. Press Q again in the air!' },
    { x: 2030, hint: 'The wind pushes you back. Wait behind the steps, then run!' },
    { x: 2770, hint: 'Now the wind helps! Jump WITH the wind!' },
    { x: 3290, lines: [[ME, 'What is that noise?']] },
    { x: 4780, lines: [[ME, 'I am cold. It is wonderful.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    sim.v = { wind: 0, push: 0, av: NaN, last: 0, g: 0 }; sim.objective = ''; sim.uses = [];
    sim.boss = createGiant(sim, { x0: A0, x1: A1, floor: 320, roof: 96, hp: 4, onWin: () => { sim.talk([['THE SNOW GIANT', '...ow.'], [ME, 'Sorry. Are you okay?'], ['THE SNOW GIANT', 'NOBODY... EVER ASKED.'], ['THE SNOW GIANT', 'GO. CASTLE THAT WAY.']]); sim.after = () => { sim.music.mode('peak'); sim.save(A1 + 20); }; } });
  },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > A1) { sim.boss.won = sim.boss.met = true; sim.boss.x = A1 - 60; } },
  /** @param {any} sim */ goal: (sim) => (sim.boss?.ask ? Math.round(sim.boss.x) : 5990),
  /** @param {any} h */
  route(h) { const s = h.sim.v, calm = { run: (/** @type {any} */ p, /** @type {any} */ c) => { p.input.set('right', c.anim.x < (c.anim.x < 2300 ? 2184 : 2470)); p.input.set('left', false); p.input.set('jump', false); const u = s.g % BEAT; return u < .5; } }, tail = { run: (/** @type {any} */ p, /** @type {any} */ c) => { const X = c.anim.x < 2860 ? 2766 : 2945; p.input.set('right', c.anim.x < X - 5); p.input.set('left', c.anim.x > X + 5); p.input.set('jump', false); const u = s.g % BEAT; return u > 3.6 && u < 4.3; } }; return [[2176, { to: 2176 }], [2190, calm], [2460, { to: 2460 }], [2480, calm], [2770, { to: 2776 }], [2780, tail], [2970, { to: 2976 }], [2980, tail]]; },
  /** over the chasm he plays from flower to flower @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    if (A.x < 1440 || A.x > 2004) return false; const m = sim.moves; p.set('left', false); p.set('jump', false); p.set('right', true); if (m.pull < 0 && m.near() >= 0 && (A.grounded ? A.x > 1452 : m.flung < 3)) m.play(); p.update(); return true;
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, B = sim.boss, F = sim.ctl.feel, dash = A.x > RUN0 - 20 && A.x < RUN1 + 60; if (sim.tick - s.last > 2) s.av = NaN; s.last = sim.tick;
    const ice = A.grounded && this.ground.some((/** @type {any[]} */ g) => g[3] === 'ice' && A.x > g[0] && A.x < g[1]); F.RUN_MAX = dash ? 156 : 120; F.RUN_ACCEL = ice && !dash ? 340 : 1200; F.RUN_DECEL = ice ? 150 : 1400; F.RUN_TURN = ice ? 420 : 1800; if (sim.frozen) return;
    // the wind has a rhythm: calm, a whistle, then a push
    const head = A.x > HEAD[0] && A.x < HEAD[1], tail = A.x >= TAIL[0] && A.x < TAIL[1], b = s.g % BEAT; s.g += dt; const u = s.g % BEAT, on = u > 3.5; s.dir = head ? -1 : tail ? 1 : 0; if (s.dir && b < 2.8 && u >= 2.8) sim.sound('whoosh', { pitch: .4 }); s.wind += ((on ? s.dir : s.dir * .12) - s.wind) * Math.min(1, dt * 6);
    const lee = s.dir < 0 && A.grounded && this.ground.some((/** @type {any[]} */ g) => g[2] < A.y - 8 && g[0] > A.x && g[0] - A.x < 34); if (on && s.dir && !lee) sim.ctl.body.moveX(s.wind * (s.dir < 0 ? 92 : 100) * (A.grounded && Math.abs(A.vx) < 10 ? .45 : 1) * dt);
    // the avalanche
    if (Number.isNaN(s.av) && A.x > RUN0 + 20 && A.x < RUN1) { s.av = A.x - 250; sim.sound('explosion', { pitch: .5 }); sim.cam.addTrauma(.8); sim.hint('AVALANCHE! RUN!'); sim.music.mode('chase'); }
    if (s.av < RUN1 + 60) { s.av = Math.max(s.av + 139 * dt, A.x - 330); if (sim.tick % 8 === 0) sim.cam.addTrauma(.08); if (A.x < s.av + 4) sim.die('snow'); if (s.av >= RUN1 + 60 || A.x > RUN1 + 200) { s.av = RUN1 + 61; sim.music.mode('peak'); sim.cam.addTrauma(.5); sim.sound('land_hard'); } }
    if (A.x > A0 + 34 && A.x < A1 && !B.on && !B.won && sim.hold <= 0 && sim.dead <= 0) {
      if (!B.met) { B.met = true; sim.music.hush(); sim.scene([{ walk: A0 + 90 }, { cam: A1 - 130, t: 1.8 }, { wait: .5 }, { say: [['THE SNOW GIANT', 'GRRR. PLAYER. FIGHT.'], [ME, 'Can we not?'], ['THE SNOW GIANT', '...NO OTHER LINE.']] }, { cam: 'hero', t: 1 }], () => { B.start(); sim.hint('Icicles fall where YOU stand. Lead the giant under them!'); }); } else B.start(); }
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, t = sim.t, s = sim.v, X = sim.cam.x, f = Math.floor(sim.tick / 4), on = (/** @type {number} */ x, m = 40) => x > X - m && x < X + 640 + m;
    // the shine on the ice, the roof the icicles hang from
    b.style(ST.back); for (const [a, z, y, k] of this.ground) if (k === 'ice' && on((a + z) / 2, (z - a) / 2)) for (let x = a + 6; x < z - 14; x += 34) { b.rect(x, y + 5, 14, 1, WHITE); b.rect(x + 4, y + 8, 6, 1, STEEL[3]); }
    if (on((A0 + A1) / 2, 420)) { b.style(ST.solid); for (let x = A0 - 190; x < A1 + 190; x += 8) { const far = Math.max(0, A0 - x, x - A1) / 190, h = Math.round((44 + Math.sin(x * .05) * 8 + hash(x, 2) * 10) * (1 - far * far) - far * 14); if (h < 2) continue; b.rect(x, 0, 8, h, STEEL[0]); b.rect(x, h - 5, 8, 5, STEEL[1]); b.rect(x, h, 8, 2, WHITE); const n = Math.round(hash(x, 7) * 18); for (let i = 0; i < n; i += 2) b.rect(x + 2, h + i, Math.max(1, 4 - i / 5), 2, STEEL[3]); } }
    if (s.av > 0 && s.av < RUN1 + 70 || (s.av >= RUN1 + 61 && on(RUN1, 200))) { const E = Math.round(s.av); b.style(ST.glow); b.rect(E - 760, 0, 720, 360, STEEL[3]); for (let i = 0; i < 26; i++) { const y = 10 + i * 14, q = hash(i, f % 7), R = 22 + Math.round(q * 18), x = E - 46 + Math.round(Math.sin(t * 9 + i * 2) * 8); b.circle(x, y, R, i % 3 ? WHITE : STEEL[3]); } for (let i = 0; i < 16; i++) b.rect(E - 10 + Math.round(hash(i, f) * 46), Math.round(hash(f, i) * 340), 5, 5, WHITE); }
    // wind: streaks, and a flag that says where it goes
    for (const x of [2030, 2420, 2790, 2940]) if (on(x)) { const y = sim.floorAt(x); b.style(ST.solid); b.rect(x, y - 54, 3, 54, R_DARK[4]); const w = s.wind || .1, n = 7; for (let i = 0; i < n; i++) { const k = Math.abs(w) > .5 ? 1 : .35; b.rect(Math.round(x + 1 + Math.sign(w) * (i * 4 * (.4 + k * .6) + 2)), Math.round(y - 52 + i * 4 * (1 - k) + Math.sin(t * 12 - i) * 2 * k), 4, 8, i % 2 ? SCARF[2] : WHITE); } }
    if (Math.abs(s.wind) > .3) { b.style(ST.glow); for (let i = 0; i < 22; i++) { const sp = 620 + hash(i, 2) * 300, q = (t * sp + i * 97) % 720, x = Math.round(X + (s.wind < 0 ? 680 - q : q - 40)); b.rect(x, Math.round(40 + hash(i, 5) * 290), 24 + i % 3 * 10, 1, i % 3 ? STEEL[3] : WHITE); } }
    // snow
    b.style(ST.glow); for (let i = 0; i < 70; i++) { const v = 26 + hash(i, 3) * 30, x = ((hash(i, 1) * 700 + Math.sin(t + i) * 12 + s.wind * t * 10 - X * (.4 + hash(i, 4) * .6)) % 700 + 700) % 700, y = (hash(i, 6) * 360 + t * v) % 360; b.rect(Math.round(X + x - 30), Math.round(y), i % 4 ? 1 : 2, i % 4 ? 1 : 2, WHITE); }
    void INK; void OCHRE;
  },
};

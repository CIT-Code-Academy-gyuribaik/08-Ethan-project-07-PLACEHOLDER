// @ts-check
// THE WRONG GAMES. The devs drag him out of this game and drop him in four others they once made.
//   STAR ZAPPER 3 (fly and shoot) · FLOPPY BAT (one button) · BLOCK DROP (climb what falls) · DANCE MACHINE (press the arrows in time)
// Each game is one screen (640 px) of this area, and the camera is nailed to it.
import { prop } from '../props.js';
import { critter } from '../critters.js';
import { ST, hash, WHITE, INK, GOLD, MAG, CYAN, SEA, PLUM, STEEL, SCARF, TOP, OCHRE, ROSE, R_DARK, PALE } from '../kit.js';
const ME = 'YOU', S = 640, GAMES = ['', 'STAR ZAPPER 3', 'FLOPPY BAT', 'BLOCK DROP', 'DANCE MACHINE'], HOW = ['', 'ARROWS fly, hold SPACE to shoot', 'SPACE flaps. That is the whole game.', 'Climb the blocks to the gold line!', 'Press the arrows when they reach the ring!'], SAY = ['', 'uh. he has the high score now.', 'nobody EVER finished that one.', 'he is climbing OUT of it!', '...he is really good at this.'];
const HOME = [0, 120, 160, 320, 320], CELL = 24, COLS = 10, LEFT = 200, TOPROW = 8, PIPES = 18, BEAT = .8;
const SHAPES = [[[0, 0], [1, 0], [2, 0], [3, 0]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [1, 0], [2, 0], [0, 1]], [[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [0, 1]]], TINT = [CYAN, STEEL[2], GOLD, MAG, 0xff8a58, TOP[3], SCARF[2], ROSE[2]];
/** the notes: lane 0..3 (left, down, up, right) per beat, . is a rest; a pair is two in one beat */
const DANCE = '0...3...1...2...0.3.0.3.1.2.1.2.0.1.2.3.3.2.1.0.0.3.12..0.3.12..0.1.2.3.012...3.'.split(''), TUNE = [1, 3, 5, 8, 6, 5, 3, 2, 4, 6, 8, 9, 7, 5, 3, 1];
/** @type {any} */
export default {
  id: 'games', torn: true, broken: true, hearts: true, arrive: 'fall', width: 3840, start: 90, exit: 3770, next: 'lockdown', music: 'menu', free: [740, 1440, 2240, 2880],
  zones: { bar: { tone: '#3c4468', top: 'top', pattern: 'panels', cell: [40, 20] } }, tones: { top: '#a8b8e8', leaf: '#4a6a78', beam: '#58608c' },
  ground: [[0, 640, 320, 'bar'], [1920, 3840, 320, 'bar']], ledges: [], ladders: [], pistons: [], blinks: [], rides: [], thorns: [], glitches: [], gears: [],
  checks: [740, 1440, 2240, 2880], mobs: [],
  light: { key: { azimuth: 100, elevation: 50, color: '#b8c4f8', intensity: .62 }, fill: { near: .42, far: .5 }, haze: { color: '#2c3458', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#262c4c');
    b.add('racks', 'far', b.FO([[0, .4], [.1, .4], [.1, .26], [.24, .26], [.24, .46], [.5, .46], [.5, .42], [.62, .42], [.62, .22], [.78, .22], [.78, .44], [.9, .44], [.9, .32], [1, .32], [1, 1], [0, 1]]), '#323a60', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    b.add('works', 'mid', b.FO([[0, .74], [.16, .74], [.16, .66], [.34, .66], [.34, .78], [.56, .78], [.56, .68], [.74, .68], [.74, .76], [1, .76], [1, 1], [0, 1]]), '#2a3052', { form: 'relief', pattern: { kind: 'panels', cell: .05 } });
    // old game machines, left and right of the four games
    for (const [x, c] of [[190, '#8a3c70'], [270, '#3c6a8a'], [350, '#6a5c3c'], [3290, '#3c6a8a'], [3430, '#8a3c70'], [3540, '#3c7a6a']]) { b.add('cab', 'play', b.O([[x, 320], [x, 246], [x + 8, 232], [x + 44, 232], [x + 44, 250], [x + 36, 276], [x + 46, 284], [x + 46, 320]]), /** @type {string} */ (c), { form: { kind: 'round', of: 'cylinder' } }); b.add('crt', 'play', b.B(x + 8, 248, 26, 22), '#9ac0ff', { role: 'light', emis: 80 }); b.light(x + 22, 260, '#8ab0ff', .18); }
    for (const x of [80, 480, 3240, 3640]) b.lamp(x, 250, '#9ac0ff', .26);
  },
  folk: [],
  story: [{ x: 70, lines: [['DEV 2', 'this folder is called OLD GAMES. we never finished any of them.']] }, { x: 3230, lines: [['DEV', 'fine. then we lock him in the machine room.']] }, { x: 3420, lines: [[ME, 'Can I play again?']] }],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { k: 0, on: false, intro: 0, t: 0, last: 0, won: 0, end: 0, /** @type {any} */ G: null, out: false, /** @type {any[]} */ solids: [] };
    sim.objective = ''; sim.uses = [];
    s.begin = (/** @type {number} */ k) => { for (const q of s.solids) sim.world.removeSolid(q); s.solids = []; s.k = k; s.on = true; s.intro = 2.6; s.t = 0; s.end = 0; s.G = NEW[k](); sim.objective = ''; sim.place(k * S + HOME[k], k < 3 ? 180 : 320, true); sim.ctl.vx = sim.ctl.vy = 0; sim.look.on = true; sim.look.x = k * S + 316; sim.look.y = 180; sim.cOn = false; sim.music.mode(k === 4 ? 'void' : 'arcade'); if (k === 4) sim.music.hush(); sim.save(this.checks[k - 1]); };
  },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x >= 5 * S) sim.v.out = true; else if (x > S) sim.v.want = Math.min(4, Math.floor(x / S)); },
  goal: (/** @type {any} */ sim) => sim.v.out ? 3830 : 470,
  /** @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    const s = sim.v, G = s.G, X = s.k * S, set = (gx = 0, gy = 0, j = false) => { p.set('right', gx > 0); p.set('left', gx < 0); p.set('down', gy > 0); p.set('up', gy < 0); p.set('jump', j); p.update(); return true; }; if (!s.on) return false; if (s.intro > 0 || s.end > 0) return set();
    if (s.k === 1) { const T = G.foes.filter((/** @type {any} */ q) => q.x > G.x + 20).sort((/** @type {any} */ a, /** @type {any} */ b) => a.x - b.x)[0]; let best = -1e9, w = G.y; for (let y = 40; y < 330; y += 12) { let c = -Math.abs(y - (T ? T.y : 180)) * .5 - Math.abs(y - G.y) * .2; for (const q of [...G.shots, ...G.foes]) { const d = q.x - G.x; const T2 = Math.max(0, d) / Math.max(60, -(q.vx ?? -130)); if (d > -24 && T2 < 1 && q.k !== 'boss') { const yy = q.y + (q.vy ?? 0) * T2, me = G.y + Math.sign(y - G.y) * Math.min(Math.abs(y - G.y), T2 * 185); if (Math.abs(yy - me) < 23) c -= 420 - T2 * 250; } } if (c > best) { best = c; w = y; } } return set(0, Math.abs(w - G.y) > 5 ? w - G.y : 0, true); }
    if (s.k === 2) { const n = G.pipes.find((/** @type {any} */ q) => q.x > G.x - 30), y = n ? n.y + 18 : 190; return set(0, 0, G.y > y && G.vy > -40 && sim.tick % 4 < 2); }
    if (s.k === 3) {
      const c = Math.floor((A.x - X - LEFT) / CELL), H = G.h, me = Math.round((320 - A.y) / CELL), hot = (/** @type {number} */ q) => G.drops.some((/** @type {any} */ d) => d.cells.some((/** @type {number[]} */ z) => z[0] === q) && d.y < 330 - H[q] * CELL); let want = c;
      if (!A.grounded && s.leap !== undefined) { const d = X + LEFT + s.leap * CELL + 12 - A.x; return set(Math.abs(d) > 3 ? d : 0, 0, A.vy < 0); }
      const ok = (/** @type {number} */ q) => q >= 0 && q < COLS && H[q] - me <= 1 && !hot(q); if (ok(c + 1) && H[c + 1] > me) want = c + 1; else if (ok(c - 1) && H[c - 1] > me) want = c - 1; else if (hot(c)) want = ok(c + 1) ? c + 1 : ok(c - 1) ? c - 1 : c + (c < 5 ? 1 : -1); else { for (let k = 2; k < COLS && want === c; k++) for (const q of [c + k, c - k]) if (q >= 0 && q < COLS && H[q] > me && ok(c + Math.sign(q - c))) { want = c + Math.sign(q - c); break; } }
      s.leap = want; const d = X + LEFT + want * CELL + 12 - A.x; return set(Math.abs(d) > 3 ? d : 0, 0, want !== c && (H[want] ?? 0) > me);
    }
    const n = G.notes.filter((/** @type {any} */ q) => !q.hit && Math.abs(q.t - G.t) < .05); for (const [i, a] of ['left', 'down', 'up', 'right'].entries()) p.set(a, n.some((/** @type {any} */ q) => q.l === i)); p.set('jump', false); p.update(); return true;
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, gone = sim.tick - s.last > 2 && s.last > 0; s.last = sim.tick; if (s.want) { const k = s.want; s.want = 0; s.begin(k); } if (gone && s.on) s.begin(s.k);
    if (!s.on && !s.out && A.x > 440 && A.x < S && !sim.cine && sim.hold <= 0) { s.out = true; sim.cOn = true; sim.point(A.x + 4, A.y - 30); sim.scene([{ say: [['DEV', 'drag him into another game. ANY game.'], [ME, 'What is a game?']] }, { wait: .5 }, { do: () => { sim.sound('error'); sim.sound('growl'); sim.cam.addTrauma(.6); } }, { wait: .3 }], () => { s.out = false; s.begin(1); }); return; }
    if (!s.on) return; sim.ctl.facing = s.k < 3 ? 1 : sim.ctl.facing; const X = s.k * S, G = s.G, I = sim.demo ? sim.pilot.input : sim.app.input; sim.look.on = true; sim.look.x = X + 316; sim.look.y = 180;
    const hold = () => { if (s.k !== 3) { sim.place(X + (s.k === 4 ? 320 : G.x), s.k === 4 ? 320 : G.y + 12, true); sim.ctl.vx = sim.ctl.vy = 0; } };
    if (sim.frozen) { hold(); return; } if (s.intro > 0) { s.intro -= dt; hold(); if (s.intro <= 0) sim.sound('power_up'); return; }
    if (s.end > 0) { s.end -= dt; hold(); if (s.end <= 0) { if (s.k < 4) { sim.fight.heal(); s.begin(s.k + 1); } else { s.on = false; s.out = true; sim.look.on = false; sim.place(3250, 320); sim.save(3250); sim.music.mode('menu'); } } return; }
    s.t += dt; const win = () => { s.end = 2.4; s.won = s.k; sim.sound('power_up'); sim.cam.addTrauma(.3); sim.tell([s.k % 2 ? 'DEV 2' : 'DEV', SAY[s.k]]); };
    if (s.k === 1) {                                                                  // ---- fly and shoot
      G.x = Math.max(30, Math.min(560, G.x + I.axisX() * 190 * dt)); G.y = Math.max(34, Math.min(332, G.y + ((I.down('down') ? 1 : 0) - (I.down('up') ? 1 : 0)) * 190 * dt)); G.cool -= dt;
      if ((I.down('jump') || I.down('cut')) && G.cool <= 0) { G.cool = .17; G.fire.push({ x: G.x + 22, y: G.y }); sim.sound('blip', { gain: .18, pitch: 2 }); }
      if (!G.boss && (G.next -= dt) <= 0 && G.n < 42) { const n = G.n++, w = Math.min(6, Math.floor(n / 6)); G.next = n % 6 === 5 ? 1.7 : .42; const k = ['wave', 'dive', 'wave', 'gun', 'dive', 'gun', 'dive'][w]; G.foes.push({ k, x: 680, y: k === 'wave' ? 180 : 60 + hash(n, 3) * 240, y0: 70 + hash(w, 5) * 200, w: n * .5, hp: k === 'gun' ? 2 : 1, c: n % 3, t: 1 + hash(n, 2) }); }
      if (G.n >= 42 && !G.foes.length && !G.boss) { G.boss = { k: 'boss', x: 720, y: 180, hp: 36, t: 1.5, w: 0, c: 0, n: 0 }; G.foes.push(G.boss); sim.fight.heal(); sim.sound('growl'); sim.cam.addTrauma(.4); }
      for (const q of G.foes) { q.w += dt; q.flash = Math.max(0, (q.flash ?? 0) - dt); if (q.k === 'wave') { q.x -= 120 * dt; q.y = q.y0 + Math.sin(q.w * 3) * 60; } else if (q.k === 'dive') { q.x -= 190 * dt; q.y += Math.max(-70, Math.min(70, G.y - q.y)) * dt; } else if (q.k === 'gun') { q.x += (q.x > 500 ? -120 : -18) * dt; if ((q.t -= dt) <= 0) { q.t = 1.9; const d = Math.hypot(G.x - q.x, G.y - q.y); G.shots.push({ x: q.x - 12, y: q.y, vx: (G.x - q.x) / d * 190, vy: (G.y - q.y) / d * 190 }); sim.sound('blip', { pitch: .6, gain: .4 }); } } else { q.x += (520 - q.x) * dt * 1.5; q.y = 180 + Math.sin(q.w * (q.hp < 13 ? 1.5 : 1.05)) * 104; if ((q.t -= dt) <= 0) { q.n++; q.t = q.hp < 16 ? .85 : 1.1; const m = q.n % 3 === 0 ? 5 : 3; for (let i = 0; i < m; i++) { const a = Math.PI + (i - (m - 1) / 2) * .3; G.shots.push({ x: q.x - 40, y: q.y, vx: Math.cos(a) * 175, vy: Math.sin(a) * 175 }); } sim.sound('whoosh', { pitch: 1.4, gain: .5 }); } }
        for (const z of G.fire) if (!z.off && Math.abs(z.x - q.x) < (q.k === 'boss' ? 40 : 16) && Math.abs(z.y - q.y) < (q.k === 'boss' ? 24 : 14)) { z.off = true; q.hp--; q.flash = .08; G.score += 10; if (q.hp <= 0) { G.score += q.k === 'boss' ? 5000 : 100; G.boom.push({ x: q.x, y: q.y, t: 0, r: q.k === 'boss' ? 80 : 26 }); sim.sound('explosion', { pitch: q.k === 'boss' ? .6 : 1.6, gain: .6 }); sim.cam.addTrauma(q.k === 'boss' ? 1 : .12); } else sim.sound('hit', { gain: .25, pitch: 1.6 }); }
        if (q.hp > 0 && Math.abs(q.x - G.x) < (q.k === 'boss' ? 46 : 20) && Math.abs(q.y - G.y) < (q.k === 'boss' ? 28 : 17)) sim.die('shot'); }
      for (const q of G.shots) { q.x += q.vx * dt; q.y += q.vy * dt; if (Math.abs(q.x - G.x) < 12 && Math.abs(q.y - G.y) < 10) { sim.die('shot'); q.x = -99; } }
      const down = G.boss && G.boss.hp <= 0; G.foes = G.foes.filter((/** @type {any} */ q) => q.hp > 0 && q.x > -30); G.shots = G.shots.filter((/** @type {any} */ q) => q.x > -20 && q.x < 700 && q.y > -20 && q.y < 380); for (const z of G.fire) z.x += 520 * dt; G.fire = G.fire.filter((/** @type {any} */ z) => !z.off && z.x < 660); if (down) { G.shots = []; win(); }
    } else if (s.k === 2) {                                                           // ---- one button
      if (I.pressed('jump') || I.pressed('cut')) { G.vy = -235; G.flap = .18; sim.sound('jump', { pitch: 1.4, gain: .5 }); } G.vy = Math.min(330, G.vy + 760 * dt); G.y += G.vy * dt; G.flap -= dt; if (G.y > 318) { G.y = 318; G.vy = -330; sim.die('shot'); } if (G.y < 20) { G.y = 20; G.vy = 20; }
      const v = 136 + G.done * 3.2; G.far += v * dt; if (G.made < PIPES && G.far > G.next) { G.next += 178; const i = G.made++; G.pipes.push({ x: 680, y: 110 + hash(i, 8) * 130, g: 62 - i * 1.1, i, m: i > 7 ? 26 : 0 }); }
      for (const q of G.pipes) { q.x -= v * dt; if (q.m) q.yy = q.y + Math.sin(s.t * 1.6 + q.i) * q.m; const y = q.yy ?? q.y; if (Math.abs(q.x - G.x) < 28 && (G.y - 10 < y - q.g || G.y + 9 > y + q.g)) sim.die('shot'); if (!q.ok && q.x < G.x - 28) { q.ok = true; G.done++; sim.sound('pickup', { pitch: 1 + G.done * .05 }); } } G.pipes = G.pipes.filter((/** @type {any} */ q) => q.x > -50); if (G.done >= PIPES) win();
    } else if (s.k === 3) {                                                           // ---- climb what falls
      const x0 = X + LEFT, H = G.h; if (!s.solids.length) s.solids.push(sim.world.addSolid(x0 - 12, 0, 12, 320), sim.world.addSolid(x0 + COLS * CELL, 0, 12, 320));
      if ((G.next -= dt) <= 0 && Math.max(...G.plan) < 11) { const i = G.n++; G.next = Math.max(.92, 1.3 - i * .02); let best = 1e9, /** @type {any} */ pick = null; for (let k = 0; k < 14; k++) { const id = Math.floor(hash(i * 17 + k, 4 + G.seed) * SHAPES.length), sh = SHAPES[id], w = Math.max(...sh.map((q) => q[0])) + 1, c = Math.floor(hash(k, i + 9 + G.seed) * (COLS - w + 1)), base = Math.max(...sh.map(([a, b]) => G.plan[c + a] - b)), after = G.plan.slice(); let hole = 0; for (const [a, b] of sh) { if (sh.every((z) => z[0] !== a || z[1] >= b)) hole += base + b - G.plan[c + a]; after[c + a] = Math.max(after[c + a], base + b + 1); } const mean = after.reduce((/** @type {number} */ a, /** @type {number} */ b) => a + b, 0) / COLS, cost = hole * 3 + Math.max(...after) * 2 + after.reduce((/** @type {number} */ a, /** @type {number} */ b) => a + (b - mean) ** 2, 0) * .5; if (cost < best) { best = cost; pick = { id, cells: sh.map(([a, b]) => [c + a, b]), base, after }; } }
        G.plan = pick.after; G.drops.push({ ...pick, y: -10, n: i }); sim.sound('ui_move', { gain: .5 }); }
      for (const d of G.drops) { d.y += (138 + G.n * 1.8) * dt; const end = 320 - d.base * CELL; if (d.y >= end) { d.y = end; d.ok = true; if (d.n === 6) G.clue = [d.cells[0][0], d.base + d.cells[0][1]]; sim.sound('land_hard', { gain: .5 }); sim.cam.addTrauma(.1); let under = -1; for (const [c, b] of d.cells) { const x = x0 + c * CELL, y = end - (b + 1) * CELL; if (A.x + 4 > x && A.x - 4 < x + CELL && A.y > y + 4 && A.y - 15 < y + CELL) under = c; } for (const [c, b] of d.cells) { G.cells.push([c, d.base + b, d.id]); H[c] = Math.max(H[c], d.base + b + 1); s.solids.push(sim.world.addSolid(x0 + c * CELL, end - (b + 1) * CELL, CELL, CELL)); } if (under >= 0) { sim.die('crushed'); sim.place(x0 + under * CELL + 12, 320 - H[under] * CELL, true); } }
        for (const [c, b] of d.cells) { const x = x0 + c * CELL, y = d.y - (b + 1) * CELL; if (A.x + 4 > x && A.x - 4 < x + CELL && A.y > y + 4 && A.y - 15 < y + CELL) { sim.die('crushed'); if (d.ok) sim.place(x + 12, 320 - Math.max(...[-1, 0, 1].map((q) => H[Math.floor((A.x - x0) / CELL) + q] ?? 0)) * CELL, true); } } }
      if (A.x < x0 + 3 || A.x > x0 + COLS * CELL - 3) { const c = A.x < x0 + 3 ? 0 : COLS - 1; sim.place(x0 + c * CELL + 12, 320 - H[c] * CELL, true); }      // never outside the two walls
      G.drops = G.drops.filter((/** @type {any} */ d) => !d.ok); if (A.grounded && A.y <= 320 - TOPROW * CELL + 2) win();
    } else {                                                                          // ---- press the arrows in time
      const b0 = Math.floor(G.t / BEAT); G.t += dt; if (Math.floor(G.t / BEAT) !== b0 && G.t < G.len) { sim.sound('land', { gain: .7, pitch: (b0 & 1) ? 1.5 : .7 }); G.beat = .15; } G.beat = Math.max(0, G.beat - dt); G.glow = G.glow.map((/** @type {number} */ q) => Math.max(0, q - dt)); G.face = Math.max(0, G.face - dt);
      ['left', 'down', 'up', 'right'].forEach((a, l) => { if (!I.pressed(a)) return; G.glow[l] = .16; const q = G.notes.filter((/** @type {any} */ n) => n.l === l && !n.hit && Math.abs(n.t - G.t) < .2).sort((/** @type {any} */ p, /** @type {any} */ z) => Math.abs(p.t - G.t) - Math.abs(z.t - G.t))[0]; if (q) { q.hit = true; G.hits++; G.row++; G.face = .5; G.good = Math.abs(q.t - G.t) < .1 ? 'PERFECT' : 'GOOD'; G.love = Math.min(100, G.love + 4); sim.music.flute([TUNE[G.hits % TUNE.length]], .12); G.pose = l; } else { G.row = 0; G.love -= 2; G.good = 'OOPS'; G.face = .4; sim.sound('error', { gain: .3 }); } });
      for (const q of G.notes) if (!q.hit && !q.gone && G.t - q.t > .22) { q.gone = true; G.row = 0; G.love -= 4; G.good = 'MISS'; G.face = .4; } if (G.love <= 0) { G.love = 70; sim.die('booed'); } else if (G.t > G.len) win();
    } hold();
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const s = sim.v, b = r.batch, t = sim.t, f = Math.floor(sim.tick / 5); if (!s.on) return; const X = s.k * S, G = s.G, R = Math.round; b.style(ST.paper);
    if (s.k === 1) {
      b.rect(X - 8, -8, S + 16, 376, INK); for (let i = 0; i < 90; i++) { const v = 20 + hash(i, 2) * 130, x = ((hash(i, 1) * 660 - t * v) % 660 + 660) % 660; b.rect(X + R(x), R(hash(i, 3) * 360), v > 100 ? 5 : 2, v > 60 ? 2 : 1, v > 100 ? WHITE : STEEL[1]); }
      prop(b, 'planet', X + 470, 206); b.style(ST.back); if (f % 40 < 30) sim.marks.push(['v?.?.23', 446, 262, undefined, 0x6a6c8c]);   // a piece of the server code (server.js)
      for (const z of G.fire) { b.rect(X + R(z.x) - 8, R(z.y) - 1, 16, 3, CYAN); } for (const z of G.shots) { prop(b, 'shot', X + z.x, z.y, -1, f % 2); }
      for (const q of G.foes) { const x = X + R(q.x), y = R(q.y), c = q.flash > 0 ? WHITE : [MAG, CYAN, GOLD][q.c]; if (q.k === 'boss') { critter(b, 'ufo', x, y, -1, f % 2, 0, q.flash > 0); b.rect(X + 440, 14, 160, 8, R_DARK[3]); b.rect(X + 440, 14, R(160 * q.hp / 36), 8, MAG); continue; } critter(b, 'alien', x, y, -1, f % 2, q.c, q.flash > 0); void c; }
      for (const q of G.boom) { q.t += 1 / 60; const n = 12; if (q.t < .5) for (let i = 0; i < n; i++) b.rect(X + R(q.x + Math.cos(i / n * 6.28) * q.r * q.t * 2) - 2, R(q.y + Math.sin(i / n * 6.28) * q.r * q.t * 2) - 2, 5, 5, i % 2 ? GOLD : WHITE); }
      const x = X + R(G.x), y = R(G.y); critter(b, 'ship', x - 4, y + 8, 1, f % 2);
    } else if (s.k === 2) {
      for (const [y, h, c] of [[-8, 168, STEEL[1]], [160, 90, STEEL[2]], [250, 120, STEEL[3]]]) b.rect(X - 8, y, S + 16, h, c); for (const [y, c] of [[160, STEEL[1]], [250, STEEL[2]]]) for (let k = 0; k < 34; k++) { const w = 12 + R(hash(k, y) * 26); b.rect(X + k * 20 - 8, y, w, 2 + R(hash(y, k) * 5), c); }
      for (let i = 0; i < 9; i++) { const x = ((i * 110 - G.far * .3) % 800 + 800) % 800 - 80; critter(b, 'puff', X + x + 35, 84 + i % 3 * 46, i % 2 ? -1 : 1, i % 4, 1); }
      for (const [k, sp, y, c] of [[0, .4, 300, TOP[1]], [1, .6, 322, TOP[2]]]) { if (k) b.style(ST.prop); for (let i = 0; i < 15; i++) { const x = X + R(((i * 60 - G.far * sp) % 840 + 840) % 840 - 90), q = 30 + R(hash(i, k + 4) * 18); b.circle(x, y + 22, q, c); if (k) b.circle(x - 5, y + 18, R(q * .72), TOP[3]); } if (k) b.rect(X - 8, 318, S + 16, 16, TOP[2]); }
      b.style(ST.prop); b.rect(X - 8, 332, S + 16, 32, OCHRE[1]); b.rect(X - 8, 332, S + 16, 7, TOP[2]); b.rect(X - 8, 332, S + 16, 2, TOP[4]); b.rect(X - 8, 331, S + 16, 1, INK); for (let i = 0; i < 46; i++) { const x = X + R(((i * 15 - G.far) % 690 + 690) % 690) - 30; b.rect(x, 339, 7, 2 + i % 3 * 2, TOP[1]); if (i % 3 === 0) { b.rect(x, 349, 9, 4, OCHRE[2]); b.rect(x, 352, 9, 1, OCHRE[0]); } }
      // pipes: round, lit from the left, a lip at the mouth
      const pipe = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h) => { b.rect(x, y, w, h, INK); for (const [a, z, c] of [[0, .1, TOP[2]], [.1, .2, TOP[3]], [.2, .3, TOP[4]], [.3, .46, TOP[3]], [.46, .7, TOP[2]], [.7, .92, TOP[1]], [.92, 1, TOP[0]]]) { const p = x + 1 + R(a * (w - 2)), e = x + 1 + R(z * (w - 2)); b.rect(p, y + 1, e - p, h - 2, c); } };
      for (const q of G.pipes) { const x = X + R(q.x), y = q.yy ?? q.y, a = R(y - q.g), z = R(y + q.g); if (q.i === 5) sim.marks.push(['v?.6.??', R(q.x) - 26, z + 40, undefined, 0x2a4a3a]); /* a piece of the server code, scratched on pipe 6 */ pipe(x - 20, -10, 40, a + 2); pipe(x - 20, z + 8, 40, 324 - z); for (const [p, d] of [[a - 12, -1], [z, 1]]) { pipe(x - 24, p, 48, 12); b.rect(x - 19, d > 0 ? p + 12 : p - 3, 38, 3, TOP[0]); } }
      const x = X + G.x, y = R(G.y), w = G.flap > 0 ? -14 : 4; b.style(ST.prop); critter(b, 'wings', x, y, -1, G.flap > 0 ? 1 : 0); void w;
    } else if (s.k === 3) {
      b.rect(X - 8, -8, S + 16, 376, R_DARK[1]); b.style(ST.screen); for (let y = -8; y < 376; y += 16) for (let i = -1; i < 22; i++) { const x = X + i * 32 + (((y + 8) / 16) % 2) * 16, q = hash(i + 40, y), c = q > .85 ? 4 : q > .55 ? 3 : 2, u = hash(i + 7, y + 3);
        b.rect(x + 1, y + 1, 30, 14, R_DARK[c]); b.rect(x + 1, y + 1, 30, 2, c === 4 ? STEEL[0] : R_DARK[c + 1]); b.rect(x + 29, y + 3, 2, 12, R_DARK[c - 1]); b.rect(x + 1, y + 13, 30, 2, R_DARK[c - 1]);       // light from above
        if (u < .3) b.rect(x + 1, y + 1, 2, 2, R_DARK[1]); if (u > .8) b.rect(x + 29, y + 13, 2, 2, R_DARK[1]);                          // chipped corners
        if (u > .35 && u < .45) for (let k = 0; k < 4; k++) b.rect(x + 8 + R(u * 30) + k * 2, y + 4 + k * 2, 2, 2, R_DARK[1]);            // a crack
        if (u > .6 && u < .7) b.rect(x + 6 + R(u * 20), y + 6, 4, 2, R_DARK[c + 1]); }
      b.style(ST.paper); const x0 = X + LEFT; for (const q of [x0 - 14, x0 + COLS * CELL]) { for (const [a, w, c] of [[0, 14, INK], [1, 4, STEEL[2]], [5, 5, STEEL[1]], [10, 3, STEEL[0]]]) b.rect(q + a, -8, w, 376, c); for (let y = 8; y < 320; y += 40) { b.rect(q, y, 14, 9, INK); b.rect(q + 1, y + 1, 12, 7, STEEL[1]); b.rect(q + 1, y + 1, 12, 2, STEEL[3]); b.rect(q + 6, y + 4, 3, 2, INK); } } b.rect(x0, -8, COLS * CELL, 328, INK); for (let c = 1; c < COLS; c++) b.rect(x0 + c * CELL, 0, 1, 320, R_DARK[2]); b.rect(x0 - 12, 320, COLS * CELL + 24, 8, STEEL[2]);
      b.style(ST.back); const g = 320 - TOPROW * CELL; b.rect(x0, g, COLS * CELL, 2, f % 4 < 2 ? GOLD : PALE[1]); if (sim.v.G.t > 2.6) sim.marks.push(['UP HERE!', LEFT + COLS * CELL + 18, g - 5, undefined, GOLD]);
      const cell = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ i) => prop(b, 'cell', x, y, -1, CELL, i); for (const [c, h, i] of G.cells) cell(x0 + c * CELL, 320 - (h + 1) * CELL, i);
      if (G.clue) sim.marks.push(['v0.?.??', LEFT + G.clue[0] * CELL - 14, 320 - (G.clue[1] + 1) * CELL + 6, undefined, 0x3a3040]);   // a piece of the server code, on block 7
      for (const d of G.drops) { if (d.n === 6 && !d.ok) sim.marks.push(['v0.?.??', LEFT + d.cells[0][0] * CELL - 14, R(d.y) - (d.cells[0][1] + 1) * CELL + 6, undefined, 0x3a3040]); for (const [c, h] of d.cells) { const y = 320 - (d.base + h + 1) * CELL; if (f % 2) { b.rect(x0 + c * CELL, y, CELL, 2, TINT[d.id]); b.rect(x0 + c * CELL, y + CELL - 2, CELL, 2, TINT[d.id]); } } for (const [c, h] of d.cells) cell(x0 + c * CELL, R(d.y) - (h + 1) * CELL, d.id); }
    } else {
      const bt = Math.floor(G.t / BEAT); b.rect(X - 8, -8, S + 16, 376, R_DARK[1]); for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) b.rect(X + i * 64, 320 + j * 20, 63, 19, [PLUM, SEA, OCHRE[1], R_DARK[3]][(i + j * 3 + bt) % 4]); for (let i = 0; i < 5; i++) { const x = X + 70 + i * 125 + R(Math.sin(t * 1.3 + i) * 30); for (let y = 0; y < 300; y += 10) b.rect(x - 4 - R(y * .1) + R((i - 2) * y * -.12), y, 8 + R(y * .2), 10, (i + bt) % 3 ? R_DARK[2] : PLUM); }
      b.style(ST.back); for (let i = 0; i < 18; i++) { const x = X + 14 + i * 36, h = 18 + hash(i, 2) * 12 + (G.beat > 0 && G.love > 30 ? 6 : 0); if (i > 5 && i < 12) continue; prop(b, 'fan', x, 338 - (h >> 1), i % 2 ? 1 : -1, G.love > 60 || (G.love > 35 && (i + bt) % 3 === 0) ? 1 : 0, (i * 2) % 3); }
      const A = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ l, /** @type {number} */ c) => prop(b, 'arrow', x, y, -1, l, c);
      b.style(ST.back); b.rect(X + 42, 0, 176, 320, R_DARK[1]); for (let l = 0; l < 4; l++) { const x = X + 64 + l * 44; b.style(ST.back); b.rect(x - 18, 0, 36, 320, INK); b.style(ST.glow); b.rect(x - 18, 268, 36, 2, WHITE); b.rect(x - 18, 302, 36, 2, WHITE); A(x, 286, l, G.glow[l] > 0 ? 5 : 4); for (const q of G.notes) { if (q.l !== l || q.hit) continue; const y = 286 - (q.t - G.t) * 130; if (y > -16 && y < 330) A(x, R(y), l, q.gone ? 4 : l); } }
      b.style(ST.prop); b.rect(X + 284, 320, 72, 5, GOLD); const P = G.pose, on = G.glow.some((/** @type {number} */ q) => q > 0); if (on) { b.style(ST.glow); for (let i = 0; i < 6; i++) b.rect(X + 320 + R(Math.cos(i + t * 3) * 34), 296 + R(Math.sin(i * 2 + t * 3) * 22), 4, 4, [MAG, CYAN, GOLD, WHITE][(i + P) % 4]); } b.rect(X + 220, 12, 200, 10, R_DARK[3]); b.rect(X + 220, 12, R(200 * Math.max(0, G.love) / 100), 10, G.love < 30 ? SCARF[2] : TOP[3]);
    }
    r.addLight({ x: X + 320, y: 180, color: [1, 1, 1], intensity: .5, radius: 420, kind: 'point', soft: true });
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v; if (!s.on || sim.cine) return; const G = s.G;
    if (s.k === 4 && s.intro <= 0) u.text("NOW PLAYING: PIXEL'S SONG", 466, 66, 0x9a8aa8);   // ties the code to Pixel
    if (s.intro > 0) { const k = Math.min(1, s.intro * 3); ui.rect(0, 108, 640, 132, INK, .86 * k); u.text(GAMES[s.k], 320, 122, s.k % 2 ? MAG : CYAN, u.BIG); if (s.intro < 2.2) u.text(HOW[s.k], 320, 190, WHITE); u.text(`game ${s.k} of 4`, 320, 216, GOLD); return; }
    if (s.end > 0) { u.text(['', 'HIGH SCORE!', 'YOU WIN!', 'OVER THE TOP!', 'SUPERSTAR!'][s.k], 320, 140, GOLD, u.BIG); return; }
    if (s.k === 1) u.text(`score ${String(G.score).padStart(5, '0')}`, 320, 12, WHITE); if (s.k === 2) u.text(`${G.done} of ${PIPES}`, 320, 14, INK); if (s.k === 4) { if (G.face > 0) u.text(G.good, 320, 190, G.good === 'PERFECT' ? GOLD : G.good === 'GOOD' ? 0xb0f0dc : 0xff8a58); if (G.row > 4) u.text(`${G.row} in a row`, 320, 34, GOLD); else u.text('the crowd', 320, 34, 0xb89878); }
  },
};
let seed = 0;
/** @type {(() => any)[]} */
const NEW = [() => ({}), () => ({ x: HOME[1], y: 180, cool: 0, next: .5, n: 0, score: 0, foes: [], fire: [], shots: [], boom: [], boss: null }), () => ({ x: HOME[2], y: 170, vy: -120, flap: 0, far: 0, next: 120, made: 0, done: 0, pipes: [] }),
  () => ({ h: Array(COLS).fill(0), plan: Array(COLS).fill(0), cells: [], drops: [], next: .4, n: 0, seed: seed++ * 7 }), () => { /** @type {any[]} */ const notes = []; DANCE.forEach((c, i) => { if (c !== '.') notes.push({ t: 2.4 + i * BEAT / 2, l: +c, hit: false, gone: false }); }); return { notes, t: 0, len: 2.4 + DANCE.length * BEAT / 2 + .6, love: 70, hits: 0, row: 0, glow: [0, 0, 0, 0], beat: 0, face: 0, good: '', pose: 0 }; }];

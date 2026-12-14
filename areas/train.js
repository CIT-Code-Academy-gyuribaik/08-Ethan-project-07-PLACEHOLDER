// @ts-check
// THE NIGHT TRAIN. Players ride inside; he rides on top. The wagons stand still in the world and everything else flies past.
//   signals: jump the low ones, stay down for the high ones · tunnels: be on a low wagon when the horn has blown · at the end the wagons come loose behind him
import { ST, hash, GOLD, OCHRE, R_DARK, STEEL, WHITE, INK, ASH, SEA, SCARF } from '../kit.js';
import { makeStyle } from '../engine/pixelcore.js';
const ME = 'YOU', OUT = 462, SIG = [800, 2330], TUN = [2420, 3620], LOOSE = 3672, CARS = 8, STEP = 118, LOCO = 4640, BRAKE = 4960, PERIOD = 9;
const past = makeStyle({ z: .7, occ: 0, emis: 0, emisGI: null, outline: null, shade: 'flat' }), under = makeStyle({ z: .39, occ: 0, emis: 12, emisGI: 0, outline: null, shade: 'flat' });
const LIT = makeStyle({ z: .38, occ: 0, emis: 90, emisGI: null, outline: null, shade: 'flat' });
const car = (/** @type {number} */ i) => ({ x: LOOSE + i * STEP, y: [304, 288, 272, 288, 304, 280, 264, 280][i], w: 88 });
/** @type {any} */
export default {
  id: 'train', width: 5200, start: 60, next: 'roofs', music: 'train', lanterns: true,
  zones: { stone: { tone: '#4a4860', top: 'top', pattern: 'courses', cell: [30, 10] }, box: { tone: '#7a3c40', top: 'roof', pattern: 'boards', cell: [56, 9] }, flat: { tone: '#4e4450', top: 'roof', pattern: 'boards', cell: [34, 8] }, iron: { tone: '#3a4058', top: 'roof', pattern: 'panels', cell: [34, 22] } },
  tones: { top: '#8088a8', roof: '#8a8090' },
  ground: [[0, 430, 304, 'stone'], [462, 760, 304, 'flat'], [792, 1080, 272, 'box'], [1112, 1400, 272, 'box'], [1432, 1690, 304, 'flat'], [1722, 2020, 272, 'box'], [2052, 2350, 272, 'box'], [2382, 2640, 304, 'flat'], [2672, 2960, 272, 'box'], [2992, 3080, 304, 'flat'], [3112, 3400, 272, 'box'], [3432, 3640, 304, 'flat'],
    [LOCO, 4820, 296, 'iron'], [4848, 5110, 272, 'iron']],
  ledges: [], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], thorns: [], springs: [[1460, 304, 430]],
  checks: [1560, 2470, 3520], gears: [],
  light: { key: { azimuth: 70, elevation: 44, color: '#b0b8f8', intensity: .6 }, fill: { near: .38, far: .46 }, haze: { color: '#343c68', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#343c68');
    b.add('moon', 'far', { box: [.36, .1, .0361, .15], kind: 'ellipse' }, '#e8e4d0', { role: 'light', emis: 66 });
    b.add('ridge', 'far', b.FO([[0, .6], [.08, .46], [.17, .58], [.28, .42], [.4, .6], [.52, .48], [.63, .6], [.76, .44], [.88, .58], [1, .5], [1, 1], [0, 1]]), '#2e3458', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('plain', 'mid', b.FO([[0, .84], [.3, .82], [.6, .85], [1, .83], [1, 1], [0, 1]]), '#262c48', { form: 'relief', pattern: { kind: 'grain', cell: .03 } });
    b.add('canopy', 'play', b.O([[90, 226], [390, 226], [400, 238], [80, 238]]), '#6a3a48', { pattern: { kind: 'boards', cell: .02 } }); for (const x of [110, 240, 366]) b.add('pillar', 'play', b.B(x, 238, 6, 66), '#3c3a50'); b.add('bench', 'play', b.B(160, 290, 46, 4), '#6a4a30'); b.add('bench', 'play', b.B(164, 294, 3, 10), '#3c3a50'); b.add('bench', 'play', b.B(198, 294, 3, 10), '#3c3a50');
    for (const x of [176, 304]) b.lamp(x, 248, '#ffc890', .3);
    for (const [a, z, y, k] of this.ground) if (k === 'flat' && a > 400) for (const x of [a + 8, z - 12]) { b.add('lpost', 'play', b.B(x, y - 24, 3, 24), '#3c3a50'); b.lamp(x + 1, y - 28, '#ffc890', .2); }
    b.add('cab', 'play', b.O([[4848, 212], [4936, 212], [4936, 272], [4848, 272]]), '#3a4058', { pattern: { kind: 'panels', cell: .04 } }); b.add('cabin', 'play', b.B(4862, 224, 60, 48), '#ffb468', { role: 'light', emis: 70 }); b.light(4892, 246, '#ffb468', .34); b.add('caproof', 'play', b.O([[4838, 212], [4852, 202], [4932, 202], [4946, 212]]), '#6a3a48');
    b.add('boiler', 'play', b.B(4960, 250, 150, 24), '#46506c', { form: { kind: 'round', of: 'cylinder', axis: 'h' } }); b.add('chimney', 'play', b.O([[5046, 206], [5078, 206], [5072, 252], [5052, 252]]), '#3a4058'); b.lamp(5106, 262, '#ffe0a0', .5);
  },
  folk: [{ who: 'guard', name: 'CONDUCTOR', x: 330, say: [[['CONDUCTOR', 'Next stop, the sea! Keep your hands inside the train!']]] }, { who: 'greeter', name: 'DRIVER', x: 4906, say: [[['DRIVER', 'Next stop, the sea! Next stop, the sea!'], [ME, 'When do we stop?'], ['DRIVER', 'Next stop, the sea!']]] }],
  story: [
    { x: 90, lines: [['SIGN', 'THE SEA TRAIN. Players sit inside.'], [ME, 'I will sit on top.']] },
    { x: 480, lines: [[ME, 'It moves. I am standing still, and it MOVES.']] },
    { x: 640, hint: 'Signals! Jump over the low ones. Do not jump at the high ones!' },
    { x: 2390, hint: 'TUNNELS! When the horn blows, get on a low wagon!' },
    { x: 3560, lines: [['CONDUCTOR', 'Oh dear. The back wagons are coming loose.']] },
    { x: 3580, hint: 'Do not stop on the loose wagons. RUN!' },
    { x: LOCO, lines: [[ME, 'That was the whole train.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    sim.v = { spd: 0, far: 0, /** @type {any[]} */ sig: [], next: 1.2, n: 0, tun: 0, last: 0, cars: Array.from({ length: CARS }, (_, i) => ({ ...car(i), t: -1, /** @type {any} */ s: null })), stop: false };
    sim.v.reset = () => { const s = sim.v; s.sig = []; s.next = 1.4; s.tun = 0; for (const c of s.cars) { if (!c.s) c.s = sim.world.addSolid(c.x, c.y, c.w, 60); c.t = -1; } }; sim.v.reset(); sim.objective = '';
    sim.uses = [{ x: BRAKE, r: 16, label: 'pull the brake', on: () => !sim.v.stop, act: () => { sim.v.stop = true; sim.sound('land_hard'); sim.cam.addTrauma(.5); sim.scene([{ wait: 1.6 }, { say: [['DRIVER', 'The sea! The sea! We are at the sea!'], ['DRIVER', '...Now what do I say?'], [ME, 'Anything you want.']] }, { wait: .6 }], () => sim.leave()); } }];
  },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > OUT) sim.v.spd = 1; },
  goal: () => BRAKE,
  /** @param {any} h */
  route(h) { const s = h.sim.v, quiet = (/** @type {number} */ need) => ({ run: (/** @type {any} */ p) => { p.input.set('right', false); p.input.set('left', false); return s.tun % PERIOD < need; } }); return [[2610, { to: 2606 }], [2630, quiet(2.2)], [3040, { to: 3040 }], [3060, quiet(2.2)], [3620, { to: 3610 }]]; },
  /** @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    const s = sim.v, g = s.sig.find((/** @type {any} */ q) => q.x > A.x - 10 && q.x < A.x + 200); if (!g || A.x > SIG[1] + 40 || A.y > 296 && A.grounded) return false; const d = g.x - A.x, gap = this.ground.some((/** @type {any[]} */ q) => q[1] > A.x && q[1] - A.x < 70) && A.grounded;
    if (g.low) { if (!A.grounded) { if (d > 110) return false; p.set('right', true); p.set('left', false); p.set('jump', A.vy < 0); p.update(); return true; } const v = 262 + Math.max(0, A.vx); if (d < v * .27) { p.set('right', A.vx > 20); p.set('left', false); p.set('jump', true); p.update(); return true; } if (gap) { p.set('right', false); p.set('jump', false); p.update(); return true; } return false; }
    if (!A.grounded) return false; p.set('right', !gap); p.set('left', false); p.set('jump', false); p.update(); return true;
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; if (sim.tick - s.last > 2 && s.last) s.reset(); s.last = sim.tick; const go = s.stop ? 0 : A.x > OUT || s.spd > 0 ? 1 : 0; if (go && !s.spd) { sim.sound('growl', { pitch: 1.8 }); sim.cam.addTrauma(.3); } s.spd += Math.max(-dt * .7, Math.min(dt * .5, go - s.spd)); if (go && s.spd < .02) s.spd = .02; s.far += s.spd * dt * 420; if (sim.frozen) return;
    // signals
    if (A.x > SIG[0] && A.x < SIG[1] && (s.next -= dt) <= 0) { s.next = 1.6 - Math.min(.45, s.n * .03); const low = hash(s.n, 5) > .42; s.n++; s.sig.push({ x: sim.cam.x + 760, low }); sim.sound('ui_move', { pitch: low ? .7 : 1.5 }); }
    for (const g of s.sig) { g.x -= 262 * dt; const y0 = g.low ? 254 : 196, y1 = g.low ? 272 : 241; if (Math.abs(g.x - A.x) < 11 && A.y > y0 + 2 && A.y - 22 < y1) sim.die('hit'); } s.sig = s.sig.filter((/** @type {any} */ g) => g.x > sim.cam.x - 60);
    // tunnels
    if (A.x > TUN[0] && A.x < TUN[1]) { const b = s.tun % PERIOD; s.tun += dt; const u = s.tun % PERIOD; if (b < 4.8 && u >= 4.8) { sim.sound('growl', { pitch: 2 }); sim.sound('growl', { pitch: 2.5 }); } if (u > 6.6 && u < 8.7 && this.mouth(sim) < A.x && A.y < 297) sim.die('hit'); } else if (A.x >= TUN[1]) s.tun = 0;
    // the loose wagons
    for (const c of s.cars) { if (c.t < 0) { if (A.grounded && A.x > c.x - 5 && A.x < c.x + c.w + 5 && Math.abs(A.y - c.y) < 3) { c.t = 0; sim.sound('land_hard', { gain: .6 }); } } else { c.t += dt; if (c.t > .62 && c.s) { sim.world.removeSolid(c.s); c.s = null; sim.sound('hit', { pitch: .6 }); } } }
  },
  /** the front edge of the tunnel, px @param {any} sim */ mouth(sim) { const u = sim.v.tun % PERIOD; return u < 6.2 ? 1e9 : sim.cam.x + 700 - (u - 6.2) * 1500; },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, t = sim.t, s = sim.v, X = sim.cam.x, D = s.far, f = Math.floor(sim.tick / 4), on = (/** @type {number} */ x, m = 60) => x > X - m && x < X + 640 + m;
    // what flies past: two rows of trees, poles and their wires
    b.style(past); for (const [k, gap, sp, h, c] of [[0, 46, .38, 60, 0x2c3450], [1, 74, .7, 92, 0x1e2440]]) { const off = D * sp + X * .3; for (let i = Math.floor(off / gap) - 1; i < (off + 640) / gap + 2; i++) { const q = hash(i, k + 3), x = Math.round(X + i * gap - off + q * 22), H = h * (.6 + q * .6), y = 304 + k * 8; for (let j = 0; j < H; j += 2) { const u = j / H, tier = (u * 6) % 1, w = Math.max(1, Math.round((2 + u * H * .2) * (.45 + tier * .6))); b.rect(x - w, Math.round(y - H + j), w * 2, 2, c); } } b.rect(X, 300 + k * 8, 640, 60, c); }
    { const off = D * 1.0 + X * .2, gap = 290; for (let i = Math.floor(off / gap) - 1; i < (off + 640) / gap + 2; i++) { const x = Math.round(X + i * gap - off); b.rect(x, 150, 4, 170, 0x171c34); b.rect(x - 14, 160, 32, 3, 0x171c34); for (let j = 0; j < 18; j++) for (const y of [158, 166]) b.rect(x + Math.round(j * gap / 18), y + Math.round(Math.sin(j / 18 * Math.PI) * 12), Math.round(gap / 18), 1, 0x171c34); } }
    if (s.spd > .5) { b.style(ST.back); for (let i = 0; i < 9; i++) { const x = Math.round(X + 660 - ((t * (700 + i * 60) + i * 211) % 760)), y = 60 + (i * 47) % 230; b.rect(x, y, 26 + i * 4, 1, i % 3 ? STEEL[1] : STEEL[2]); } }
    // smoke from the engine, over the whole train
    b.style(past); for (let i = 0; i < 64; i++) { const u = ((t * .4 + i / 64) % 1), x = 5062 - u * 1000 * Math.max(.06, s.spd), y = 202 - Math.sqrt(u) * 74 + Math.sin(i * 2.4) * (3 + u * 10); if (on(x)) { const q = Math.round((4 + u * 17) * (.7 + hash(i, 6) * .5)); b.circle(Math.round(x), Math.round(y), q, u < .3 ? ASH[1] : ASH[0]); if (q > 7) b.circle(Math.round(x - 2), Math.round(y - q * .35), Math.round(q * .6), ASH[1]); } }
    // the loose wagons
    for (const c of s.cars) { const u = Math.max(0, c.t - .85), dx = Math.round(-u * u * 420 - u * 60), x = c.x + dx, j = c.t > .2 && c.t < .85 ? f % 2 * 2 : 0; if (!on(x, 140) || u > 2) continue; const y = c.y + j + Math.round(u * 8); b.style(ST.solid); b.rect(x, y, c.w, 62, R_DARK[3]); for (let i = 8; i < c.w; i += 16) b.rect(x + i, y + 4, 1, 40, R_DARK[2]); b.rect(x, y, c.w, 3, c.t >= 0 ? SCARF[2] : OCHRE[2]); b.rect(x, y + 3, c.w, 1, INK); b.rect(x + 2, y + 24, c.w - 4, 3, R_DARK[4]); if (c.t >= 0 && u === 0) { b.style(ST.glow); for (let i = 0; i < 4; i++) b.rect(x + c.w + Math.floor(hash(f, i) * 14), y + 30 + Math.floor(hash(i, f) * 10), 2, 2, GOLD); } }
    // below: wheels, rails, sleepers that rush
    b.style(under); b.rect(X, 336, 640, 24, INK); for (let i = Math.floor(X / 24); i < (X + 664) / 24; i++) { const x = Math.round(i * 24 - (D % 24)); b.rect(x, 353, 12, 4, R_DARK[3]); } b.rect(X, 350, 640, 2, STEEL[1]);
    const W = [...this.ground.filter((/** @type {any[]} */ g) => g[0] > 400).map((/** @type {any[]} */ g) => [g[0], g[1]]), ...s.cars.filter((/** @type {any} */ c) => c.t < .85).map((/** @type {any} */ c) => [c.x, c.x + c.w])].sort((p, q) => p[0] - q[0]); W.forEach(([a, z], i) => { if (!on((a + z) / 2, (z - a) / 2 + 40)) return; b.rect(a, 334, z - a, 5, R_DARK[2]); for (const x of z - a > 120 ? [a + 22, a + 48, z - 48, z - 22] : [a + 18, z - 18]) { b.circle(x, 343, 8, R_DARK[4]); b.circle(x, 343, 6, R_DARK[1]); const q = D / 8 + x; for (const k of [0, 1.57, 3.14, 4.71]) b.rect(Math.round(x + Math.cos(q + k) * 4) - 1, Math.round(343 + Math.sin(q + k) * 4) - 1, 2, 2, STEEL[1]); } const n = W[i + 1]; if (n && n[0] - z < 60) b.rect(z, 334, n[0] - z, 3, STEEL[0]); });
    if (X < 440) { b.rect(0, 330, 430, 30, R_DARK[2]); b.rect(0, 330, 430, 2, STEEL[0]); }
    // doors and windows painted on the box wagons
    b.style(ST.back); for (const [a, z, y, k] of this.ground) if (k === 'box' && on((a + z) / 2, 200)) for (let x = a + 26; x < z - 40; x += 52) { b.style(ST.floor); b.rect(x, y + 16, 24, 18, INK); b.style(hash(x, 2) > .3 ? LIT : ST.floor); b.rect(x + 2, y + 18, 20, 14, hash(x, 2) > .3 ? GOLD : R_DARK[2]); b.style(LIT); b.rect(x + 11, y + 18, 2, 14, R_DARK[3]); if (hash(x, 4) > .6) { b.rect(x + 5, y + 23, 6, 9, R_DARK[1]); b.rect(x + 6, y + 20, 4, 4, R_DARK[1]); } }
    // signals
    for (const g of s.sig) { const x = Math.round(g.x); b.style(ST.back); b.rect(x + 3, g.low ? 254 : 110, 4, 250, R_DARK[2]); b.style(ST.glow); const y = g.low ? 256 : 198, h = g.low ? 16 : 42; for (let j = 0; j < h; j += 6) b.rect(x - 7, y + j, 16, 6, (j / 6) % 2 ? WHITE : 0xd8402c); b.style(ST.bulb); b.rect(x - 4, y - 8, 9, 7, f % 2 ? GOLD : 0xff8a58); r.addLight({ x, y: y - 4, color: [1, .4, .2], intensity: .4, radius: 60, kind: 'point', soft: true }); }
    void SEA;
  },
  /** @param {any} sim @param {any} r */
  fx(sim, r) {
    const fx = r.fx, X = sim.cam.x, m = this.mouth(sim), u = sim.v.tun % PERIOD; if (u > 6.2 && m < X + 640) { const a = Math.max(X, Math.round(m)), back = u > 8.7 ? Math.round(X + 640 - (u - 8.7) * 2400) : X + 640; if (back > a) { fx.rect(a, 0, back - a, 276, INK, 1); fx.rect(a, 272, back - a, 5, R_DARK[3], 1); fx.rect(a, 277, back - a, 90, INK, .42); for (let i = 0; i < 5; i++) { const x = Math.round(X + 700 - ((sim.v.far * 2 + i * 150) % 750)); if (x > a && x < back) fx.rect(x, 266, 22, 3, GOLD, 1); } } if (m > X) for (let y = 0; y < 280; y += 14) fx.rect(a - 6 - (y / 14) % 2 * 4, y, 12, 12, R_DARK[4], 1); }
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v, f = Math.floor(sim.tick / 8) % 2; if (sim.cine) return;
    for (const g of s.sig) if (g.x > sim.cam.x + 636) { const y = g.low ? 250 : 190; ui.rect(598, y, 34, 30, f ? 0xd8402c : INK, 1); u.text('!', 616, y + 7, WHITE); }
    const k = s.tun % PERIOD; if (k > 4.8 && k < 8.7 && sim.ctl.anim.x > TUN[0] && sim.ctl.anim.x < TUN[1]) { u.plate(220, 8, 200, 30, f ? 0xd8402c : GOLD); u.text(k < 6.4 ? 'TUNNEL!' : 'STAY DOWN!', 320, 15, f ? GOLD : WHITE); }
  },
};

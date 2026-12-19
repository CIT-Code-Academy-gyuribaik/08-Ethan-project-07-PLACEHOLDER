// @ts-check
// How the dragon looks: scales over solid forms (the tools of robot.js), wings with fingers and skin. Its saddle is the middle of everything: (0, 0).
import { forms, drawRuns } from './robot.js'; import { hash, INK, WHITE, GOLD, TOP, OCHRE, GILT, PALE, SCARF, R_DARK, ST } from './kit.js';
const SW = 236, SH = 164, CX = 98, MID = 92, R = Math.round, HORN = [OCHRE[1], PALE[2], PALE[3], PALE[4]], SKIN = [R_DARK[2], SCARF[0], SCARF[1], SCARF[2]], FAR = [R_DARK[1], R_DARK[2], SCARF[0], SCARF[1]], BELLY = [OCHRE[1], OCHRE[2], OCHRE[3], PALE[4]], BACK = [TOP[0], TOP[0], TOP[1], TOP[2]];
/** @type {Map<string, number[][]>} */ const KEPT = new Map();
/** scales: short bows, row over row */
const scales = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ k) => { const r = Math.floor(y / 4), u = ((x + (r % 2) * 3) % 6 + 6) % 6, v = y - r * 4; return hash(Math.floor((x + (r % 2) * 3) / 6), r) > .3 && v === (u === 0 || u === 5 ? 1 : u === 1 || u === 4 ? 2 : 3) ? k - 1 : k; };
/** @param {number} flap 0..7 @param {number} sway 0..7 @param {number} open 0..3 @param {number} low the head is down @param {number} sit facing left */
function paint(flap, sway, open, low, sit) {
  const { put, ball, limb, line, knee, tube, patch, runs } = forms(SW, SH, CX, MID), X = (/** @type {number} */ q) => CX + q, Y = (/** @type {number} */ q) => MID + q, a = flap / 8 * 6.283, lift = sit ? .9 : Math.sin(a), late = sit ? .6 : Math.sin(a - .9);
  // a wing: an arm, four fingers, and the skin between them
  const wing = (/** @type {number} */ sx, /** @type {number} */ sy, /** @type {number} */ k, /** @type {number[]} */ skin, /** @type {number[]} */ bone) => {
    const wx = sx + (sit ? 16 : 13 + (1 - Math.abs(lift)) * 9), wy = sy - (sit ? 30 : 33 * lift * k + 4), L = sit ? [40, 38, 32, 24] : [58, 55, 46, 34].map((q) => q * k), base = sit ? .95 : -.5 * late + .12, step = sit ? .13 : .3 + Math.abs(lift) * .06, tips = L.map((l, i) => { const t = base + i * step * (lift >= 0 || sit ? 1 : .75); return [wx + Math.cos(t) * l, wy + Math.sin(t) * l]; }), end = [sx + 26, sy + 5];
    /** @type {number[][]} */ const P = [[sx, sy], [wx, wy], tips[0]]; const all = [...tips, end]; for (let i = 0; i + 1 < all.length; i++) { const [x0, y0] = all[i], [x1, y1] = all[i + 1], mx = (x0 + x1) / 2 + (wx - (x0 + x1) / 2) * .24, my = (y0 + y1) / 2 + (wy - (y0 + y1) / 2) * .24; for (let j = 1; j <= 6; j++) { const u = j / 6; P.push([(1 - u) ** 2 * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * my + u * u * y1]); } }
    patch(P, skin, (x, y) => { const t = Math.atan2(y - wy, x - wx), q = (t - base) / (step * (lift >= 0 || sit ? 1 : .75)), u = q - Math.floor(q), d = Math.hypot(x - wx, y - wy) / 60; return [(u - .5) * 1.5, -.35 + d * .5, .55]; }, (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ c) => (hash(x >> 1, y >> 2) > .93 ? c - 1 : c));
    for (const [x, y] of tips.slice().reverse()) { limb(wx, wy, x, y, 1.9, .6, bone); } limb(sx, sy, wx, wy, 4.4, 2.8, bone); ball(wx, wy, 3, bone); limb(wx - 1, wy - 1, wx - 6, wy - 6, 1.7, .5, HORN); };
  const leg = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number[]} */ ramp, /** @type {number} */ back) => { const fx = sit ? x - 4 : x + 5, fy = sit ? 27 : 21, [kx, ky] = knee(X(x), Y(y), X(fx), Y(fy), 9, back ? 1 : -1); limb(X(x), Y(y), kx, ky, back ? 8 : 6, 4.5, ramp); limb(kx, ky, X(fx), Y(fy), 4.2, 3.2, ramp); ball(X(fx - 2), Y(fy + 1), 5.4, ramp, 3); for (const q of [-6, -3, 0]) limb(X(fx + q), Y(fy + 2), X(fx + q - 2), Y(fy + 4), 1.3, .5, HORN); };
  wing(X(-8), Y(-5), .84, FAR, BACK); leg(-6, 12, BACK, 0); leg(22, 11, BACK, 1);
  // the tail, then the body
  const T = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [X(22 + u * 74), Y(8 + (sit ? u * 14 : 0) + Math.sin(sway / 8 * 6.283 - i * .62) * u * (sit ? 4 : 11) - u * (1 - u) * 8), 10.5 - u * 8.7]; });
  for (let i = 1; i < 8; i++) { const [x, y, r] = T[i]; limb(x, y - r + 1, x + 3, y - r - 5 + i * .4, 2.4 - i * .16, .5, HORN); } { const [x, y] = T[8], [px, py] = T[7], q = Math.atan2(y - py, x - px), p = (/** @type {number} */ t, /** @type {number} */ d) => [x + Math.cos(q + t) * d, y + Math.sin(q + t) * d]; patch([p(2.6, 3), p(-1.25, 9), p(0, 17), p(1.25, 9), p(-2.6, 3)], SKIN, (_, b) => [0, b < y ? -.5 : .4, .6]); } tube(T, TOP, scales, BELLY, .42);
  tube([[X(26), Y(8), 11], [X(12), Y(8), 14], [X(-8), Y(7), 15], [X(-18), Y(4), 11]], TOP, scales, BELLY, .34); leg(27, 13, TOP, 1); leg(-13, 13, TOP, 0);
  // the neck rises or dives, with spikes along it
  const hx = low ? -50 : -45, hy = low ? 9 : -20, N = low ? [[-15, 3, 11], [-26, -5, 8.6], [-36, -4, 7.4], [hx + 4, hy - 4, 7]] : [[-15, 3, 11], [-26, -2, 8.8], [-33, -10, 7.6], [hx + 5, hy + 1, 7]], P = N.map(([x, y, r]) => [X(x), Y(y), r]);
  for (let i = 0; i < 3; i++) for (const u of [.25, .75]) { const x = P[i][0] + (P[i + 1][0] - P[i][0]) * u, y = P[i][1] + (P[i + 1][1] - P[i][1]) * u, r = P[i][2]; limb(x + 2, y - r + 2, x + 6, y - r - 5, 2.4, .5, HORN); } tube(P, TOP, scales, BELLY, .4);
  // the head: horns, a jaw that opens, a long snout, a heavy brow
  { const x = X(hx), y = Y(hy), o = open * 3; for (const [k, dy] of [[.8, -3], [1, 0]]) { limb(x + 5, y - 5 + dy, x + 14, y - 10 + dy, 3 * k, 2.2 * k, HORN); limb(x + 14, y - 10 + dy, x + 23, y - 10 + dy * 1.4, 2.2 * k, .6, HORN); } patch([[x + 5, y - 1], [x + 15, y - 3], [x + 12, y + 2], [x + 16, y + 5], [x + 6, y + 6]], SKIN, (_, b) => [.1, b < y ? -.5 : .3, .6]);
    if (o) { patch([[x + 3, y + 2], [x - 20, y + 2], [x - 18, y + 4 + o], [x + 2, y + 5]], [INK, SCARF[0], SCARF[1], SCARF[2]], (a) => [(a - x) / 30, .5, .3]); if (open > 1) ball(x - 4, y + 3 + o * .4, 3, [SCARF[1], SCARF[2], GOLD, WHITE], 2); }
    limb(x + 2, y + 4, x - 16, y + 6 + o, 4, 2.4, BELLY); if (o) for (const q of [-14, -10, -6]) limb(x + q, y + 4 + o * (-q / 16), x + q, y + o * (-q / 16), 1.2, .4, [PALE[3], WHITE, WHITE, WHITE]);
    tube([[x + 3, y - 1, 9], [x - 8, y, 6.4], [x - 19, y + 1, 4.6]], TOP, scales); limb(x - 20, y - 3, x - 22, y - 7, 1.6, .5, HORN); for (const q of [-19, -14, -9]) limb(x + q, y + 4, x + q, y + 8, 1.4, .4, [PALE[3], WHITE, WHITE, WHITE]);
    put(R(x - 21), R(y - 1), INK); put(R(x - 20), R(y - 1), INK); put(R(x - 21), R(y - 2), TOP[4]); for (let i = 0; i < 17; i++) put(R(x - 22 + i), R(y + 4 + (i > 13 ? -1 : 0)), INK);      // a nostril, the line of the mouth
    const ex = R(x - 5), ey = R(y - 5); for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) if (!(j === 3 && (i === 0 || i === 4))) put(ex + i, ey + j, sit && j < 2 ? TOP[1] : i === 2 ? INK : j === 0 ? GILT[2] : GOLD); if (!sit) { for (let i = 0; i < 9; i++) put(ex - 2 + i, ey - 2 + (i < 5 ? 1 : 0) - (i > 6 ? 1 : 0), INK); for (let i = 0; i < 7; i++) put(ex + i, ey - 2 - (i > 4 ? 1 : 0), TOP[4]); } }
  for (let i = 0; i < 3; i++) limb(X(14 + i * 7), Y(-5 + i * .6), X(18 + i * 7), Y(-12 + i), 2.6, .5, HORN);
  // the saddle and its strap
  for (let i = -7; i < 22; i++) { const x = X(-3 + R(Math.sin((i + 7) / 29 * 3.1) * 3)); for (let q = 0; q < 4; q++) put(x + q, Y(i), q === 0 || q === 3 ? INK : i % 5 === 2 ? GILT[3] : SCARF[1]); } tube([[X(-10), Y(-8), 2.6], [X(-4), Y(-5), 3.4], [X(5), Y(-5), 3.4], [X(11), Y(-9), 2.8]], SKIN);
  wing(X(4), Y(-3), 1, SKIN, TOP); void line; return runs();
}
/** The dragon, facing `dir`, its saddle at (x, y). open: its mouth, 0..1 · sit: wings folded · head: above 0 the head is down
 * @param {any} b @param {number} x @param {number} y @param {number} dir @param {number} t @param {{ open?: number, hurt?: boolean, sit?: boolean, head?: number }} [o] */
export function drawDragon(b, x, y, dir, t, o = {}) {
  const f = o.sit ? 0 : Math.floor(t * 7 / 6.283 * 8) % 8, w = Math.floor(t * (o.sit ? 1.6 : 3) / 6.283 * 8) % 8, op = R((o.open ?? 0) * 3), low = (o.head ?? -14) > 0 ? 1 : 0, k = `${f} ${w} ${op} ${low} ${o.sit ? 1 : 0}`; let q = KEPT.get(k); if (!q) { if (KEPT.size > 160) KEPT.clear(); q = paint(f, w, op, low, o.sit ? 1 : 0); KEPT.set(k, q); }
  b.style(ST.solid); drawRuns(b, q, R(x), R(y), dir, !!o.hurt);
}
export const _paint = paint;

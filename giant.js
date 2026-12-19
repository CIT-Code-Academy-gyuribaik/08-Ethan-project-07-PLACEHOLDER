// @ts-check
// How the Snow Giant looks: a yeti. Locks of fur over solid forms (the tools of robot.js), a dark face under a heavy brow, horns, long arms.
import { forms } from './robot.js'; import { hash, INK, WHITE, GOLD, STEEL, GILT, OCHRE, LEGS, SCARF, R_DARK } from './kit.js';
const CX = 66, FOOT = 112, R = Math.round, FUR = [STEEL[0], STEEL[1], STEEL[2], STEEL[3], WHITE], SKIN = [INK, R_DARK[1], LEGS[1], LEGS[2], LEGS[3]], HORN = [OCHRE[0], GILT[1], GILT[2], GILT[3]], ICE = [STEEL[1], STEEL[2], STEEL[3], WHITE];
/** @type {Map<string, number[][]>} */ const KEPT = new Map();
/** @typedef {{ sit: number, hx: number, hy: number, l: number[], r: number[], fl: number[], fr: number[], eyes: number, jaw: number, ball: number }} Pose */
/** @param {Pose} p facing left */
function paint(p) {
  const { put, form, ball, limb, knee, runs } = forms(), cy = FOOT - 36 + p.sit;
  /** rows of pointed locks; each row lies over the one below it */
  const locks = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ k) => { const row = Math.floor(y / 8), X = x + Math.floor(hash(row, 3) * 11), n = Math.floor(X / 9), u = X - n * 9, v = y - row * 8, q = hash(n, row), tip = 3 + Math.floor(q * 4), e = Math.round(tip - Math.abs(u - 4 + (q > .5 ? 1 : -1)) * .9) + 2; if (q < .34) return k; return v === e ? k - 1 : v === e - 1 && q > .6 && k > 1 ? k + 1 : k; };
  /** a ball of fur: its edge is made of points */
  const fur = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ rx, /** @type {number} */ ry, n = 22) => form(x - rx - 3, y - ry - 3, x + rx + 3, y + ry + 4, FUR, (a, b) => { const u = (a - x) / rx, v = (b - y) / ry, d = Math.hypot(u, v), an = Math.atan2(v, u) / 6.2832 * n, saw = ((an * (u < 0 ? -1 : 1)) % 1 + 1) % 1, lim = 1 + saw * (v > -.2 ? .13 : .06); if (d > lim) return null; const q = Math.min(.98, d); return [u / Math.max(d, .01) * q, v / Math.max(d, .01) * q, Math.sqrt(1 - q * q)]; }, locks);
  const foot = (/** @type {number[]} */ q, /** @type {number} */ hipX) => { const fx = CX + q[0], fy = FOOT + q[1]; limb(hipX, FOOT - 20 + p.sit, fx, fy - 9, 11, 10, FUR); ball(fx - 2, fy - 5, 12, SKIN, 5.4); for (const t of [-11, -5, 1]) ball(fx + t, fy - 3, 3.2, SKIN, 3); for (const t of [-13, -7, -1]) { put(R(fx + t), fy - 2, WHITE); put(R(fx + t), fy - 1, STEEL[3]); } fur(fx + 1, fy - 13, 11, 6, 14); };
  const arm = (/** @type {number} */ sx, /** @type {number} */ sy, /** @type {number[]} */ q, /** @type {number} */ side) => { const hx = CX + q[0], hy = FOOT + q[1], [ex, ey] = knee(sx, sy, hx, hy, 23, side), a = Math.atan2(hy - ey, hx - ex); limb(sx, sy, ex, ey, 11, 9.5, FUR); for (const k of [-.7, -.1, .5]) { const X = hx + Math.cos(a + k) * 9, Y = hy + Math.sin(a + k) * 9; limb(hx, hy, X, Y, 4.4, 3.4, SKIN); limb(X, Y, X + Math.cos(a + k * .4) * 5, Y + Math.sin(a + k * .4) * 5, 2, .7, ICE); } ball(hx, hy, 7.5, SKIN); const mx = (ex + hx) / 2 - Math.cos(a) * 3, my = (ey + hy) / 2 - Math.sin(a) * 3; fur((ex + mx) / 2, (ey + my) / 2, 11, 11, 16); fur(mx, my, 12, 11.5, 16); };
  arm(CX + 23, cy - 17, p.r, -1); foot(p.fr, CX + 13); foot(p.fl, CX - 12);
  fur(CX + 1, cy + 4, 29, 25, 26); fur(CX + 3, cy - 16, 30, 19, 26);
  // the near arm and its shoulder, under the head
  arm(CX - 27, cy - 15, p.l, 1); fur(CX - 26, cy - 15, 13, 12, 18);
  // the chest: paler, longer fur with no edge of its own, and a scar
  for (let y = -10; y < 22; y++) for (let x = -19; x < 20; x++) { const u = x / 18, v = (y - 5) / 16, d = Math.hypot(u, v) + (hash(x >> 1, 5) - .5) * .24; if (d > .9) continue; const k = v > .55 || u > .6 ? 3 : 4, n = hash((x + 40) >> 2, Math.floor((y + (x & 3)) / 6)); put(CX + 2 + x, R(cy + y), FUR[n > .8 && (y + (x & 3)) % 6 > 2 ? k - 1 : k]); }
  for (let i = 0; i < 9; i++) { put(CX + 6 + i, R(cy + 1 + i), STEEL[1]); if (i % 3 === 1) { put(CX + 5 + i, R(cy + 2 + i + 1), STEEL[1]); put(CX + 8 + i, R(cy + i), STEEL[1]); } }
  if (p.ball) { const x = CX + p.l[0] - 2, y = FOOT + p.l[1] - 13; ball(x, y, 12, ICE, 11); for (const [a, b] of [[-5, -3], [2, 4], [5, -2], [-2, 6]]) { put(R(x + a), R(y + b), STEEL[2]); put(R(x + a + 1), R(y + b), STEEL[2]); } }
  // the head hangs low between the shoulders
  { const x = CX - 6 + p.hx, y = cy - 29 + p.hy;
    for (const [s, k] of [[1, .8], [-1, 1]]) { const bx = x + s * 12, by = y - 9; limb(bx, by, bx + s * 9, by - 3, 5.2 * k, 4.4 * k, HORN); limb(bx + s * 9, by - 3, bx + s * 13, by - 13, 4.4 * k, 2.8 * k, HORN); limb(bx + s * 13, by - 13, bx + s * 10, by - 21, 2.8 * k, .7, HORN); for (const [q, w] of [[4, 4], [8, 4]]) for (let j = -w; j <= w; j++) if (j % 3) put(R(bx + s * q), R(by - 1 + j * .8), GILT[0]); }
    fur(x, y, 17, 16, 20); ball(x - 3, y + 3, 11.5, SKIN, 10); for (let i = -9; i <= 5; i++) { const h = 3 + ((i + 9) * 5) % 4; for (let j = 0; j < h; j++) put(R(x - 2 + i), R(y - 8 + j), j > h - 2 ? STEEL[1] : j ? STEEL[3] : WHITE); }      // the fringe
    const ex = R(x - 10), ey = R(y - 1); if (p.eyes === 2) for (const q of [0, 10]) for (const [a, b] of [[0, 0], [1, 1], [2, 2], [2, 0], [0, 2]]) put(ex + q + a, ey + b, WHITE); else if (p.eyes === 1) for (const q of [0, 10]) for (let a = 0; a < 4; a++) put(ex + q + a, ey + 2 - (a % 3 ? 1 : 0), GOLD); else for (const q of [0, 10]) for (let b = 0; b < 4; b++) for (let a = 0; a < 4; a++) if (b > (q ? 3 - a : a) - 2) put(ex + q + a, ey + b, p.eyes === 3 ? (b > 2 ? SCARF[2] : 0xff5a3c) : a === 1 || a === 2 ? GOLD : OCHRE[2]);
    for (let i = 0; i < 6; i++) { put(ex - 1 + i, ey - 3 + (i >> 1), INK); put(ex + 14 - i, ey - 3 + (i >> 1), INK); } ball(x - 3, y + 5, 2.4, [INK, INK, R_DARK[1], LEGS[2]], 1.8);      // an angry brow, a flat nose
    const my = R(y + 8), o = p.jaw; for (let b = 0; b <= 2 + o; b++) for (let a = -7; a <= 6; a++) if (!(b === 0 && Math.abs(a) > 6) && !(b > 1 + o && Math.abs(a) > 4)) put(R(x - 3 + a), my + b, b > o && o > 2 ? SCARF[0] : INK); for (const a of [-6, 4]) { put(R(x - 3 + a), my + 1, WHITE); put(R(x - 2 + a), my + 1, WHITE); put(R(x - 3 + a), my, WHITE); put(R(x - 3 + a), my - 1, STEEL[3]); } if (o > 2) for (const a of [-3, 0, 2]) put(R(x - 3 + a), my + 1, WHITE);
    for (let i = 0; i < 6; i++) { const X = R(x - 13 + i * 4), l = [5, 8, 11, 10, 7, 4][i]; for (let j = 0; j < l; j++) { const w = Math.max(0, Math.round((1 - j / l) * 2)); for (let a = -w; a <= w; a++) put(X + a, my + 4 + o + j, Math.abs(a) === w && w ? STEEL[1] : a < 0 ? WHITE : STEEL[3]); } } }      // a beard of ice
  return runs();
}
/** @param {string} s @param {number} t seconds @param {number} step @param {number} vy */
export function giant(s, t, step = 0, vy = 0) {
  const b = Math.floor(t * 2.2) % 2, /** @type {Pose} */ p = { sit: b, hx: 0, hy: 0, l: [-43, -13 + b], r: [42, -14 + b], fl: [-16, 0], fr: [17, 0], eyes: 0, jaw: 0, ball: 0 };
  if (s === 'walk') { const k = Math.floor(step * 2) % 4, u = [[-6, -5], [-5, 0], [4, 0], [2, -3]], a = u[k], c = u[(k + 2) % 4]; p.fl = [-15 + a[0], a[1]]; p.fr = [16 + c[0], c[1]]; p.sit = k % 2 ? 2 : 0; p.l = [-42 - c[0], -13 - (k === 0 ? 4 : 0)]; p.r = [41 - a[0], -14 - (k === 2 ? 4 : 0)]; p.eyes = 3; p.hx = k % 2 ? -1 : 0; }
  else if (s === 'ready') Object.assign(p, { sit: 8, hy: 3, hx: -2, l: [-40, -10], r: [42, -10], eyes: 3, jaw: 4 }); else if (s === 'leap') Object.assign(p, vy < 0 ? { sit: -3, l: [-39, -14], r: [40, -14], fl: [-12, 4], fr: [12, 5], eyes: 3, jaw: 2 } : { sit: -2, l: [-46, -78], r: [47, -76], fl: [-20, -4], fr: [20, -6], eyes: 3, jaw: 5 });
  else if (s === 'hold') Object.assign(p, { hx: 2, l: [-34, -86], r: [42, -20], eyes: 3, jaw: 2, ball: 1 }); else if (s === 'throw') Object.assign(p, { sit: 4, hx: -4, l: [-47, -22], r: [40, -34], eyes: 3, jaw: 4 });
  else if (s === 'hurt') { const k = Math.floor(t * 6) % 2; Object.assign(p, { sit: 7, hx: k ? 2 : -2, hy: 4, l: [-34, -70 + k], r: [34, -70 - k], eyes: 2, jaw: 4 }); } else if (s === 'sad') Object.assign(p, { sit: 8 + b, hy: 4, l: [-38, -12], r: [40, -12], fl: [-22, 0], fr: [23, 0], eyes: 1 });
  const k = JSON.stringify(p); let q = KEPT.get(k); if (!q) { if (KEPT.size > 120) KEPT.clear(); q = paint(p); KEPT.set(k, q); } return q;
}

// @ts-check
// How THE BUG looks. The user does not like insects, so it is none: a round furry beast with horns, one eye and a big mouth (the tools of robot.js). Once the world is torn it is made of the same
// stuff as the tear. Its fight is in boss.js and is not touched here.
import { drawRuns, forms } from './robot.js'; import { BUG_CODE } from './bugcode.js'; import { stampText, FONT_TINY } from './engine/ui/font.js'; import { GLITCH, SEA, hash, INK, WHITE, GOLD, SCARF, R_DARK, LEGS, MAG, CYAN, PLUM, ST, OCHRE, STEEL, VIOLET } from './kit.js';
const R = Math.round, CX = 66, F = 112;
/** @type {Map<string, number[][]>} */ const KEPT = new Map();
/** @param {string} s rest · low · hop · tired @param {number} f @param {boolean} torn facing left */
function paint(s, f, torn) {
  const { put, form, ball, limb, runs } = forms(), FUR = torn ? GLITCH : VIOLET, HORN = torn ? [PLUM, SEA, CYAN, WHITE] : [OCHRE[1], OCHRE[2], OCHRE[3], WHITE], SKIN = torn ? [INK, 0x1c1030, 0x35204c, 0x5c3a78] : [INK, R_DARK[1], LEGS[1], LEGS[2]], IRIS = torn ? [R_DARK[2], SEA, CYAN, WHITE] : [SCARF[0], SCARF[1], SCARF[2], GOLD];
  const flat = s === 'tired', air = s === 'hop', low = s === 'low', rx = flat ? 28 : low ? 26 : air ? 21 : 24, ry = flat ? 12 : low ? 15 : air ? 21 : 18 + f, cy = F - 6 - ry + (flat ? 4 : 0), box = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h, /** @type {number} */ c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(R(x) + i, R(y) + j, c); };
  const locks = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ k) => { const row = Math.floor(y / 6), X = x + Math.floor(hash(row, 3) * 9), n = Math.floor(X / 7), u = X - n * 7, v = y - row * 6, q = hash(n, row), e = R(4 - Math.abs(u - 3) * .9) + 1; return q < .3 ? k : v === e ? k - 1 : v === e - 1 && q > .7 && k > 1 ? k + 1 : k; };
  // a ball of fur; its edge is made of points
  const fur = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ a, /** @type {number} */ b, /** @type {number} */ n) => form(x - a - 4, y - b - 4, x + a + 4, y + b + 4, FUR, (p, q) => { const u = (p - x) / a, v = (q - y) / b, d = Math.hypot(u, v), t = Math.atan2(v, u) / 6.2832 * n, saw = ((t * (u < 0 ? -1 : 1)) % 1 + 1) % 1; if (d > 1 + saw * .13) return null; const z = Math.min(.98, d); return [u / Math.max(d, .01) * z, v / Math.max(d, .01) * z, Math.sqrt(1 - z * z)]; }, locks);
  const paw = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ r) => { ball(x, y, r, SKIN, r * .62); for (const q of [-.8, -.2, .4]) limb(x + q * r, y + 1, x + q * r - 2, y + 3, 1.4, .6, HORN); };
  const horn = (/** @type {number} */ k, /** @type {number} */ q) => { const x = CX + k * rx * .62, y = cy - ry * .74, d = flat ? 5 : 0; limb(x, y + 2, x + k * 8, y - 5 + d, 4.6 * q, 3.7 * q, HORN); limb(x + k * 8, y - 5 + d, x + k * 7, y - 14 + d * 2, 3.7 * q, .7, HORN); };
  // a tail with a tuft, behind it all
  { const a = air ? -10 : flat ? 8 : -2 - f * 2; limb(CX + rx - 3, cy + 6, CX + rx + 8, cy + 4 + a * .4, 3.4, 2.6, FUR); limb(CX + rx + 8, cy + 4 + a * .4, CX + rx + 13, cy - 4 + a, 2.6, 2.2, FUR); fur(CX + rx + 14, cy - 6 + a, 4.6, 5, 7); }
  horn(1, .85); if (air) { paw(CX + 11, F + 1, 7); paw(CX - 9, F + 1 - f, 7); } else if (flat) paw(CX + 23, F - 6, 7);
  fur(CX, cy, rx, ry, flat ? 24 : 22); horn(-1, 1); if (!air) { paw(CX - (flat ? 20 : 12), F - 6, 8); if (!flat) paw(CX + 12, F - 6, 8); }
  // the mouth: wide, full of teeth; its tongue hangs out when it is worn out
  { const x = CX - 4, y = cy + (flat ? 3 : ry * .3), w = flat ? 12 : 16, h = air ? 11 : low ? 3 : flat ? 5 : 6 + f; form(x - w, y - 1, x + w, y + h, [INK, INK, SCARF[0], SCARF[1]], (a, b) => { const u = (a - x) / w, v = (b - y) / h; return Math.abs(u) > 1 || v < -.12 + u * u * -.1 || v > 1 - u * u * .85 ? null : [0, v * .6, v > .62 ? .9 : .2]; }); for (let i = 0; i < 5; i++) { const q = x - w * .74 + i * w * .37; limb(q, y, q, y + Math.min(h * .55, 4.6), 2, .4, [HORN[1], HORN[2], WHITE, WHITE]); } if (h > 5 && !flat) for (const i of [-.42, .02, .44]) limb(x + i * w, y + h * (1 - i * i * .85) - 1, x + i * w, y + h * .55, 1.7, .4, [HORN[1], HORN[2], WHITE, WHITE]); if (flat) { limb(x - 5, y + 4, x - 8, y + 9, 3, 2.6, [SCARF[0], 0xb85c78, 0xf0a8b0]); } }
  // one eye
  { const x = CX - 5, y = cy - (flat ? 4 : ry * .33), r = flat ? 5.4 : low ? 7 : 8.4; ball(x, y, r, [STEEL[2], STEEL[3], WHITE, WHITE], r * (low ? .72 : 1)); if (flat) { for (let i = -2; i < 3; i++) { put(R(x + i), R(y + i), INK); put(R(x + i), R(y - i), INK); put(R(x + i + 1), R(y + i), INK); put(R(x + i + 1), R(y - i), INK); } } else { ball(x - 2.4, y + .6, r * .54, IRIS, r * (low ? .42 : .54)); box(x - 3, y - 2, 2, low ? 4 : 6, INK); box(x - 5, y - 3, 2, 2, WHITE); for (let i = -10; i < 11; i++) { const d = R(y - r * (low ? .72 : 1) + 2 - Math.abs(i) * .28); box(x + i, d - 1, 1, 3, INK); put(R(x + i), d - 2, FUR[3]); } } }
  return runs();
}
/** @param {any} b @param {number} x @param {number} y @param {number} f a held step @param {{ tired?: boolean, low?: boolean, hurt?: boolean, look?: number, torn?: boolean, v?: number, air?: boolean }} o */
export function drawBug(b, x, y, f, o) {
  const t = !!o.torn, s = o.tired ? 'tired' : o.air ? 'hop' : o.low ? 'low' : 'rest', p = Math.floor(f / 4) % 2, k = `${s} ${p} ${t}`; let q = KEPT.get(k); if (!q) { q = paint(s, p, t); KEPT.set(k, q); }
  const d = (o.look ?? 1) < 0 ? -1 : 1; b.style(ST.solid); if (!t) { drawRuns(b, q, x, y, d, !!o.hurt); if (!o.hurt) code(b, q, k, x, y, d, f); return; }
  for (const [a, j, w, c] of q) { const n = Math.floor((j + f) / 4), z = hash(f >> 1, n) > .78 ? R((hash(n, f >> 1) - .5) * 18) : 0; b.rect((d < 0 ? x + a : x - a - w) + z, y + j, w, 1, o.hurt && c !== INK ? WHITE : z && c === INK ? (z > 0 ? CYAN : MAG) : c); }
}
export const _paint = paint;

/** THE BUG is made of its own code (the user): the real lines of its fight scroll up through all of it; only the outline stays. bugcode.js is made from boss.js and bug.js by tools/bugcode.mjs. @type {Map<string, Map<number, number[]>>} */
const MASK = new Map();
/** @param {any} b @param {number[][]} q @param {string} k @param {number} x @param {number} y @param {number} d @param {number} f */
function code(b, q, k, x, y, d, f) {
  let m = MASK.get(k); if (!m) { m = new Map();
    for (const [a, j, w, c] of q) if (c !== INK) { /* ALL of it is code (the user): fur, horns, eye, teeth. Only the outline stays */ for (let i = a; i < a + w; i++) { const r = m.get(j) ?? []; r.push(i); m.set(j, r); } } MASK.set(k, m); }
  const M = /** @type {Map<number, number[]>} */ (m), on = new Set(); for (const [j, r] of M) for (const i of r) on.add(j * 512 + i);
  const js = [...M.keys()], top = Math.min(...js), bot = Math.max(...js), all = [...M.values()].flat(), left = Math.min(...all), right = Math.max(...all);
  const scroll = Math.floor(f / 3) % 6, first = Math.floor(f / 18), pb = { put: (/** @type {number} */ X, /** @type {number} */ Y, /** @type {number} */ c) => { const a = d < 0 ? X - x : x - X - 1, j = Y - y; if (on.has(j * 512 + a)) b.rect(X, Y, 1, 1, c); } };
  for (const [j, r] of M) for (const i of r) b.rect(d < 0 ? x + i : x - i - 1, y + j, 1, 1, (i + j) % 7 ? 0x14202a : 0x1c3038);   // the fur goes dark, like a screen
  for (let n = 0, yy = top - scroll; yy < bot; n++, yy += 6) { const line = BUG_CODE[(first + n) % BUG_CODE.length]; stampText(pb, line, d < 0 ? x + left : x - right - 1, y + yy, { color: n % 3 ? 0x8fe0b0 : 0xd8f8c8, font: FONT_TINY }); }
}

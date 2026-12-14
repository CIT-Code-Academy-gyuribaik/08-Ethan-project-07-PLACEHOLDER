// @ts-check
// Fire is a thing, not money: every fire burns in a dangerous place, he carries it, and one fire lights one lamp (a save point).
import { GOLD, ST, WHITE } from './kit.js';
/** one fire for every lamp, somewhere risky on the way to it: over thorns, over a gap, on a vanishing plank, on a high ledge
 * @param {any} d @returns {{ i: number, x: number, y: number }[]} */
export function firesOf(d) { return [...lampFires(d), ...(d.high ?? []).map((/** @type {number[]} */ [x, y], /** @type {number} */ i) => ({ i: 100 + i, x, y, high: true }))]; }   // `high`: prizes on top of the flower ladders
/** @param {any} d @returns {{ i: number, x: number, y: number }[]} */
function lampFires(d) {
  if (d.fires) return d.fires.map((/** @type {number[]} */ [x, y], /** @type {number} */ i) => ({ i, x, y })); if (d.room) return [];
  const G = [...d.ground].sort((a, b) => a[0] - b[0]), out = /** @type {{ i: number, x: number, y: number }[]} */ ([]), low = (/** @type {number} */ x, /** @type {number} */ y) => [...d.ledges, ...G].some((l) => x > l[0] - 20 && x < l[1] + 20 && l[2] < y + 22 && l[2] + 16 > y - 30), near = (/** @type {number} */ x) => out.some((o) => Math.abs(o.x - x) < 60);
  let from = d.start + 160; d.checks.forEach((/** @type {number} */ c, /** @type {number} */ i) => {
    if (d.free?.includes(c)) return; /** @type {number[][]} */ const spots = [];      // [x, y, how much it asks of him]
    for (const [a, b, y] of d.thorns) if (b - a < 60) spots.push([(a + b) / 2, y - 48, 5]);
    for (const [x, y, w] of d.blinks) spots.push([x + w / 2, y - 46, 4]);
    for (let k = 0; k + 1 < G.length; k++) { const a = G[k][1], b = G[k + 1][0]; if (b - a > 30 && b - a < 90) spots.push([(a + b) / 2, Math.min(G[k][2], G[k + 1][2] + 20) - 44, 3]); }
    for (const [a, b, y] of d.glitches) spots.push([(a + b) / 2, y - 50, 2.5]);
    for (const [a, b, y] of d.ledges) spots.push([b - 12, y - 14, 2]);
    const ok = spots.filter(([x, y]) => x > from && x < c - 20 && !near(x) && !low(x, y)).sort((p, q) => q[2] - p[2] || q[0] - p[0])[0]; if (ok) out.push({ i, x: Math.round(ok[0]), y: Math.round(ok[1]) }); else out.push({ i, x: Math.max(from, c - 130), y: (G.find((g) => c - 130 >= g[0] && c - 130 < g[1]) ?? [0, 0, 320])[2] - 52 }); from = c + 20; });
  return out;
}
/** @param {any} b @param {number} x its foot's middle @param {number} y @param {number} t @param {number} k size */
export function drawFire(b, x, y, t, k) {
  const f = Math.floor(t * 9), w = (/** @type {number} */ n) => Math.max(1, Math.round(n * k)); b.style(ST.glow);
  [[7, 0xd8402c], [9, 0xd8402c], [9, 0xff8a58], [7, 0xff8a58], [5, GOLD], [3, GOLD]].forEach(([n, c], i) => { const s = Math.round(Math.sin(f * 1.7 + i) * (i > 2 ? 1.4 : .6)); b.rect(x - (w(n) >> 1) + s, y - w(2) * i, w(n), w(2), c); }); b.rect(x - 1, y - w(3), w(3), w(4), WHITE);
  const u = (t * 1.3) % 1; b.rect(x + Math.round(Math.sin(f) * 4), y - 14 - Math.round(u * 12), 2, 2, GOLD);
}

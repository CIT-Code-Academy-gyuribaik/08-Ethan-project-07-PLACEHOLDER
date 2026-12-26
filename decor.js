// @ts-check
// The furniture of every place: things that stand behind the road and make it somewhere.
//   paintDecor  once, into the baked layers (never in front of him, never solid) · createDecor  the small lights, steam, leaves and dust that move
import { W, hash, INK, WHITE, GOLD, CYAN, MAG, STEEL, R_DARK, OCHRE, ASH, SCARF, PALE, SEA, ST } from './kit.js';
import { paintSurface, shapeFn, formFlat } from './engine/pixelcore.js';

const N = Math.round;
/** what a place is furnished with. rack: server cabinets [from, to]… · leaves, sparks: what falls or rises · dust: the colour under his feet @type {Record<string, any>} */
const DECOR = {
  village: { leaves: [0xc88048, 0xe0a060], dust: 0xc8a890 }, fields: { leaves: [0xeccc84, 0xd89030], dust: 0xe0b070 }, twin: { leaves: [0xb8c0d8, 0x8ca0cc], dust: 0xc0c8e0 },
  roofs: { dust: 0xa89cc8 }, valley: { leaves: [0xf0a8b0, 0xeccc84], dust: 0xc8e0c0 }, folders: { dust: 0x8cc0c0 }, fair: { dust: 0x9a88c0 }, train: { dust: 0x8088a8 }, sea: { dust: 0xb8d0e0, water: true }, mountain: { dust: 0xf4f8ff }, castle: { sparks: true, dust: 0xc8a090, hall: [790, 3620] },
  road: { leaves: [0x4e7a5c, 0x6a8a58], dust: 0x8090b8 }, oldtown: { leaves: [0xc8b088, 0xa08868], dust: 0xd0c0a0 }, clockworks: { steam: true, dust: 0xb08060, chains: true }, unfinished: { dust: 0xa8a0c0, chains: true },
  leak: { dust: 0xd08ac0 }, options: { racks: true, dust: 0x8ca0d8 }, games: { racks: [0, 620], dust: 0x8ca0d8 }, testroom: { dust: 0xd8dce8 }, course: { dust: 0xd8dce8 }, seven: { dust: 0xd8dce8 }, lockdown: { racks: true, steam: true, dust: 0x8ca0d8 }, desk: { doodles: true, dust: 0xb4c0dc },
};
/** racks stand clear of doors, gaps and steps: [x, floor, height, kind] @param {any} def @returns {number[][]} */
function racksOf(def) {
  const D = DECOR[def.id], out = /** @type {number[][]} */ ([]); if (!D?.racks) return out; const [lo, hi] = Array.isArray(D.racks) ? D.racks : [0, def.width], busy = [...(def.cuts ?? []).map((/** @type {any} */ c) => c.x), ...def.checks];
  for (const [a, b, y] of def.ground) for (let x = a + 26, i = 0; x < b - 60; i++) { const run = 1 + Math.floor(hash(x, 140) * 4); for (let k = 0; k < run && x < b - 56; k++, x += 35) if (x >= lo && x < hi && !busy.some((q) => q > x - 22 && q < x + 54)) out.push([x, y, 62 + Math.floor(hash(x, 141) * 4) * 12, Math.floor(hash(x, 142) * 4)]); x += 70 + Math.floor(hash(i, a + 143) * 130); }
  return out;
}

/** @param {any} ctx the bake's @param {any} def */
export function paintDecor(ctx, def) {
  const P = ctx.layers.surface, D = DECOR[def.id] ?? {}; if (def.room) return;
  const on = (z = .56, nx = 0, ny = 0) => P.brush({ z, occ: 0, emis: 0, mat: null, ztest: true, nx, ny });
  // the gaps: two rows of broken rock going down into the dark
  if (!def.paper && def.id !== 'games') {
    const G = def.ground.slice().sort((/** @type {number[]} */ a, /** @type {number[]} */ b) => a[0] - b[0]);
    for (let i = 0; i < G.length; i++) { const a = G[i][1], z = i + 1 < G.length ? G[i + 1][0] : def.width; if (z - a < 24) continue;
      const at = (/** @type {number} */ k, /** @type {number} */ s) => hash(k, s) * .55 + (hash(k, s + 1) > .74 ? .45 : 0), tooth = (/** @type {number} */ x, /** @type {number} */ w, /** @type {number} */ s) => { const k = Math.floor(x / w), u = x / w - k; return at(k, s) + (at(k + 1, s) - at(k, s)) * u + (hash(x >> 1, s) - .5) * .12; }, H0 = parseInt(def.light.haze.color.slice(1), 16), deep = (/** @type {number} */ k) => [16, 8, 0].reduce((c, q) => c | N(((H0 >> q) & 255) * (1 - k) + ((INK >> q) & 255) * k) << q, 0);
      for (const [tone, top, w, h, zz] of [[deep(.45), 340, 21, 17, .53], [deep(.7), 348, 15, 17, .52], [INK, 356, 11, 14, .51]]) paintSurface(P, shapeFn(a, 296, z - a, 64, (/** @type {number} */ x, /** @type {number} */ y) => (y >= /** @type {number} */ (top) - tooth(x, /** @type {number} */ (w), /** @type {number} */ (w)) * /** @type {number} */ (h) ? 1 : 0)), formFlat(), { ramp: [/** @type {number} */ (tone), /** @type {number} */ (tone)], body: 0, occ: 0, light: { unlit: true } }, { z: /** @type {number} */ (zz) }); } }
  if (D.chains) for (let x = 130, i = 0; x < def.width; x += 190 + hash(i, 150) * 260, i++) { const l = 40 + hash(i, 151) * 80; on(.555, -.3, 0); for (let y = 0; y < l; y += 6) { P.rect(x + (y / 6) % 2, y, 2, 5, R_DARK[3]); P.rect(x + (y / 6) % 2, y, 1, 2, R_DARK[4]); } P.rect(x - 3, N(l), 8, 3, OCHRE[0]); P.rect(x - 3, N(l) + 3, 2, 5, OCHRE[1]); P.rect(x + 3, N(l) + 3, 2, 4, OCHRE[1]); P.rect(x - 1, N(l) + 7, 5, 2, OCHRE[1]); }
  for (const [x, y, h, k] of racksOf(def)) {                           // a cabinet: a lit side, a dark mouth, shelves of machines
    const t = y - h; on(.555, -.45, -.1); P.rect(x, t, 32, h, 0x2a3050); P.rect(x, t, 2, h, 0x56648c); on(.554, 0, -.6); P.rect(x - 1, t - 2, 34, 3, 0x6a7898); on(.553); P.rect(x + 4, t + 5, 24, h - 11, INK);
    for (let j = t + 7, i = 0; j < y - 12; j += 9, i++) { const q = hash(x + i, 144); on(.552, 0, -.4); if (q < .16) continue; P.rect(x + 5, j, 22, 7, q > .6 ? 0x3a4468 : 0x323a5c); P.rect(x + 5, j, 22, 1, 0x56648c); if (q > .74) for (let e = 0; e < 4; e++) P.rect(x + 12 + e * 4, j + 3, 2, 3, INK); else P.rect(x + 12, j + 3, 12, 1, INK); }
    on(.555); P.rect(x + 2, y - 4, 28, 4, R_DARK[1]); if (k === 1) for (let j = 0; j < 22; j++) { const d = N(Math.sin(j / 22 * Math.PI) * 13); P.rect(x + 30 + j, t + 6 + d, 2, 2, j % 7 ? R_DARK[3] : MAG); }
    if (k === 2) { on(.553, 0, -.5); P.rect(x + 6, t - 13, 20, 12, 0x3a4468); P.rect(x + 6, t - 13, 20, 1, 0x6a7898); P.rect(x + 8, t - 11, 16, 8, INK); } }
  if (D.hall) hall(P, on, D.hall, def);
  if (def.id === 'games') for (const [x, c, d] of CABS) cabinet(P, on, x, c, d);
}
/** the arcade's machines: [x, side, stripe] */
const CABS = [[190, 0xc84c9c, 0xffd08a], [270, 0x4c94c8, 0xff5a9a], [350, 0xb08c3c, 0x4ce0d0], [3290, 0x4c94c8, 0xff5a9a], [3430, 0xc84c9c, 0xffd08a], [3540, 0x3ca88c, 0xffd08a]];
/** @param {any} P @param {any} on @param {number} x @param {number} c @param {number} d */
function cabinet(P, on, x, c, d) {
  const dim = (/** @type {number} */ k) => [16, 8, 0].reduce((a, q) => a | Math.min(255, N(((c >> q) & 255) * k)) << q, 0); on(.448, -.3, -.2);
  P.rect(x - 2, 316, 50, 4, R_DARK[1]); P.rect(x, 214, 46, 18, dim(.5)); on(.447, 0, -.6); P.rect(x - 2, 212, 50, 3, dim(1.3)); P.brush({ z: .446, occ: 0, emis: 70, mat: null, ztest: true, nx: 0, ny: 0 }); P.rect(x + 3, 217, 40, 12, dim(.95)); for (let i = 0; i < 7; i++) P.rect(x + 6 + i * 5, 220 + (i % 2), 3, 5, i % 3 ? WHITE : d);      // the lit sign
  on(.447); P.rect(x + 4, 244, 34, 30, INK); on(.446, -.4, -.3); P.rect(x + 4, 244, 34, 1, dim(.8)); P.rect(x + 4, 244, 1, 30, dim(.8)); on(.447, 0, -.8); P.rect(x + 1, 276, 46, 6, dim(1.15)); P.rect(x + 1, 276, 46, 1, dim(1.5)); P.rect(x + 1, 282, 46, 2, dim(.4));
  on(.444); P.rect(x + 10, 268, 2, 9, STEEL[1]); P.rect(x + 8, 264, 6, 5, SCARF[1]); P.rect(x + 8, 264, 3, 2, SCARF[2]); for (let i = 0; i < 3; i++) { P.rect(x + 24 + i * 6, 274, 4, 3, [d, CYAN, GOLD][i]); }
  on(.447, 0, 0); for (let j = 0; j < 30; j++) P.rect(x + 2 + N(j * .5), 286 + j, 7, 1, d); P.rect(x + 27, 292, 14, 18, dim(.45)); P.rect(x + 27, 292, 14, 1, dim(1.1)); P.rect(x + 30, 296, 2, 6, GOLD); P.rect(x + 35, 296, 2, 6, GOLD);
}
/** the castle's wall: half columns, a painted dado, arms on the wall, and empty armour that stands and stares @param {any} P @param {any} on @param {number[]} h @param {any} def */
function hall(P, on, [x0, x1], def) {
  const S = [0x3a2c3c, 0x54404e, 0x705866, 0x8c7280], KING = 3330; on(.557, 0, -.4);
  for (let x = x0; x < x1; x++) { P.put(x, 262, S[3]); P.put(x, 263, S[2]); P.put(x, 264, S[0]); if ((x - x0) % 44 < 2) for (let y = 266; y < 320; y++) P.put(x, y, (x - x0) % 44 ? S[2] : S[0]); }
  for (let x = x0 + 4, i = 0; x < x1 - 20; x += 130, i++) {           // a half column between two bays
    if (Math.abs(x - KING) < 30) continue; for (let k = 0; k < 16; k++) { const u = k / 15 * 2 - 1; on(.552, u * .8, 0); P.rect(x + k, 112, 1, 208, k < 2 ? S[3] : k < 7 ? S[2] : k < 12 ? S[1] : S[0]); if (k % 5 === 4) P.rect(x + k, 126, 1, 176, S[0]); }
    on(.551, 0, -.6); for (const [y, w, t] of [[104, 26, 5], [109, 22, 4], [304, 22, 5], [309, 26, 11]]) { P.rect(x + 8 - w / 2, y, w, t, S[2]); P.rect(x + 8 - w / 2, y, w, 1, S[3]); P.rect(x + 8 - w / 2, y + t - 1, w, 1, S[0]); } void i; }
  for (let i = 0; x0 + 40 + i * 130 < x1 - 60; i++) {                 // over every window a round arch of stones; its light lies on the sill
    const x = x0 + 40 + i * 130; if (Math.abs(x - KING) < 100) continue; on(.554, 0, -.3); for (let a = 0; a <= 12; a++) { const q = Math.PI * a / 12, cx = N(x + 15 - Math.cos(q) * 21), cy = N(138 - Math.sin(q) * 19); P.rect(cx - 3, cy - 3, 7, 7, S[a % 2 ? 2 : 1]); P.rect(cx - 3, cy - 3, 7, 1, S[3]); }
    P.rect(x - 5, 198, 40, 5, S[2]); P.rect(x - 5, 198, 40, 1, PALE[2]); P.rect(x - 3, 203, 36, 2, S[0]); }
  for (let i = 1; x0 + 40 + i * 130 < x1 - 100; i += 3) {              // a shield on two swords, where a cloth would hang
    const x = x0 + 40 + i * 130 + 76, y = 158; if (Math.abs(x - KING) < 130) continue; on(.55, 0, 0); for (let k = -24; k <= 24; k++) for (const s of [-1, 1]) { P.rect(x + k * s, y + k, 2, 2, k > 14 ? OCHRE[1] : STEEL[k % 2 ? 2 : 1]); if (k === 14) P.rect(x + k * s - 5, y + k - 2, 11, 3, OCHRE[2]); }
    for (let j = -17; j < 19; j++) { const w = N(j < 4 ? 14 : 14 * Math.sqrt(Math.max(0, 1 - ((j - 4) / 15) ** 2))); on(.549, -.4, 0); P.rect(x - w, y + j, w, 1, SCARF[1]); on(.549, .4, 0); P.rect(x, y + j, w, 1, SCARF[0]); P.rect(x - w, y + j, 2, 1, OCHRE[2]); P.rect(x + w - 2, y + j, 2, 1, OCHRE[1]); } P.rect(x - 2, y - 16, 4, 32, OCHRE[2]); P.rect(x - 12, y - 4, 24, 4, OCHRE[2]); }
  const busy = [...def.checks, ...def.ledges.map((/** @type {number[]} */ l) => l[0] + 30), 900, 1230, 1290, 1630, 1850, 2120, 2420, 2890, 870, 1500, 2010, 2460, 2980, 3560, KING - 60, KING, KING + 60];
  for (let x = x0 + 140; x < x1 - 60; x += 260) { const g = def.ground.find((/** @type {number[]} */ q) => x > q[0] + 20 && x < q[1] - 20); if (!g || busy.some((q) => Math.abs(q - x) < 34)) continue; const y = g[2];      // a suit of armour on a block of stone
    on(.548, 0, -.5); P.rect(x - 12, y - 8, 24, 8, S[1]); P.rect(x - 12, y - 8, 24, 1, S[3]); const M = [0x4a4658, 0x6e6c84, 0x9a9cb4, 0xc8ccdc]; on(.547, -.3, -.1); for (const s of [-1, 1]) { P.rect(x + (s > 0 ? 1 : -6), y - 24, 5, 16, M[1]); P.rect(x + (s > 0 ? 1 : -6), y - 24, 1, 16, M[3]); P.rect(x + (s > 0 ? 8 : -12), y - 42, 4, 17, M[1]); }
    for (let j = 0; j < 20; j++) { const w = j < 6 ? 11 - (j < 2 ? 3 - j : 0) : 8 - N((j - 6) * .2); P.rect(x - w, y - 44 + j, w * 2, 1, M[1]); P.rect(x - w, y - 44 + j, 2, 1, M[3]); P.rect(x - 3, y - 44 + j, 4, 1, M[2]); } P.rect(x - 8, y - 26, 16, 2, OCHRE[1]); P.rect(x - 6, y - 57, 12, 13, M[1]); P.rect(x - 6, y - 57, 2, 13, M[3]); P.rect(x - 5, y - 59, 10, 2, M[2]); P.rect(x - 4, y - 52, 9, 2, INK); for (let j = 0; j < 4; j++) P.rect(x - 2 - j * 2, y - 63 + j, 5, 3, SCARF[1]); P.rect(x + 14, y - 72, 2, 72, OCHRE[0]); P.rect(x + 12, y - 80, 6, 9, M[2]); P.rect(x + 13, y - 80, 2, 9, M[3]); }
}
/** @type {Record<string, { x: number, r: number[][] }[]>} */ const PAPER = {};
/** the doodles on the paper, drawn over its squares @param {any} b @param {any} def @param {number} X the camera */
export function drawDoodles(b, def, X) {
  if (!PAPER[def.id]) { PAPER[def.id] = []; /** @type {number[][]} */ let r = []; const pen = { brush() {}, rect: (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h, /** @type {number} */ c) => r.push([N(x), N(y), N(w), N(h), c]),
      line(/** @type {number} */ x0, /** @type {number} */ y0, /** @type {number} */ x1, /** @type {number} */ y1, /** @type {number} */ c, /** @type {number} */ w) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1), flat = Math.abs(x1 - x0) > Math.abs(y1 - y0); let i = 0; while (i <= n) { const x = N(x0 + (x1 - x0) * i / n), y = N(y0 + (y1 - y0) * i / n); let k = i; while (k + 1 <= n && (flat ? N(y0 + (y1 - y0) * (k + 1) / n) === y : N(x0 + (x1 - x0) * (k + 1) / n) === x)) k++; const X1 = N(x0 + (x1 - x0) * k / n), Y1 = N(y0 + (y1 - y0) * k / n); r.push([Math.min(x, X1), Math.min(y, Y1), Math.abs(X1 - x) + w, Math.abs(Y1 - y) + w, c]); i = k + 1; } } };
    doodles(pen, def, (/** @type {number} */ x) => { PAPER[def.id].push({ x, r }); r = []; }); }
  for (const d of PAPER[def.id]) if (d.x > X - 200 && d.x < X + W + 40) for (const [x, y, w, h, c] of d.r) b.rect(x, y, w, h, c);
}
/** what the devs drew at the edge of the paper while they were thinking @param {any} P @param {any} def @param {(x: number) => void} done */
function doodles(P, def, done) {
  const L = 0xa4b4d8, D = 0x7c90c4, RED = 0xe89a9a; P.brush({ z: .6, occ: 0, emis: 0, mat: null, ztest: true, nx: 0, ny: 0 });
  const line = (/** @type {number[][]} */ p, c = L, w = 2) => { for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [x, y] = p[i]; P.line(N(a), N(b), N(x), N(y), c, w); } }, ring = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ r, c = L, w = 2, k = 1) => { const q = []; for (let i = 0; i <= 28 * k; i++) { const a = i / 28 * Math.PI * 2 - 1; q.push([x + Math.cos(a) * (r + Math.sin(i * 1.7) * .7), y + Math.sin(a) * (r + Math.cos(i * 2.1) * .7)]); } line(q, c, w); };
  const hatch = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h, c = L) => { for (let i = 0; i < w; i += 6) line([[x + i, y + h], [x + i + h * .5, y]], c, 1); };
  const D1 = [
    (/** @type {number} */ x) => { line([[x, 250], [x, 180], [x + 44, 140], [x + 88, 180], [x + 88, 250], [x, 250]], D); line([[x - 8, 186], [x + 44, 138], [x + 96, 186]]); line([[x + 34, 250], [x + 34, 214], [x + 54, 214], [x + 54, 250]]); line([[x + 12, 206], [x + 26, 206], [x + 26, 192], [x + 12, 192], [x + 12, 206]]); hatch(x + 60, 188, 22, 24); line([[x + 70, 160], [x + 70, 136], [x + 80, 136], [x + 80, 168]]); },      // a house
    (/** @type {number} */ x) => { ring(x + 40, 110, 22, D); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; line([[x + 40 + Math.cos(a) * 29, 110 + Math.sin(a) * 29], [x + 40 + Math.cos(a) * (38 + i % 2 * 6), 110 + Math.sin(a) * (38 + i % 2 * 6)]]); } },      // a sun
    (/** @type {number} */ x) => { line([[x + 36, 256], [x + 38, 190]], D, 3); line([[x + 46, 256], [x + 45, 192]], D, 2); for (const [a, b, r] of [[20, 176, 20], [44, 156, 24], [66, 176, 19], [42, 182, 18]]) ring(x + a, b, r, L, 2, .8); hatch(x + 50, 162, 20, 22); },      // a tree
    (/** @type {number} */ x) => { P.brush({ z: .6, nx: 0, ny: 0 }); for (let j = 0; j < 64; j++) P.rect(x + N(j * .06), 120 + j, 70, 1, j > 56 ? 0xe8d488 : 0xf4e4a0); for (let j = 0; j < 4; j++) P.rect(x + 10, 134 + j * 11, j === 3 ? 26 : 48 - (j % 2) * 9, 2, 0xb89a58); P.rect(x + 24, 114, 24, 12, 0xd8dcec); },      // a yellow note
    (/** @type {number} */ x) => { ring(x + 46, 150, 40, 0xd8c0a0, 3, .93); ring(x + 47, 151, 36, 0xe4d4bc, 1); P.rect(x + 92, 186, 4, 3, 0xd8c0a0); P.rect(x + 99, 180, 2, 2, 0xd8c0a0); },      // where a cup stood
    (/** @type {number} */ x) => { line([[x, 200], [x + 70, 170], [x + 110, 186]], RED, 2); line([[x + 96, 172], [x + 110, 186], [x + 92, 194]], RED, 2); ring(x - 22, 206, 18, RED, 2, .95); },      // a red circle and an arrow
    (/** @type {number} */ x) => { for (let i = 0; i < 5; i++) { const y = 236 - i * 16; line([[x + i * 22, y], [x + i * 22 + 22, y], [x + i * 22 + 22, y - 16]], D, 2); } line([[x + 110, 156], [x + 110, 128], [x + 126, 136], [x + 110, 144]], RED, 2); },      // steps to a flag
    (/** @type {number} */ x) => { for (let i = 0; i < 7; i++) line([[x + i * 12, 130], [x + i * 12 + 4, 220 - i * 4]], i % 2 ? L : D, 2); line([[x - 6, 176], [x + 88, 160]], RED, 2); },      // days, counted
  ];
  const busy = [820, 1600, 1900, 1990, 2110, 2190, 2250, 2300, 2390, 2460, 2800, 4000, 4080, 4200, 330, 440, 540, 1330, 1440, 1540, 2600, 2700, 3940]; let i = 0;
  for (let x = 60; x < def.width - 200; x += 30) { if (busy.some((q) => q > x - 26 && q < x + 128)) continue; D1[i++ % D1.length](N(x)); done(N(x)); x += 120 + hash(i, 160) * 70; }
}

/** @param {any} sim @param {any} def */
export function createDecor(sim, def) {
  const D = DECOR[def.id] ?? {}, racks = racksOf(def), cam = sim.cam, /** @type {any[]} */ puffs = []; let air = false, fall = 0, run = 0, last = 0;
  const puff = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ vx, /** @type {number} */ r, /** @type {number} */ t) => { if (puffs.length < 40) puffs.push({ x, y, vx, r, t, T: t }); };
  return {
    /** @param {any} b */ back(b) {
      const X = cam.x, t = sim.t; b.style(ST.back);
      for (const [x, y, h, k] of racks) { if (x < X - 40 || x > X + W + 10) continue; for (let j = y - h + 7, i = 0; j < y - 12; j += 9, i++) { if (hash(x + i, 144) < .16) continue; for (let e = 0; e < 2; e++) { const q = hash(x + i * 3, 145 + e), f = Math.floor(t * (1.5 + q * 5) + q * 9) % 4; b.rect(x + 7 + e * 3, j + 3, 2, 2, f ? (q > .86 ? MAG : q > .3 ? SEA : 0xb07c34) : R_DARK[2]); } }
        if (k === 2) for (let j = 0; j < 3; j++) b.rect(x + 10, y - h - 9 + j * 2, 3 + Math.floor(hash(Math.floor(t * 2) + j, x) * 10), 1, j % 2 ? CYAN : SEA); }
      if (def.id === 'games') CABS.forEach(([x, , d], i) => { if (x < X - 60 || x > X + W) return; b.style(ST.bulb); const u = x + 7, v = 247, f = Math.floor(t * 8 + i * 5); b.rect(u, v, 28, 24, i % 3 === 1 ? 0x1c4a68 : INK);      // each machine plays its own game
        if (i % 3 === 0) { for (let k = 0; k < 8; k++) b.rect(u + (k % 4) * 6 + 2 + (f >> 2) % 3, v + 3 + (k >> 2) * 5, 4, 3, k & 1 ? MAG : CYAN); b.rect(u + 12 + N(Math.sin(t * 2 + i) * 9), v + 20, 5, 2, WHITE); b.rect(u + 14, v + 18 - f % 8, 1, 3, GOLD); }
        else if (i % 3 === 1) { const s = f % 28; b.rect(u + 27 - s, v, 4 > s ? s : 4, 8, SEA); b.rect(u + 27 - s, v + 16, 4 > s ? s : 4, 8, SEA); b.rect(u + 8, v + 10 + N(Math.sin(t * 5) * 3), 4, 3, GOLD); }
        else { for (let k = 0; k < 7; k++) b.rect(u + k * 4, v + 20 - Math.floor(hash(k, 3) * 3) * 4, 4, 24, k & 1 ? MAG : d); b.rect(u + 12, v + (f % 12), 8, 4, CYAN); } b.rect(u, v + Math.floor(t * 20) % 24, 28, 1, STEEL[1]); b.style(ST.back); });
      if (D.water && !sim.broken) for (let i = 0; i < 46; i++) { const y = 246 + Math.floor(hash(i, 170) ** 1.4 * 92), s = .2 + (y - 240) / 130, w = N((6 + hash(i, 171) * 26) * s * (.6 + .4 * Math.sin(t * 1.1 + i))), x = X + ((hash(i, 172) * 760 - X * .3 * s + t * (3 + i % 4)) % 760 + 760) % 760 - 60; if (w > 2 && y < (sim.floorAt?.(x) ?? 360) - 4) b.rect(N(x), y, w, 1, i % 4 ? 0x5a88a8 : 0x9ac0d8); }      // light on the water
    },
    /** @param {any} fx @param {any} A */ front(fx, A) {
      const X = cam.x, t = sim.t, dt = 1 / 60;
      if (D.leaves) for (let i = 0; i < 11; i++) { const u = (t * (.055 + hash(i, 180) * .04) + hash(i, 181)) % 1, x = X + ((hash(i, 182) * 760 + t * (10 + i % 4 * 5) - X) % 760 + 760) % 760 - 50 + Math.sin(t * 1.4 + i * 2) * 12, y = -10 + u * 336, f = Math.sin(t * 3.2 + i * 1.7); fx.rect(N(x), N(y), Math.abs(f) > .5 ? 4 : 2, Math.abs(f) > .5 ? 2 : 3, D.leaves[i % 2], u > .93 ? (1 - u) * 12 : .85); }
      if (D.sparks && X > 3300) for (let i = 0; i < 16; i++) { const u = (t * (.1 + hash(i, 183) * .1) + hash(i, 184)) % 1, x = X + ((hash(i, 185) * 700 - X * .9 + t * 14) % 700 + 700) % 700 - 30, y = 340 - u * 300; fx.rect(N(x + Math.sin(t * 2 + i) * 8), N(y), i % 3 ? 1 : 2, i % 3 ? 1 : 2, i % 2 ? 0xff8a58 : GOLD, (1 - u) * .8); }
      if (D.steam) for (let i = Math.floor(X / 420); i <= (X + W) / 420; i++) { const x = i * 420 + hash(i, 186) * 300, on = (t * .3 + hash(i, 187)) % 1; if (on > .4) continue; for (let k = 0; k < 9; k++) { const u = k / 9 * Math.min(1, on * 9), r = 2 + u * 13; fx.rect(N(x + u * 34 - r / 2 + Math.sin(t * 5 + k) * 2), N(326 - u * 60 - r / 2), N(r), N(r * .7), def.id === 'lockdown' ? 0xa8b8e8 : 0xf0d8c0, .16 * (1 - u) * (1 - on * 2)); } }
      // the dust under his feet
      if (sim.tick !== last && D.dust && !sim.frozen) { last = sim.tick; if (!A.grounded) { air = true; fall = Math.max(fall, A.vy); } else if (air) { air = false; const n = fall > 250 ? 5 : 3; if (fall > 120) for (let i = 0; i < n; i++) for (const s of [-1, 1]) puff(A.x + s * (3 + i * 2), A.y - 1, s * (16 + i * 13), 3 + (i % 2), .34 + i * .04); fall = 0; } else if (Math.abs(A.vx) > 100 && (run += dt) > .17) { run = 0; puff(A.x - Math.sign(A.vx) * 6, A.y - 1, -Math.sign(A.vx) * 14, 2 + hash(sim.tick, 5) * 2, .32); } }
      for (const q of puffs) { q.t -= dt; q.x += q.vx * dt; q.vx *= .94; const u = 1 - q.t / q.T, r = Math.max(1, N(q.r * (.7 + u * .7))); if (q.t > 0) fx.rect(N(q.x - r / 2), N(q.y - r - u * 5), r, r, D.dust, .5 * (1 - u)); } for (let i = puffs.length; i--;) if (puffs[i].t <= 0) puffs.splice(i, 1);
    },
  };
}
void WHITE; void ASH;

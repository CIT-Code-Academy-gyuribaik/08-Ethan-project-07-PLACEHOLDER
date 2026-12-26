// @ts-check
// The finish on every place: skies, far hills, growth on the ground, light in the air, and what passes close to the camera.
//   paintLooks  once, into the baked layers · createLooks  what moves
import { W, H, TAU, hash, INK, WHITE, GOLD, CYAN, STEEL, R_DARK, OCHRE, ASH, SEA, HAIR } from './kit.js';
import { makeStyle } from './engine/pixelcore.js';

/** what each place gets. cloud: how many banks · stars · range: a pale range behind the hills · grow: what covers the ground · beams: light in the air [colour, strength, lean] · near: what passes the camera @type {Record<string, any>} */
const LOOK = {
  village: { boughs: [0x1e1422, 0x40283c, 0x7c4a50, 0xc07a5c], cloud: 7, range: true, grow: 'weeds', leaf: 'tone_leaf', beams: [0xffc8a0, .05, 70], near: 'grass', motes: GOLD },
  fields: { boughs: [0x24170e, 0x4c3018, 0x8c5c24, 0xd8a048], cloud: 8, range: true, grow: 'grass', leaf: 'tone_leaf2', beams: [0xffe0a8, .075, 90], near: 'grass', motes: GOLD, fence: 'tone_leaf2' },
  twin: { boughs: [0x10162a, 0x24304e, 0x465c88, 0x8ca0cc], cloud: 7, range: true, grow: 'weeds', leaf: 'tone_leaf', beams: [0xd8e4ff, .045, -70], near: 'grass', motes: WHITE, mist: 0xb8c8e8 },
  roofs: { cloud: 6, stars: 110, range: true, grow: 'weeds', leaf: 'tone_leaf', gulls: true },
  valley: { boughs: [0x10282c, 0x1c4844, 0x3c7c64, 0x90c48c], cloud: 8, range: true, grow: 'grass', leaf: 'tone_leaf', beams: [0xd8f4ff, .05, 80], near: 'grass', mist: 0xd0e4e8, motes: GOLD },
  folders: { machines: true, grow: 'pipes', beams: [0x8ce0d8, .035, 50] },
  fair: { cloud: 5, stars: 80, range: true, grow: 'grass', leaf: 'tone_top', near: 'grass', motes: 0xf0a8b0 },
  train: { cloud: 6, stars: 110, range: true, grow: 'pipes' },
  options: { machines: true, stars: 30, grow: 'pipes', beams: [0x8ca8ff, .04, 50], near: 'pipes' },
  mountain: { cloud: 7, range: true, grow: 'none', mist: 0xd8e4f8 },
  castle: { cloud: 7, stars: 20, range: true, grow: 'weeds', leaf: 'tone_leaf', beams: [0xffc0a0, .05, 70], motes: GOLD },
  games: { machines: true, stars: 30, grow: 'pipes', beams: [0x8ca8ff, .04, 50] },
  sea: { cloud: 6, stars: 60, range: true, grow: 'kelp', harbour: true, gulls: true },
  road: { boughs: [0x0a1020, 0x16283a, 0x28504c, 0x4e8068], cloud: 5, stars: 110, range: true, grow: 'grass', leaf: 'tone_moss', near: 'grass', mist: 0x8c9cd0, pines: true, fence: 'tone_leaf', motes: 0xd8f0a0 },
  oldtown: { boughs: [0x241c14, 0x4a3c2a, 0x806a4a, 0xc0a878], cloud: 6, range: true, grow: 'grass', leaf: 'tone_leaf2', beams: [0xfff0d0, .06, 80], near: 'grass', mist: 0xd8ccb9, fence: 'tone_leaf' },
  clockworks: { stars: 50, grow: 'pipes', beams: [0xffb888, .05, 60], near: 'pipes', motes: GOLD },
  unfinished: { stars: 40, grow: 'pipes', beams: [0xd8c8ff, .045, 60] },
  leak: { cloud: 5, stars: 70, grow: 'grass', leaf: 'tone_leaf', mist: 0xb88bc8, near: 'grass' },
  testroom: { grow: 'none', beams: [0xffffff, .05, 50] },
  course: { grow: 'none', beams: [0xffffff, .05, 50] },
  seven: { grow: 'none', beams: [0xffffff, .05, 50] },
  lockdown: { machines: true, grow: 'pipes', beams: [0x8ca8ff, .035, 40], near: 'pipes' },
};
const N = (/** @type {number} */ v) => Math.round(v);
/** where the moon stands over open water, px of the far layer @type {Record<string, number[]>} */ const AREA_MOON = {};

/** @param {any} ctx the bake's @param {{ def: any, B: any, plan: any, ramp: (k: string) => number[] }} k */
export function paintLooks(ctx, { def, B, plan, ramp }) {
  const L = LOOK[def.id]; if (!L) { if (def.room) growth(ctx.layers.surface, def, ramp('top'), def.theme === 'iron' || def.theme === 'brick' ? 'pipes' : 'weeds', true, ctx.surface); return; }
  const rampOf = (/** @type {string} */ id) => { const s = plan.shapes.find((/** @type {any} */ q) => q.id === id); return s ? plan.palette.ramps[s.material.ramp] : null; }, shape = (/** @type {string} */ id) => plan.shapes.find((/** @type {any} */ q) => q.id === id)?.shape;
  const sky = ctx.layers[B.layerOf.sky], far = ctx.layers[B.layerOf.far], mid = ctx.layers[B.layerOf.mid], P = ctx.layers.surface, R = rampOf('sky');
  if (sky && R) {
    sky.brush({ z: 1, occ: 0, emis: 0, ztest: false });
    for (let i = 0; i < (L.stars ?? 0); i++) { const x = N(hash(i, 1) * sky.w), y = N(hash(i, 2) ** 1.5 * 210); sky.put(x, y, R[4]); if (hash(i, 3) > .6) sky.rect(x, y, 2, 2, hash(i, 4) > .5 ? R[4] : R[3]); if (hash(i, 5) > .93) { sky.rect(x - 2, y, 6, 2, R[3]); sky.rect(x, y - 2, 2, 6, R[3]); sky.rect(x, y, 2, 2, R[4]); } }
    if (L.range) for (let x = 0; x < sky.w; x++) {                     // a range so far off that it is almost sky
      const h = 176 + Math.sin(x * .013 + 1) * 16 + Math.sin(x * .031) * 9 - Math.abs((x * .02) % 2 - 1) * 22 + Math.floor(hash(x >> 2, 7) * 3); for (let y = N(h); y < 300; y++) sky.put(x, y, y < h + 2 ? R[3] : R[2]);
      if (Math.abs((x * .02) % 2 - 1) > .62) for (let y = N(h); y < h + 9 - Math.floor(hash(x >> 1, 9) * 5); y++) sky.put(x, y, R[3]); }
    for (let i = 0; i < (L.cloud ?? 0); i++) cloud(sky, (i + .2 + hash(i, 11) * .6) * sky.w / L.cloud, 44 + hash(i, 12) * 96, 46 + hash(i, 13) * 62, R, i, L.stars);
  }
  const tops = plan.shapes.filter((/** @type {any} */ q) => q.plane === 'far' && ['ridge', 'peaks', 'hills', 'isles'].includes(q.id) && q.shape.outline).map((/** @type {any} */ q) => q.shape.outline.filter((/** @type {number[]} */ p) => p[1] < .99).map((/** @type {number[]} */ p) => [p[0] * far.w, p[1] * far.h]));
  /** where the hills begin @param {number} x */ const hillAt = (x) => { let y = 1e4; for (const t of tops) for (let i = 1; i < t.length; i++) if (x >= t[i - 1][0] && x <= t[i][0] && t[i][0] > t[i - 1][0]) y = Math.min(y, t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0])); return y; };
  for (const id of ['sun', 'moon']) { const s = shape(id), r = rampOf(id); if (s && L.gulls) AREA_MOON[def.id] = [(s.box[0] + s.box[2] / 2) * far.w]; if (s && far) disc(far, s.box, r, R, !!L.stars || def.id === 'twin', hillAt); }
  for (const id of ['sun', 'moon']) { const s = shape(id), h = ['ridge', 'peaks', 'hills', 'isles'].map((q) => plan.shapes.some((/** @type {any} */ z) => z.id === q && z.plane === 'far') ? rampOf(q) : null).find(Boolean); if (!s || !h || !far) continue; far.brush({ z: .94, occ: 0, emis: 0, ztest: false, nx: 0, ny: 0 });      // what hangs behind the hills stays behind them
    for (let x = N(s.box[0] * far.w) - 2; x < (s.box[0] + s.box[2]) * far.w + 2; x++) for (let y = Math.max(N(hillAt(x)), N(s.box[1] * far.h) - 2); y < (s.box[1] + s.box[3]) * far.h + 2; y++) far.put(x, y, h[2]); }
  for (const id of ['ridge', 'peaks', 'hills', 'isles']) { const q = plan.shapes.find((/** @type {any} */ s) => s.id === id && s.plane === 'far'); if (q?.shape.outline && far) ridge(far, q.shape.outline, rampOf(id), B.env?.sun?.dir?.[0] ?? 1); }
  if (L.machines && far && mid) { const r = rampOf('racks'), q = rampOf('works'); if (r) machines(far, r, 0); if (q) machines(mid, q, 1); }
  if (L.pines && mid) pines(mid, rampOf('pines') ?? rampOf('tone_leaf2'));
  if (L.harbour) harbour(far, mid, R);
  if (L.fence) fence(P, def, rampOf(L.fence));
  growth(P, def, (L.leaf && rampOf(L.leaf)) || ramp('top'), L.grow, false, ctx.surface);
}

/** a bank of cloud: puffs on a flat foot, lit along the top @param {any} b @param {number} cx @param {number} cy @param {number} w @param {number[]} R @param {number} s @param {boolean} night */
function cloud(b, cx, cy, w, R, s, night) {
  const n = 7 + Math.floor(hash(s, 20) * 4), puffs = []; for (let i = 0; i < n; i++) { const u = (i + .5) / n * 2 - 1; puffs.push([cx + u * w * .8, cy - (1 - u * u) * 7 * hash(i, s + 22), (1 - Math.abs(u) * .72) * w * (.2 + hash(i, s + 21) * .13)]); }
  const at = (/** @type {number} */ x, /** @type {number} */ y) => { if (y > cy + 3 + Math.sin(x * .09 + s) * 2) return false; for (const [a, c, r] of puffs) if ((x - a) ** 2 + ((y - c) * 1.25) ** 2 < r * r) return true; return false; };
  for (let y = N(cy - w); y < cy + 8; y++) for (let x = N(cx - w * 1.4); x < cx + w * 1.4; x++) { if (!at(x, y)) continue; const t = at(x, y - 3), m = at(x - 2, y - 9); b.put(x, y, !t ? R[night ? 3 : 4] : !m ? R[3] : y > cy - 2 ? R[night ? 1 : 2] : R[night ? 2 : 3]); }
  for (let k = 0; k < 3; k++) { const x = N(cx - w * (1.1 - k * .8)), l = N(w * (.5 + hash(k, s + 30) * .5)); b.rect(x, N(cy + 7 + k * 5), l, 2, R[night ? 2 : 3]); }                     // thin strips under it
}
/** the sun or the moon: a face instead of a flat coin @param {any} b @param {number[]} box @param {number[]} r @param {number[]} R @param {boolean} moon @param {(x: number) => number} hill */
function disc(b, box, r, R, moon, hill) {
  const rx = box[2] * b.w / 2, ry = box[3] * b.h / 2, cx = box[0] * b.w + rx, cy = box[1] * b.h + ry; void R; b.brush({ z: .94, occ: 0, ztest: false, nx: 0, ny: 0, emis: moon ? 60 : 44 });
  const inside = (/** @type {number} */ x, /** @type {number} */ y, k = 1) => y < hill(x) && ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < k;
  for (let y = N(cy - ry); y <= cy + ry; y++) for (let x = N(cx - rx); x <= cx + rx; x++) { if (!inside(x, y)) continue;
    if (moon) { const q = ((x - cx + rx * .22) / rx) ** 2 + ((y - cy + ry * .2) / ry) ** 2; if (q > .92) b.put(x, y, r[1]); }
    else if (inside(x + rx * .12, y + ry * .12, .62)) b.put(x, y, r[3]); }
  if (moon) for (const [u, v, q] of [[-.35, -.3, .2], [.2, -.45, .12], [.1, .12, .26], [-.4, .35, .13], [.45, .4, .1], [-.08, .58, .09], [.5, -.12, .08]]) { const x = cx + u * rx, y = cy + v * ry; for (let j = -ry * q; j <= ry * q; j++) for (let i = -rx * q; i <= rx * q; i++) if ((i / (rx * q)) ** 2 + (j / (ry * q)) ** 2 < 1 && y + j < hill(x + i)) b.put(N(x + i), N(y + j), (i / rx + j / ry) < -q * .7 ? r[1] : i / rx + j / ry > q * 1.05 ? r[3] : N((r[1] >> 16 & 255) * .4 + (r[2] >> 16 & 255) * .6) << 16 | N((r[1] >> 8 & 255) * .4 + (r[2] >> 8 & 255) * .6) << 8 | N((r[1] & 255) * .4 + (r[2] & 255) * .6)); }
}
/** faces and snow on a range: real slopes the light can read @param {any} b @param {number[][]} o @param {number[]} r @param {number} lx */
function ridge(b, o, r, lx) {
  const top = o.filter((p) => p[1] < .99).map(([x, y]) => [x * b.w, y * b.h]), s = lx > 0 ? 1 : -1;
  for (let i = 1; i < top.length - 1; i++) { const [x, y] = top[i], a = top[i - 1], c = top[i + 1]; if (y >= a[1] || y >= c[1]) continue; const h = Math.min(130, Math.max(a[1], c[1]) - y + 40);
    for (let j = 0; j < h; j++) { const Y = N(y + j), cut = x + Math.sin(j * .12 + i) * 5 + (hash(j >> 2, i) - .5) * 5 + j * .12 * s;
      const x0 = Math.max(a[0], x - (j / Math.max(1, a[1] - y)) * (x - a[0])), x1 = Math.min(c[0], x + (j / Math.max(1, c[1] - y)) * (c[0] - x));
      for (let X = N(x0); X < x1; X++) { if (!b.has(X, Y)) continue; { const low = (j - h + 46) / 46, side = Math.max(Y > a[1] ? 1 - (X - a[0]) / 34 : 0, Y > c[1] ? 1 - (c[0] - X) / 34 : 0), g = Math.max(low, side); if (g > 0 && hash(X >> 3, (Y >> 1) + i * 31) * .75 + hash(X >> 5, Y >> 3) * .25 < g) continue; } const lit = (X - cut) * s > 0, snow = h > 60 && j < 13 + Math.sin(X * .5 + i) * 3 + hash(X >> 1, i) * 6, rib = hash(N((X - x) / (6 + j * .1)), i + 40) > .72;
        b.brush({ z: .94, occ: 0, emis: 0, ztest: false, nx: lit ? s * .55 : -s * .5, ny: -.35 }); b.put(X, Y, r[snow ? (lit ? 4 : 3) : lit ? (rib ? 2 : 3) : rib ? 2 : 1]); } } }
}
/** what is inside the devs' machine: panels with vents, rows of small lights, fans, and bundles of cable between them @param {any} b @param {number[]} r @param {number} near */
function machines(b, r, near) {
  const cell = near ? 46 : 62, z = near ? .668 : .928, has = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h) => b.has(x, y) && b.has(x + w, y) && b.has(x, y + h) && b.has(x + w, y + h), on = (nx = 0, ny = 0, emis = 0) => b.brush({ z, occ: 0, emis, ztest: false, nx, ny });
  for (let gx = 4, i = 0; gx < b.w - cell; gx += cell, i++) for (let y = 40, j = 0; y < 330; y += cell, j++) {
    const w = cell - 8, q = hash(i, j + 200 + near * 50), x = gx; if (!has(x, y, w, w)) continue; on(); b.rect(x, y, w, w, r[1]); on(-.3, -.5); b.rect(x, y, w, 1, r[3]); b.rect(x, y, 1, w, r[3]); on(.3, .4); b.rect(x, y + w - 1, w, 1, r[0]); b.rect(x + w - 1, y, 1, w, r[0]);
    for (const [u, v] of [[3, 3], [w - 5, 3], [3, w - 5], [w - 5, w - 5]]) { on(); b.rect(x + u, y + v, 2, 2, r[3]); }
    if (q < .26) for (let k = 9; k < w - 8; k += 5) { on(0, .5); b.rect(x + 8, y + k, w - 16, 2, r[0]); on(0, -.5); b.rect(x + 8, y + k + 2, w - 16, 1, r[2]); }                                                   // a vent
    else if (q < .46) { const c = w / 2, R = w * .36; for (let a = -R; a <= R; a++) for (let d = -R; d <= R; d++) { const m = Math.hypot(a, d); if (m > R) continue; const t = Math.atan2(d, a) + m * .05, f = ((t / Math.PI * 2.5) % 1 + 1) % 1; on(f < .5 ? -.4 : .4, -.2); b.put(N(x + c + a), N(y + c + d), m > R - 2 ? r[3] : m < 4 ? r[3] : f < .55 ? r[2] : r[0]); } }                  // a fan
    else if (q < .72) for (let k = 10; k < w - 8; k += 7) for (let l = 9; l < w - 8; l += 5) { const h = hash(l + i * 13, k + j * 7); if (h < .45) continue; on(0, 0, h > .93 ? 70 : 0); b.rect(x + l, y + k, 3, 2, h > .93 ? (near ? SEA : STEEL[1]) : h > .7 ? r[3] : r[2]); }      // rows of small lights
    else if (q < .86) { on(); b.rect(x + 8, y + 10, w - 16, w * .5, r[0]); for (let l = 0; l < w - 22; l++) { on(0, 0, 40); b.rect(x + 11 + l, N(y + 10 + w * .25 + Math.sin(l * .5 + i) * w * .12), 1, 2, r[4] ?? r[3]); } } }                                                             // a wave on a little screen
  for (let x = -20, i = 0; x < b.w; x += 90 + hash(i, 220 + near) * 120, i++) { const w = 90 + hash(i, 221) * 130, y0 = (near ? 196 : 36) + hash(i, 222) * 40, sag = 22 + hash(i, 223) * 34; for (let k = 0; k < 3; k++) for (let u = 0; u <= w; u++) { const t = u / w, y = y0 + k * 4 + Math.sin(t * Math.PI) * (sag + k * 5); on(0, -.5); b.rect(N(x + u), N(y), 1, 2, r[k === 1 ? 0 : 1]); b.rect(N(x + u), N(y), 1, 1, r[2]); } }
}
/** rows of pines, each tree its own @param {any} b @param {number[]} r */
function pines(b, r) {
  for (let y = 0; y < 262; y++) for (let x = 0; x < b.w; x++) b.erase(x, y);
  for (const [row, base, size] of [[0, 268, 84], [1, 300, 104]]) for (let x = -20, i = 0; x < b.w + 30; x += 20 + hash(i, row + 50) * 30, i++) {
    const h = size * (.62 + hash(i, row + 51) * .6), w = h * .24, top = base - h * .5 - 30; for (let t = 0; t < 7; t++) { const y0 = top + t * h / 8.5, ww = w * (.2 + t * .16); for (let j = 0; j < h / 6; j++) { const q = j / (h / 6), k = Math.max(1, ww * (.25 + q * .85)) + (q > .8 ? hash(t, i) * 3 : 0);
      for (let X = N(x - k); X < x + k; X++) { const l = X < x - k * .2; b.brush({ z: row ? .66 : .676, occ: 0, emis: 0, ztest: false, nx: l ? -.5 : .5, ny: j < 3 ? -.5 : .1 }); b.put(X, N(y0 + j), r[j < 2 && l ? 3 : row ? (l ? 2 : 1) : l ? 3 : 2]); } } }
    b.brush({ nx: 0, ny: 0 }); b.rect(N(x - 2), N(top + h * .8), 4, 80, r[0]); }
}
/** rocks, piers and ships on the water @param {any} far @param {any} mid @param {number[]} R */
function harbour(far, mid, R) {
  far.brush({ z: .93, occ: 0, emis: 0, ztest: false, nx: 0, ny: 0 });
  for (let i = 0; i < 9; i++) { const x = N(70 + i * far.w / 9 + hash(i, 60) * 60), y = 225, s = .7 + hash(i, 61) * .6; if (i % 3 === 1) { for (let k = 0; k < 26 * s; k++) { const h = N((1 - Math.abs(k / (13 * s) - 1)) * 22 * s + hash(k >> 1, i) * 4); far.rect(x + k, y - h, 1, h + 2, R[k > 14 * s ? 1 : 2]); } continue; }
    const w = N(40 * s); for (let j = 0; j < 7; j++) far.rect(x + j, y - 6 + j, w - j * 2, 1, j ? R[0] : R[2]); far.rect(x + N(w * .35), y - 6 - N(34 * s), 2, N(34 * s), R[0]); far.rect(x + N(w * .7), y - 6 - N(25 * s), 2, N(25 * s), R[0]);      // a ship under sail
    for (let j = 0; j < 26 * s; j++) { far.rect(x + N(w * .35) + 2, y - 4 - N(34 * s) + j, N(3 + Math.sin(j / (26 * s) * 3) * 9 * s), 1, R[j % 9 ? 4 : 3]); if (j < 17 * s) far.rect(x + N(w * .7) + 2, y - 3 - N(25 * s) + j, N(2 + Math.sin(j / (17 * s) * 3) * 7 * s), 1, R[3]); } }
  for (let x = 60, i = 0; x < mid.w; x += 210 + hash(i, 62) * 230, i++) {
    mid.brush({ z: .67, occ: 0, emis: 0, ztest: false }); if (i % 2) { for (let p = 0; p < 6; p++) { mid.brush({ nx: -.3, ny: 0 }); mid.rect(x + p * 26, 268 + (p % 3) * 3, 5, 90, R[1]); mid.rect(x + p * 26, 268 + (p % 3) * 3, 2, 90, R[2]); } mid.brush({ nx: 0, ny: -.6 }); mid.rect(x - 6, 276, 5 * 26 - 8, 5, R[2]); mid.rect(x - 6, 276, 5 * 26 - 8, 1, R[4]); }      // an old pier, its end gone
    else { const w = 60 + hash(i, 63) * 50; for (let k = 0; k < w; k++) { const u = k / w, h = N(Math.sin(u * Math.PI) ** .6 * (34 + hash(i, 64) * 26) * (.75 + .25 * Math.sin(u * 9 + i)) + hash(k >> 2, i) * 5); for (let j = 0; j < h + 60; j++) { const l = hash(N(k / 9 + j / 14), N(j / 11)) > .5; mid.brush({ nx: l ? -.5 : .4, ny: j < 4 ? -.7 : -.1 }); mid.put(x + k, 296 - h + j, R[j < 2 ? 4 : l ? 2 : 1]); } } mid.brush({ nx: 0, ny: 0 }); mid.rect(x - 8, 298, N(w) + 16, 2, R[4]); }
  }
}
/** an old fence beside the way, not over gaps or doors @param {any} b @param {any} def @param {number[]} r */
function fence(b, def, r) {
  for (const [a, z, y] of def.ground) for (let x = a + 30; x < z - 40; x += 26) { if (hash(x >> 8, y) > .42) continue; const l = 22 + N(hash(x, 70) * 5), t = hash(x, 71) > .8 ? 3 : 0; b.brush({ z: .56, occ: 0, emis: 0, ztest: true, nx: -.3, ny: 0 }); b.rect(x, y - l, 4, l, r[1]); b.rect(x, y - l, 1, l, r[3]); b.rect(x, y - l, 4, 1, r[3]); b.brush({ nx: 0, ny: -.5 }); if (hash(x, 72) > .18) { b.line(x, y - l + 6, x + 26, y - 18 + t, r[1], 2); b.line(x, y - l + 5, x + 26, y - 19 + t, r[2], 1); } if (hash(x, 73) > .3) b.rect(x, y - 9, 26, 2, r[1]); }
}
/** what grows on an edge and hangs from it @param {any} b @param {any} def @param {number[]} r @param {string} kind @param {boolean} room @param {any} s */
function growth(b, def, r, kind, room, s) {
  if (def.clean || (room && (def.theme === 'sky' || !s))) return; const hurt = (/** @type {number} */ x, /** @type {number} */ y) => [...(def.thorns ?? []), ...(def.glitches ?? [])].some((/** @type {number[]} */ t) => x > t[0] - 8 && x < t[1] + 8 && Math.abs(t[2] - y) < 20);
  /** @type {number[][]} */ const tops = []; const solid = (/** @type {number} */ x, /** @type {number} */ y) => x >= 0 && y >= 0 && x < s.w && y < s.h && s.solid[y * s.w + x];
  if (room) { for (let y = 8; y < s.h; y += 8) for (let x = 0; x < s.w; x += 8) if (solid(x, y) && !solid(x, y - 1)) tops.push([x, x + 8, y, 0]); } else { for (const g of def.ground) tops.push([g[0], g[1], g[2], 0]); for (const g of def.ledges) tops.push([g[0], g[1], g[2], 1]); }
  for (const [a, z, y, ledge] of tops) {
    const edge = (/** @type {number} */ x) => Math.min(x - a, z - x);
    if (kind === 'pipes') {
      b.brush({ z: .418, occ: 0, emis: 0, ztest: false, nx: 0, ny: -.3 });
      for (let x = a + 10; x < z - 8; x += 24) { b.rect(x, y + 6, 3, 3, r[3]); b.rect(x + 1, y + 8, 2, 1, r[1]); }
      if (!ledge && !room && z - a > 120) { b.rect(a + 4, y + 17, z - a - 8, 6, r[1]); b.rect(a + 4, y + 18, z - a - 8, 1, r[3]); for (let x = a + 40; x < z - 20; x += 88) { b.rect(x, y + 15, 7, 10, r[2]); b.rect(x, y + 15, 7, 1, r[4] ?? r[3]); } }
      if (ledge) for (const x of [a + 8, z - 11]) { b.rect(x, y + 14, 3, 11, r[1]); for (let k = 0; k < 8; k++) b.rect(x + (x < (a + z) / 2 ? k : -k), y + 22 - k, 3, 2, r[2]); }
      continue; }
    for (let x = a; x < z; x++) {                                      // a skin over the edge, its lower rim uneven
      const q = hash(x >> 1, y + 80), thick = kind === 'grass' ? 4 + q * 4 + Math.sin(x * .21 + y) * 2 : hash(x >> 5, y + 81) > .58 ? 2 + q * 4 : 0; b.brush({ z: .416, occ: 0, emis: 0, ztest: false, nx: 0, ny: -.45 });
      if (thick) for (let j = 0; j < thick; j++) if (solid(x, y + j)) b.put(x, y + j, r[j < 1 ? 4 : j < 2 ? 3 : j > thick - 2 ? 1 : 2] ?? r[r.length - 1]); }
    for (let x = a + 1, i = 0; x < z - 1; i++) {                       // blades in tufts, never where something hurts
      const g = hash(i, a + y); x += kind === 'grass' ? 3 + Math.floor(g * 8) : 14 + Math.floor(g * 60); if (x > z - 3 || hurt(x, y)) continue; const n = 2 + Math.floor(hash(x, 82) * 3); b.brush({ z: .46, occ: 0, emis: 0, ztest: false, nx: 0, ny: -.4 });
      for (let k = 0; k < n; k++) { const h = 2 + Math.floor(hash(x + k, 83) * (kind === 'grass' ? 6 : 5)), d = k - (n >> 1); for (let j = 0; j < h; j++) if (!solid(x + k * 2, y - 1 - j)) b.put(x + k * 2 + (j > h * .6 ? Math.sign(d) : 0), y - 1 - j, r[Math.min(r.length - 1, 1 + N(j / h * 2.4))]); } }
    for (let x = a + 3, i = 0; x < z; x += 18 + hash(i, a + 84) * (ledge ? 22 : 70), i++) if (room ? hash(a, y + 85) > .86 : hash(i, a + 85) > .35 || edge(x) < 10) {      // strands that hang
      const l = ledge ? 16 + hash(i, 86) * 18 : 9 + hash(i, 87) * 18; for (let j = ledge ? 13 : 4; j < l; j++) { const X = N(x + Math.sin(j * .35 + i) * 1.4); if (X < a || X >= z) continue; b.brush({ z: .415, occ: 0, emis: 0, ztest: false, nx: -.2, ny: 0 }); b.put(X, y + j, r[1]); if (j % 4 === i % 4) b.rect(X - 1 + (j & 4 ? 1 : -1), y + j, 2, 2, r[2]); } }
  }
}

const star = makeStyle({ z: .955, occ: 0, emis: 110, emisGI: 0, outline: null, shade: 'flat' }), bird = makeStyle({ z: .8, occ: 0, emis: 30, emisGI: 0, outline: null, shade: 'flat' });
/** @param {any} sim @param {any} def */
export function createLooks(sim, def) {
  const L = LOOK[def.id] ?? (def.room ? { motes: def.theme === 'cave' ? CYAN : GOLD } : {}), cam = sim.cam;
  const feet = /** @type {Record<number, number>} */ ({}), moon = AREA_MOON[def.id];
  /** where a beam lands: the highest ground it touches @param {number} i @param {number} x @param {number} w @param {number} lean */
  const foot = (i, x, w, lean) => feet[i] ??= Math.min(322, ...[...def.ground, ...def.ledges].filter((/** @type {number[]} */ g) => g[1] > Math.min(x, x + lean) && g[0] < Math.max(x + w, x + lean + w * 1.7)).map((/** @type {number[]} */ g) => g[2]));
  return {
    /** behind everything @param {any} b */
    back(b) {
      const t = sim.t, X = cam.x; if (L.stars) { b.style(star); for (let i = 0; i < 14; i++) { const on = Math.sin(t * (.7 + hash(i, 90)) + i * 2) > .55; if (on) { const x = N(X + hash(i, 91) * W), y = N(10 + hash(i, 92) * 130); b.rect(x, y, 2, 2, WHITE); b.rect(x - 2, y, 6, 1, STEEL[3]); b.rect(x, y - 2, 1, 6, STEEL[3]); } } }
      if (moon) { b.style(bird); const mx = X + moon[0] - X * .1875; if (mx > X - 60 && mx < X + W + 60) for (let i = 0; i < 26; i++) { const y = 226 + i * 4, w = N((6 + i * 1.5) * (.5 + .5 * Math.sin(t * 1.7 + i * 1.9))); if (w > 2) b.rect(N(mx - w / 2 + Math.sin(t + i * 2.3) * (2 + i * .4)), y, w, 1, i % 3 ? STEEL[3] : WHITE); } }      // the moon lies on the water
      if (L.gulls) { b.style(bird); for (let i = 0; i < 5; i++) { const u = ((t * (14 + i * 2) + i * 170) % 800) - 80, x = N(X + u), y = N(70 + i * 17 + Math.sin(t * .8 + i * 2) * 8), f = Math.floor(t * 5 + i) % 4 < 2 ? 1 : -1; b.rect(x, y, 3, 2, WHITE); for (const s of [-1, 1]) { b.rect(x + (s > 0 ? 3 : -3), y - f, 3, 1, WHITE); b.rect(x + (s > 0 ? 6 : -6), y - f * 2, 3, 1, ASH[2]); } } }
    },
    /** in the air and close to the camera @param {any} fx */
    front(fx) {
      const t = sim.t, X = cam.x, Y = cam.y;
      if (L.beams && !(sim.def?.id === "games" && sim.v?.on)) { const [c, a, lean] = L.beams; for (let i = Math.floor(X / 260) - 1; i < (X + W) / 260 + 1; i++) { if (hash(i, 95) > .62) continue; const x = i * 260 + hash(i, 96) * 90, w = 26 + hash(i, 97) * 44, f = foot(i, x, w, lean), k = a * (.75 + .25 * Math.sin(t * .5 + i * 2)); for (const [q, m] of [[1, 1], [.55, .8]]) { const d = w * (1 - q) / 2; fx.poly([x + d, 0, x + w - d, 0, x + w + (w * .7 + lean - d * .6) * f / 322 - d, f, x + d + (lean + d * .6) * f / 322, f], c, k * m, 4); } } }
      if (L.mist) for (let i = 0; i < 7; i++) { const u = ((i * 163 + t * (5 + i % 3 * 3) - X * .3) % 1000 + 1000) % 1000 - 200, w = 190 + hash(i, 98) * 150, y = 284 + (i * 13) % 26; for (let k = 0; k < 12; k++) { const q = Math.sin((k + .5) / 12 * Math.PI), l = w * (.35 + .65 * q) * (.8 + hash(k, i) * .3); fx.rect(N(X + u + (w - l) / 2 + Math.sin(t * .4 + k * .8 + i) * 9), y + k * 2, N(l), 2, L.mist, .03 + q * .028); } }
      if (L.motes) for (let i = 0; i < 16; i++) { const x = ((hash(i, 99) * 700 + t * (4 + hash(i, 100) * 7) - X * .9) % 700 + 700) % 700 - 30, y = 60 + hash(i, 101) * 250 + Math.sin(t * .7 + i * 1.7) * 9, a = .25 + .35 * Math.sin(t * 1.3 + i * 2.1); if (a > .12) fx.rect(N(X + x), N(Y + y), i % 3 ? 1 : 2, i % 3 ? 1 : 2, L.motes, a); }
      if (L.boughs) { const C = L.boughs, p = X * 1.28;                   // boughs close to the camera, every leaf its own, all in one wind
        for (let i = Math.floor(p / 250) - 1; i < (p + W) / 250 + 1; i++) { if (hash(i, 230) > .66) continue; const x0 = i * 250 + hash(i, 231) * 70 - p, w = 120 + hash(i, 232) * 120, dir = hash(i, 233) > .5 ? 1 : -1, dep = 16 + hash(i, 234) * 24, n = N(w / 5);
          for (let k = 0; k < n; k++) { const u = k / n, bx = x0 + (dir > 0 ? u : 1 - u) * w, by = -6 + Math.sin(u * 2.5) * dep, sw = Math.sin(t * 1.1 + i + u * 2.4) * (1 + u * 2.5); fx.rect(N(X + bx + sw), N(Y + by), 7, u < .5 ? 3 : 2, C[0], 1);
            for (let l = 0; l < 4; l++) { const h = hash(k * 7 + l, i + 235), a = (l - 1.5) * 4 + h * 5, d = (h * 17 - 5) * (1.2 - u * .5), s2 = sw + Math.sin(t * 2.1 + k + l) * .9, x = N(X + bx + a + s2), y = N(Y + by + d), c = l === 0 ? 1 : h > .78 ? 2 : h > .4 ? 1 : 0; fx.rect(x - 3, y - 1, 7, 3, C[c], 1); fx.rect(x - 1, y - 2, 4, 5, C[c], 1); if (c && d > 1) fx.rect(x - 2, y + 1, 4, 1, C[Math.min(3, c + 1)], 1); } } } }
      if (!L.near || sim.cine) return;                                 // nearer than the road: it slides by faster, always below his feet
      const p = X * 1.35; if (L.near === 'pipes') { fx.rect(X, 351, W, 9, INK, 1); fx.rect(X, 351, W, 1, R_DARK[2], 1); for (let i = Math.floor(p / 96) - 1; i < (p + W) / 96 + 1; i++) { const x = N(X + i * 96 - p); fx.rect(x, 347, 11, 13, INK, 1); fx.rect(x, 347, 11, 1, R_DARK[3], 1); if (hash(i, 102) > .6) { fx.rect(x + 40, 340, 5, 20, INK, 1); fx.rect(x + 34, 338, 17, 3, INK, 1); fx.rect(x + 34, 338, 17, 1, R_DARK[3], 1); } } return; }
      for (let i = Math.floor(p / 5) - 2; i < (p + W) / 5 + 2; i++) { const clump = Math.sin(i * .09) + Math.sin(i * .037 + 2); if (clump < -.1) continue; const h = N(5 + clump * 8 + hash(i, 103) * 12), x = N(X + i * 5 - p), s = Math.sin(t * 1.3 + i * .12) * 2.2; for (let j = 0; j < h; j += 3) { const u = j / h; fx.rect(N(x + s * u * u * 2 + (hash(i, 104) - .5) * 9 * u * u), 360 - j - 3, u > .7 ? 1 : u > .35 ? 2 : 3, 3, INK, 1); } }
    },
  };
}
void TAU; void H; void OCHRE; void SEA; void HAIR;

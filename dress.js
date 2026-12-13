// @ts-check
// What the hidden world looks like: doors, giant flowers, secret walls, the moves on their stones, and the small things in every room.
import { ST, R_DARK, PALE, OCHRE, ROSE, STEEL, ASH, GOLD, WHITE, CYAN, SEA, INK, MAG, TOP, hash, H } from './kit.js';
import { hexToLinear } from './engine/pixelcore.js';
const GREEN = [0x2a6c6c, 0x3a8c88, 0x52b4a8];
/** @param {any} sim @param {any} def @param {(x: number) => number} floorAt */
export function createDress(sim, def, floorAt) {
  const R = def.room, /** @type {{ x: number, y: number, k: number, s: number }[]} */ bits = [], open = (def.flowers ?? []).map(() => 0), top = R ? sim.ramp('top') : [], stems = (def.flowers ?? []).map((/** @type {number[]} */ [x, y]) => { if (!R) return floorAt(x); let ty = y >> 4; while (ty < R.h && !def.solid[ty * R.w + (x >> 4)]) ty++; return Math.min(ty * 16, def.height); });
  // small things: on floors (k 0–1) and under ceilings (k 2)
  if (R) for (let y = 1; y < R.h; y++) for (let x = 1; x < R.w - 1; x++) {
    const at = (/** @type {number} */ a, /** @type {number} */ b) => def.solid[b * R.w + a], q = hash(x * 3 + 1, y * 7 + 2); if (def.ladders.some((/** @type {number[]} */ l) => Math.abs(l[0] - x * 16) < 24)) continue;
    const near = Object.values(R.doors).some((/** @type {any} */ d) => Math.abs(d[0] - x) < 2 && d[1] === y) || (R.thorns ?? []).some((/** @type {number[]} */ t) => x >= t[0] - 1 && x <= t[1] && t[2] === y);
    if (at(x, y) && !at(x, y - 1) && !near && q < .3) bits.push({ x: x * 16 + 3 + Math.floor(q * 30), y: y * 16, k: q < .13 ? 0 : 1, s: hash(y, x) });
    if (!at(x, y) && at(x, y - 1) && q > .62 && !R.open) bits.push({ x: x * 16 + Math.floor(hash(x, y) * 12), y: y * 16, k: 2, s: hash(x, y + 3) });
  }
  const seen = (/** @type {number} */ x, /** @type {number} */ y, m = 40) => x > sim.cam.x - m && x < sim.cam.x + 640 + m && y > sim.cam.y - m && y < sim.cam.y + H + m * 2;
  const light = (/** @type {any} */ r, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ c, i = .3, rad = 50) => r.addLight({ x, y, color: hexToLinear(c), intensity: i, radius: rad, kind: 'point', soft: true });
  /** @param {any} b @param {any} o @param {any} r */
  function bit(b, o, r) {
    const { x, y, k, s } = o, t = def.theme, n = Math.floor(s * 10);
    if (k === 2) {
      b.style(ST.solid);
      if (t === 'cave' || t === 'cold') { const c = t === 'cave' ? [SEA, CYAN] : [STEEL[1], STEEL[3]]; for (let i = 0; i < 4; i++) b.rect(x + i, y, 8 - i * 2, 4 + i * (2 + n % 3), i % 2 ? c[1] : c[0]); }
      else if (t === 'iron' || t === 'brick') { b.rect(x, y, 2, 10 + n * 2, STEEL[0]); for (let i = 2; i < 10 + n * 2; i += 4) b.rect(x - 1, y + i, 4, 2, STEEL[1]); }
      else if (t === 'loft') { b.rect(x, y, 2, 12 + n, PALE[0]); b.rect(x - 2, y + 12 + n, 6, 7, OCHRE[1]); b.rect(x - 2, y + 12 + n, 6, 2, OCHRE[2]); }
      else { const w = Math.sin(sim.t * 1.3 + x) > .3 ? 1 : 0; for (let i = 0; i < 3 + n % 4; i++) b.rect(x + (i % 2) * 2 + (i > 2 ? w : 0), y + i * 6, 2, 7, i % 2 ? R_DARK[4] : R_DARK[3]); }
      return;
    }
    b.style(ST.solid);
    if (t === 'cave') { const h = 8 + n; b.style(k ? ST.solid : ST.prop); b.rect(x, y - h, 4, h, SEA); b.rect(x + 1, y - h - 2, 2, h, CYAN); b.rect(x + 5, y - h + 4, 3, h - 4, SEA); if (!k && seen(x, y)) light(r, x + 2, y - 8, CYAN, .18, 34); }
    else if (t === 'brick') { if (k) { b.rect(x, y - 9, 8, 9, OCHRE[0]); b.rect(x, y - 7, 8, 1, STEEL[1]); b.rect(x, y - 3, 8, 1, STEEL[1]); } else { b.rect(x, y - 8, 5, 8, ROSE[1]); b.rect(x + 1, y - 10, 3, 2, ROSE[2]); } }
    else if (t === 'iron') { b.rect(x, y - 5, 12, 5, STEEL[0]); b.rect(x, y - 5, 12, 1, STEEL[2]); b.rect(x + 3, y - 9, 3, 4, OCHRE[1]); }
    else if (t === 'cold') { b.rect(x, y - 4, 10, 4, ASH[1]); b.rect(x + 2, y - 7, 6, 3, ASH[2]); }
    else if (t === 'loft') { for (let i = 0; i < 7; i++) b.rect(x + i * 2, y - 3 - Math.floor(hash(i, n) * 6), 1, 9, OCHRE[i % 2 + 1]); }
    else if (t === 'sky') { b.rect(x, y - 4, 11, 4, WHITE); b.rect(x + 2, y - 7, 6, 3, WHITE); }
    else if (t === 'garden') { const c = [ROSE[2], GOLD, CYAN][n % 3], h = 6 + n, w = Math.sin(sim.t * 1.6 + x * .05) > .2 ? 1 : 0; b.rect(x, y - h, 1, h, GREEN[1]); b.rect(x - 2 + w, y - h - 2, 5, 2, c); b.rect(x - 1 + w, y - h - 3, 3, 4, c); b.rect(x + w, y - h - 2, 1, 1, WHITE); for (let i = 0; i < 4; i++) b.rect(x - 6 + i * 4, y - 2 - (i * 3 + n) % 5, 1, 6, GREEN[i % 3]); }
    else if (k) { b.rect(x + 2, y - 5, 2, 5, PALE[2]); b.rect(x, y - 7, 6, 3, ROSE[1]); b.rect(x + 1, y - 8, 4, 1, ROSE[2]); } else { b.rect(x, y - 3, 9, 3, R_DARK[3]); b.rect(x + 1, y - 5, 5, 2, R_DARK[4]); }
  }
  /** a door; one that is shut from the other side has a bar across it @param {any} b @param {any} r @param {any} d */
  function door(b, r, d) {
    const x = d.x, y = d.y, shut = sim.locked(d); b.style(ST.solid);
    if (d.sky) { for (let i = 0; i < 5; i++) { b.style(ST.glow); b.rect(x - 8 + (i % 2) * 3, y - 18 - i * 14 - Math.floor(sim.t * 8) % 14, 12, 2, WHITE); } return; }
    if (d.label?.includes('well')) { if (Math.floor(sim.t * 2) % 2) { b.style(ST.glow); b.rect(x - 1, y - 30, 3, 3, GOLD); } return; }
    b.rect(x - 14, y - 36, 28, 36, R_DARK[4]); b.rect(x - 12, y - 38, 24, 3, PALE[0]); b.rect(x - 14, y - 36, 2, 36, PALE[0]); b.rect(x + 12, y - 36, 2, 36, PALE[0]); b.rect(x - 11, y - 33, 22, 33, INK);
    if (shut) { for (let i = 0; i < 3; i++) b.rect(x - 14, y - 29 + i * 10, 28, 4, OCHRE[1]); } else { b.style(ST.prop); for (let i = 0; i < 4; i++) b.rect(x - 8 + i, y - 4 - i * 5, 16 - i * 2, 2, R_DARK[2 + (i % 2)]); if (seen(x, y)) light(r, x, y - 18, GOLD, .16, 40); }
  }
  /** @param {any} b @param {any} r @param {number} i @param {any} A */
  function flower(b, r, i, A) {
    const [x, y] = def.flowers[i], can = sim.moves.pull === i || (sim.moves.near() === i && !sim.moves.mute), o = open[i] += ((can ? 1 : .25) - open[i]) * .16, sway = Math.round(Math.sin(sim.t * 1.1 + i) * 2), X = x + (sim.moves.pull === i ? Math.round((A.x - x) * .06) : sway), foot = stems[i]; if (!seen(x, y, 90)) return;
    b.style(ST.solid); for (let q = y; q < foot; q += 4) { const u = (q - y) / Math.max(1, foot - y), dx = Math.round((X - x) * (1 - u) + Math.sin(u * 5 + i) * 4 * u * (1 - u) * 3); b.rect(x + dx - 2, q, 5, 4, GREEN[0]); b.rect(x + dx - 2, q, 2, 4, GREEN[1]); }
    for (const [u, d] of [[.45, 1], [.7, -1]]) { const q = y + (foot - y) * u; for (let k = 0; k < 12; k++) b.rect(x + d * (3 + k * 2) - (d < 0 ? 2 : 0), Math.round(q - Math.sin(k / 11 * Math.PI) * 7), 3, 4 - (k > 8 ? 2 : 0), GREEN[k % 3 ? 1 : 2]); }
    const d = 6 + o * 13, rad = 7 + Math.round(o * 3); for (let p = 0; p < 10; p++) { const a = p / 10 * Math.PI * 2 + .3; b.circle(Math.round(X + Math.cos(a) * d), Math.round(y + Math.sin(a) * d * .8), rad, ROSE[p % 2 ? 1 : 2]); }
    for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2 + .6; b.circle(Math.round(X + Math.cos(a) * d * .5), Math.round(y + Math.sin(a) * d * .4), rad - 3, ROSE[3]); }
    b.style(ST.prop); b.circle(X, y, 6, OCHRE[2]); b.circle(X, y, 3, GOLD); if (can) { light(r, X, y, 0xf0a8b0, .5, 80); b.style(ST.glow); for (let p = 0; p < 6; p++) { const a = sim.t * 2 + p; b.rect(Math.round(X + Math.cos(a) * (d + 14)), Math.round(y + Math.sin(a) * (d + 8)), 2, 2, GOLD); } }
  }
  return {
    /** behind the people @param {any} r @param {any} A @param {any} RUN */
    draw(r, A, RUN) {
      const b = r.batch;
      (def.veils ?? []).forEach((/** @type {number[]} */ [x, y, w, h], /** @type {number} */ i) => { if (!seen(x, y, 200)) return; b.style(ST.solid); if (RUN.ways.has(`${def.id}:veil`)) { b.rect(x, y, w, h, R_DARK[1]); b.rect(x, y + h - 2, w, 2, top[3]); for (let q = 0; q < w; q += 4) { b.rect(x + q, y, 4, 2 + Math.floor(hash(q, x) * 6), R_DARK[3]); } } else if (!i) for (const e of [x, x + w - 1]) for (let q = 0; q < 4; q++) b.rect(e + (q % 2) * 2 - 1, y + h - 30 + q * 5, 2, 5, R_DARK[1]); });      // shut: a thin crack at its mouth
      if (def.theme === 'sky') for (const [x, y, w, h] of R.rock) { if (!seen(x * 16 + w * 8, y * 16, w * 8 + 30)) continue; b.style(ST.back); for (let i = 0; i <= w * 2; i++) { const s = hash(i, x), X = x * 16 + i * 8; b.circle(X, y * 16 + h * 10 + Math.round(s * 6), 8 + Math.floor(s * 7), i % 3 ? ASH[2] : STEEL[3]); } b.style(ST.floor); for (let j = 0; j < h; j++) for (let i = 0; i <= w * 2; i++) { const s = hash(i, y + j); b.circle(x * 16 + i * 8, y * 16 + 10 + j * 14 + Math.round(s * 3), 7 + Math.floor(s * 3), (i + j) % 4 === 3 ? STEEL[3] : WHITE); } b.rect(x * 16, y * 16, w * 16, 3, WHITE); }
      for (const o of bits) if (seen(o.x, o.y) && !sim.hidden(o.x, o.k === 2 ? o.y + 1 : o.y)) bit(b, o, r);
      for (const d of sim.doors) if (!d.edge && seen(d.x, d.y) && sim.canGo(d)) door(b, r, d);
      for (const d of sim.doors) if (d.edge && sim.locked(d) && seen(d.x, d.y)) { b.style(ST.solid); const x = d.edge < 0 ? 6 : def.width - 14; for (let q = 0; q < 5; q++) b.rect(x - 2, d.y - 92 + q * 19, 14, 5, OCHRE[1]); b.rect(x + 2, d.y - 96, 5, 96, OCHRE[0]); }
      (def.flowers ?? []).forEach((/** @type {any} */ _f, /** @type {number} */ i) => flower(b, r, i, A));
      const q = def.power; if (q && !RUN.powers.has(q[0]) && seen(q[1], q[2])) { const x = q[1], y = q[2], k = y - 24 + Math.round(Math.sin(sim.t * 2) * 3); if (R) { b.style(ST.solid); b.rect(x - 14, y - 6, 28, 6, ASH[1]); b.rect(x - 10, y - 10, 20, 4, ASH[2]); } b.style(ST.glow);
        if (q[0] === 'flute') { b.rect(x - 10, k + 2, 21, 4, OCHRE[2]); b.rect(x - 10, k + 2, 21, 1, OCHRE[3]); for (let i = 0; i < 4; i++) b.rect(x - 4 + i * 4, k + 3, 1, 2, INK); } else if (q[0] === 'grip') { for (let i = 0; i < 3; i++) b.rect(x - 6 + i * 5, k - 6 + i * 2, 3, 12, WHITE); } else if (q[0] === 'dash') { for (let i = 0; i < 3; i++) b.poly([x - 9 + i * 7, k - 6, x - 3 + i * 7, k, x - 9 + i * 7, k + 6], CYAN); } else for (const s of [-1, 1]) for (let i = 0; i < 4; i++) b.rect(x + s * (3 + i * 3) - 1, k - 6 + i * 2, 3, 9 - i * 2, WHITE);
        light(r, x, k, q[0] === 'dash' ? CYAN : GOLD, .5, 70); }
      if (R?.ducks) for (let i = 0; i < 14; i++) { const x = 130 + i * 31, y = i > 4 && i < 9 ? 0 : 1, X = y ? x : x, f = R.rock.find((/** @type {number[]} */ t) => X >= t[0] * 16 && X < (t[0] + t[2]) * 16), Y = (f ? f[1] * 16 : 304) - (Math.floor(sim.t * 3 + i * .7) % 5 === 0 ? 2 : 0); b.style(ST.solid); b.rect(X - 7, Y - 8, 14, 8, i === 6 ? WHITE : GOLD); b.rect(X + 2, Y - 14, 7, 7, i === 6 ? WHITE : GOLD); b.rect(X + 9, Y - 11, 3, 2, OCHRE[2]); b.rect(X + 6, Y - 13, 1, 2, INK); }
      if (R?.crow) { b.style(ST.solid); for (let i = 0; i < 26; i++) b.rect(262 + i * 4, 236 - Math.floor(hash(i, 2) * 8), 3, 6, [STEEL[2], GOLD, OCHRE[2], STEEL[3]][i % 4]); const y = 218 - (Math.floor(sim.t) % 4 === 0 ? 2 : 0); b.rect(322, y, 13, 9, WHITE); b.rect(331, y - 6, 8, 8, WHITE); b.rect(339, y - 3, 4, 2, OCHRE[2]); b.rect(335, y - 4, 1, 1, INK); b.rect(316, y + 1, 7, 4, ASH[2]); b.rect(327, y + 9, 1, 4, OCHRE[1]); b.rect(331, y + 9, 1, 4, OCHRE[1]); }
      for (const g of sim.ghost) { b.style(ST.back); const c = sim.moves.pull >= 0 || sim.moves.flung > 0 ? ROSE[2] : CYAN; if (g[2] > .08) { b.rect(g[0] - 4, g[1] - 22, 8, 8, c); b.rect(g[0] - 3, g[1] - 14, 6, 12, c); } }
    },
    /** in front of him: the flute at his mouth, its notes, the vine that holds him @param {any} r @param {any} A */
    over(r, A) {
      const b = r.batch, m = sim.moves; if (m.pull >= 0) { const [x, y] = def.flowers[m.pull], n = 14; b.style(ST.solid); for (let i = 0; i <= n; i++) { const u = i / n; b.rect(Math.round(x + (A.x - x) * u) - 1, Math.round(y + (A.y - 12 - y) * u + Math.sin(u * Math.PI) * 6), 4, 3, GREEN[i % 2 + 1]); } }
      if (sim.tune > 0) { const f = A.facing; b.style(ST.prop); b.rect(Math.round(A.x) + (f > 0 ? 3 : -12), Math.round(A.y) - 17, 10, 2, OCHRE[3]); b.style(ST.glow); for (let i = 0; i < 4; i++) { const u = (sim.t * 1.4 + i * .27) % 1, x = Math.round(A.x + f * (10 + u * 26) + Math.sin(u * 8 + i) * 3), y = Math.round(A.y - 22 - u * 26); b.rect(x, y, 3, 2, [GOLD, CYAN, WHITE][i % 3]); b.rect(x + 2, y - 6, 1, 7, [GOLD, CYAN, WHITE][i % 3]); } }
      void MAG; void TOP;
    },
  };
}

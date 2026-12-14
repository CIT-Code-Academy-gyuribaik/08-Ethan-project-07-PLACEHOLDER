// @ts-check
// The parts of the parkour places (areas/roofs.js, valley.js, folders.js), all made for the flute:
//   def.tiles   [x, y, w]            shake under his feet, fall, and come back
//   def.float   { flower: [dx, dy, seconds] }   a giant flower that drifts
//   def.vines   [x, y]               thorns that hang from the sky down to y
//   def.swaps   [x, y, w, h, colour] pink (0) and blue (1): only one colour is there, and every Q changes which
import { ST, hash, MAG, CYAN, WHITE, INK, PLUM, SEA, GOLD, SCARF, OCHRE, STEEL } from './kit.js';
const HOLD = .42, GONE = 2.4, GREEN = [0x1c3c34, 0x2c6450, 0x58a078];
/** @param {any} sim @param {any} def */
export function createParkour(sim, def) {
  const tiles = (def.tiles ?? []).map((/** @type {number[]} */ [x, y, w]) => ({ x, y, w, t: 0, s: 'there', body: sim.world.addSolid(x, y, w, 6, { oneWay: true }) })), swaps = (def.swaps ?? []).map((/** @type {number[]} */ [x, y, w, h, c]) => ({ x, y, w, h, c, /** @type {any} */ body: null })), base = def.base ??= (def.flowers ?? []).map((/** @type {number[]} */ f) => f.slice(0, 2));
  // what the autopilot goes through, from left to right
  const path = [...def.ground.map((/** @type {any[]} */ [a, b, y]) => ({ a, b, y })), ...def.ledges.map((/** @type {any[]} */ [a, b, y]) => ({ a, b, y })), ...tiles.map((/** @type {any} */ q) => ({ a: q.x, b: q.x + q.w, y: q.y })), ...swaps.filter((/** @type {any} */ q) => q.h < 20).map((/** @type {any} */ q) => ({ a: q.x, b: q.x + q.w, y: q.y, q })), ...base.map((/** @type {number[]} */ [x, y], /** @type {number} */ f) => ({ a: x, b: x, y, f }))].sort((p, q) => p.a - q.a);
  let n = 0, air = 0;
  const K = {
    colour: 0, flash: 0,
    set() { for (const q of swaps) if (q.c === K.colour && !q.body) q.body = sim.world.addSolid(q.x, q.y, q.w, q.h, q.h < 20 ? { oneWay: true } : undefined); else if (q.c !== K.colour && q.body) { sim.world.removeSolid(q.body); q.body = null; } },
    flip() { K.colour ^= 1; K.flash = 1; K.set(); sim.sound('ui_select', { pitch: K.colour ? 1.3 : .9 }); },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      const m = sim.moves; if (A.grounded) { const i = path.findIndex((q) => q.f === undefined && A.x > q.a - 7 && A.x < q.b + 7 && Math.abs(q.y - A.y) < 4); if (i >= 0) n = i; air = 0; } else air++; if (sim.sprung && sim.tick - sim.sprung.t < 4) { const i = path.findIndex((q) => q.f === undefined && sim.sprung.x >= q.a && sim.sprung.x <= q.b); if (i >= 0) n = i; }
      const own = path[n], to = path[Math.min(n + 1, path.length - 1)]; let x = to.f === undefined ? Math.max(to.a + 10, Math.min(to.b - 8, A.x + 30)) : def.flowers[to.f][0], jump = false; if (to === own) x = def.width + 50;
      if (m.pull >= 0) { if (path[n + 1]?.f === m.pull) n++; const q = path[n + 1]; x = q ? (q.f === undefined ? q.a + 12 : def.flowers[q.f][0]) : def.width; }
      else if (A.grounded) { const d = own.b - A.x, up = to.y < own.y - 50 && to.f === undefined; jump = d < 9 && !up; if (to.a - own.b < 12 && to.y < own.y - 4 && !up) jump = d < 26; for (const [a, , y] of def.thorns) if (a - A.x > 0 && a - A.x < 18 && Math.abs(y - A.y) < 20) sim.hop = 20;
        if (to.f !== undefined && d < 14) { jump = m.near() !== to.f; if (!jump) m.play(); } }
      else { if (to.f !== undefined && m.near() === to.f && m.flung < 3 && sim.ctl.vy > -150) m.play(); if (to.q && !to.q.body && air > 5 && m.near() < 0 && m.flung < 3) m.play(); }
      if (A.grounded && m.near() < 0 && sim.tick % 20 === 0 && swaps.some((/** @type {any} */ q) => q.h > 20 && q.body && q.x - A.x > 0 && q.x - A.x < 24)) m.play();
      if (jump) sim.hop = 24; p.set('right', x > A.x + 3); p.set('left', x < A.x - 5); if (sim.hop > 0) sim.hop--; p.set('jump', sim.hop > 0); p.update(); return true;
    },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      K.flash = Math.max(0, K.flash - dt * 4); for (const [i, [dx, dy, s]] of Object.entries(def.float ?? {})) { const f = def.flowers[i], [x, y] = base[i], a = sim.t / s * Math.PI * 2 + +i * 1.3; f[0] = x + Math.sin(a) * dx; f[1] = y + Math.sin(a * (dx ? 2 : 1)) * dy; }
      for (const q of tiles) {
        if (q.s === 'there') { if (A.grounded && A.x > q.x - 6 && A.x < q.x + q.w + 6 && Math.abs(A.y - q.y) < 2) { q.s = 'shakes'; q.t = 0; sim.sound('land', { pitch: 1.3 }); } }
        else if ((q.t += dt) > HOLD && q.s === 'shakes') { q.s = 'falls'; q.t = 0; sim.world.removeSolid(q.body); q.body = null; sim.sound('whoosh', { pitch: .6 }); }
        else if (q.s === 'falls' && q.t > GONE) { q.s = 'there'; q.t = 0; q.body = sim.world.addSolid(q.x, q.y, q.w, 6, { oneWay: true }); }
      }
      if (!sim.frozen) for (const [x, y] of def.vines ?? []) if (Math.abs(A.x - x) < 9 && A.y - 22 < y) sim.die('thorns');
    },
    /** @param {any} b */
    draw(b) {
      const X = sim.cam.x, t = sim.t, on = (/** @type {number} */ x, w = 40) => x > X - w && x < X + 640 + w, R = Math.round;
      for (const q of tiles) if (on(q.x, 80)) {                        // a short row of red roof tiles on two boards
        const u = q.s === 'falls' ? q.t : 0; if (u > 1 && u < GONE - .5) continue; const back = u >= GONE - .5, y = R(q.y + (back ? 0 : u * u * 340)), x = q.x + (q.s === 'shakes' ? Math.floor(sim.tick / 2) % 3 - 1 : 0); b.style(ST.solid); if (back && sim.tick % 8 < 4) continue;
        b.rect(x + 4, y + 8, q.w - 8, 3, OCHRE[0]); for (let i = 0, k = 0; i < q.w; i += 10, k++) { const w = Math.min(10, q.w - i); b.rect(x + i, y, w, 7, SCARF[k % 2]); b.rect(x + i, y, w, 2, SCARF[2]); b.rect(x + i + 1, y + 7, w - 2, 2, SCARF[0]); b.rect(x + i + w - 1, y + 1, 1, 7, INK); } }
      for (const q of swaps) if (on(q.x, 90)) {
        const c = q.c ? CYAN : MAG, d = q.c ? SEA : PLUM, h = Math.min(q.h, 360);
        if (q.body) { b.style(ST.solid); b.rect(q.x, q.y, q.w, h < 20 ? 14 : h, d); b.style(ST.glow); b.rect(q.x, q.y, q.w, 3, c); if (h < 20) { b.rect(q.x, q.y + 12, q.w, 2, c); for (let i = 8; i < q.w - 6; i += 12) b.rect(q.x + i, q.y + 6, 5, 3, c); } else { b.rect(q.x, q.y, 2, h, c); b.rect(q.x + q.w - 2, q.y, 2, h, c); for (let j = R(t * 30) % 18; j < h - 6; j += 18) b.rect(q.x + 4, q.y + j, q.w - 8, 5, c); } if (K.flash > .5) b.rect(q.x, q.y, q.w, Math.min(h, 14), WHITE); }
        else { b.style(ST.back); for (let i = 0; i < q.w; i += 8) { b.rect(q.x + i, q.y, 4, 1, c); if (h < 20) b.rect(q.x + i, q.y + 13, 4, 1, c); } for (let j = 0; j < (h < 20 ? 14 : h); j += 8) { b.rect(q.x, q.y + j, 1, 4, c); b.rect(q.x + q.w - 1, q.y + j, 1, 4, c); } } }
      for (const [x, y] of def.vines ?? []) if (on(x)) { b.style(ST.solid); for (let j = 0, k = 0; j < y - 4; j += 5, k++) { const s = R(Math.sin(j * .07 + x) * 3 + Math.sin(t * 1.2 + j * .03) * j * .012); b.rect(x - 2 + s, j, 5, 6, GREEN[1]); b.rect(x - 2 + s, j, 2, 6, GREEN[2]); if (k % 2) { b.rect(x + (k % 4 === 1 ? 3 : -6) + s, j + 1, 4, 2, 0xff8a58); } if (hash(k, x) > .7) b.rect(x - 8 + s, j + 2, 6, 3, GREEN[2]); } const s = R(Math.sin(y * .07 + x) * 3); b.rect(x - 4 + s, y - 8, 9, 8, 0xff5a3c); b.rect(x - 2 + s, y - 2, 5, 5, 0xff8a58); b.rect(x - 1 + s, y - 6, 2, 2, GOLD); }
      void STEEL;
    },
  };
  K.set(); if (swaps.length) { const f = sim.moves.on; sim.moves.on = (/** @type {string} */ k) => { f(k); if (k === 'tune' || k === 'pull') K.flip(); }; } return K;
}

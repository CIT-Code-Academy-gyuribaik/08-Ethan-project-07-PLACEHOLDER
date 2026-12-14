// @ts-check
// Two bosses that are not beaten by jumping on their heads.
//   giant   walks after him; wherever HE stands an icicle comes loose: lead the giant under it. Leaps over him, rolls snowballs
//   dragon  drops fire, then lands on his side and burns the floor: run to the far tower and shoot the ballista
// Same face to the rest of the game as boss.js: on, won, met, hp, start, reset, update, bot, draw, hud, words.
import { hash, WHITE, INK, GOLD, STEEL, ASH, SCARF, R_DARK, TOP, OCHRE, PALE, ST, TAU } from './kit.js';

const hudOf = (/** @type {any} */ B, /** @type {number} */ max) => (/** @type {any} */ ui, /** @type {any} */ u) => { if (!B.on) return; u.text(B.name, 320, 8, GOLD); for (let i = 0; i < max; i++) { ui.rect(320 - max * 17 + i * 34, 28, 30, 8, INK, 1); ui.rect(321 - max * 17 + i * 34, 29, 28, 6, i < B.hp ? GOLD : R_DARK[2], 1); } };

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, roof: number, hp: number, onWin: () => void }} o */
export function createGiant(sim, o) {
  const { x0, x1, floor, roof } = o, V = 66;
  /** @type {any} */
  const B = {
    name: 'THE SNOW GIANT', hp: o.hp, on: false, won: false, met: false, tries: 0, x: x1 - 90, y: floor, vx: 0, vy: 0, s: 'walk', t: 2, dir: -1, flash: 0, next: 1, words: [], walls: [], ice: [], balls: [], bits: [], step: 0, throws: 0,
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.min(o.hp, B.hp + 1) : o.hp; B.reset(); B.hp = hp; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode('boss'); },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: x1 - 90, y: floor, vx: 0, vy: 0, s: 'walk', t: 3.2, dir: -1, next: 1, walls: [], ice: [], balls: [], bits: [], throws: 0 }); },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); for (const q of B.bits) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; } B.bits = B.bits.filter((/** @type {any} */ q) => q.t > 0); if (!B.on) return;
      const rage = o.hp - B.hp, d = A.x - B.x; B.t -= dt;
      if (B.s === 'walk') {
        B.dir = d > 0 ? 1 : -1; if (Math.abs(d) > 8) B.x += B.dir * (V + rage * 5) * dt; B.step += dt * 2.6; if (Math.floor(B.step) !== Math.floor(B.step - dt * 2.6)) { sim.sound('land_hard', { gain: .4, pitch: .7 }); sim.cam.addTrauma(.1); }
        const trapped = Math.abs(d) < 74 && (A.x < x0 + 40 || A.x > x1 - 40); if (B.t <= 0 || trapped) { B.s = 'ready'; B.t = .5; sim.sound('growl'); }
      } else if (B.s === 'ready' && B.t <= 0) { const side = d > 0 ? 1 : -1; let to = A.x + side * 150; if (to > x1 - 40 || to < x0 + 40) to = A.x < (x0 + x1) / 2 ? Math.min(x1 - 60, A.x + 190) : Math.max(x0 + 60, A.x - 190); B.vx = (to - B.x) / .95; B.vy = -430; B.s = 'leap'; sim.sound('jump', { pitch: .4 }); }
      else if (B.s === 'leap') { B.vy += 900 * dt; B.y += B.vy * dt; B.x = Math.max(x0 + 24, Math.min(x1 - 24, B.x + B.vx * dt)); if (B.y >= floor) { B.y = floor; B.s = 'throw'; B.t = .55; B.throws = rage >= 3 ? 3 : rage >= 1 ? 2 : 1; sim.cam.addTrauma(.5); sim.sound('land_hard'); } }
      else if (B.s === 'throw' && B.t <= 0) { B.dir = d > 0 ? 1 : -1; if (B.throws-- > 0) { B.balls.push({ x: B.x + B.dir * 26, d: B.dir, r: 8 }); B.t = .95; sim.sound('whoosh', { pitch: .6 }); } else { B.s = 'walk'; B.t = 3.9; } }
      else if (B.s === 'hurt' && B.t <= 0) { B.s = 'ready'; B.t = .6; }
      // icicles come loose above him
      if (B.s === 'walk' && (B.next -= dt) <= 0) { B.next = 1.25 - Math.min(2, rage) * .08; B.ice.push({ x: Math.round(A.x), t: .85, y: roof, v: 0 }); sim.sound('ui_move', { pitch: 1.8 }); }
      B.ice = B.ice.filter((/** @type {any} */ q) => {
        if ((q.t -= dt) > 0) return true; q.v += 900 * dt; q.y += q.v * dt;
        if (Math.abs(q.x - B.x) < 25 && q.y > B.y - 58 && B.s !== 'hurt') { B.hp--; B.flash = .35; B.s = 'hurt'; B.t = 1.1; B.y = floor; sim.safe = Math.max(sim.safe, .4); burst(q.x, B.y - 50, 18); sim.sound('explosion'); sim.cam.addTrauma(.7); if (B.hp <= 0) { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; B.ice = []; B.balls = []; sim.music.hush(); o.onWin(); } return false; }
        if (Math.abs(q.x - A.x) < 10 && q.y > A.y - 26 && q.y - 30 < A.y) { sim.die('icicle'); }
        if (q.y >= floor) { burst(q.x, floor - 4, 8); sim.sound('hit', { pitch: 1.6, gain: .6 }); return false; } return true; });
      for (const q of B.balls) { q.x += q.d * (150 + rage * 9) * dt; q.r = Math.min(12, q.r + dt * 3); if (Math.abs(q.x - A.x) < q.r + 3 && A.y > floor - q.r * 2 + 4) sim.die('snowball'); } B.balls = B.balls.filter((/** @type {any} */ q) => { const ok = q.x > x0 + 6 && q.x < x1 - 6; if (!ok) burst(q.x, floor - 10, 10); return ok; });
      if (B.on && sim.dead <= 0 && B.s !== 'hurt' && B.s !== 'ready' && Math.abs(d) < 25 && A.y > B.y - 50 && A.y - 20 < B.y) sim.die('boss');
    },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      const d = B.x - A.x, away = d > 0 ? -1 : 1, near = Math.abs(d), room = away < 0 ? A.x - x0 : x1 - A.x; let go = 0, jump = false;
      if (B.s === 'walk') { if (near < 112 && room > 24) go = away; }
      if (B.s === 'throw' || B.s === 'leap') { if (near < 80) go = away; }
      { const bad = (/** @type {number} */ x) => B.ice.reduce((/** @type {number} */ n, /** @type {any} */ q) => n + (Math.abs(q.x - x) < 15 && q.t < .7 ? 6 : 0), x < x0 + 7 || x > x1 - 7 ? 9 : 0) + (B.s !== 'leap' && Math.abs(B.x - x) < 48 ? 12 : 0); let best = 1e9; void room; void near; go = 0;
        for (const k of [0, -16, 16, -32, 32, -56, 56, -84, 84]) { const x = A.x + k; let c = bad(x) * 3 + Math.abs(k) * .02 + Math.abs(x - (x0 + x1) / 2) * (B.s === 'walk' ? .012 : .05) + (B.s === 'walk' ? Math.max(0, 104 - Math.abs(B.x - x)) * .2 : 0); for (let j = 12; j < Math.abs(k); j += 12) { const q = bad(A.x + Math.sign(k) * j); c += q >= 12 ? 20 : q >= 6 ? 9 : 0; } if (c < best) { best = c; go = k; } } }
      for (const q of B.balls) { const k = (A.x - q.x) * q.d; if (k > 0 && k < 44) jump = true; }
      jump = (jump && A.grounded && !B.held) || A.vy < -20; B.held = jump; p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      const b = r.batch, x = Math.round(B.x), y = Math.round(B.y), hurt = B.flash > 0 && Math.floor(sim.tick / 3) % 2, low = B.s === 'ready' || (B.s === 'throw' && B.t > .3) ? 6 : 0, f = B.won ? 0 : B.s === 'walk' && B.on ? Math.floor(B.step) % 2 : 0, look = A.x > x ? 1 : -1; if (Math.abs(x - sim.cam.x - 320) > 400) return;
      const C = hurt ? [WHITE, WHITE, WHITE, WHITE] : [STEEL[0], STEEL[1], STEEL[2], WHITE], H = 50 - low; b.style(ST.prop);
      const sit = B.won ? 12 : 0, Y = y + sit;
      const ball = (/** @type {number} */ X, /** @type {number} */ Z, /** @type {number} */ R, k = 1) => { b.circle(X, Z, R + 1, INK); b.circle(X, Z, R, C[k]); b.circle(X + 2, Z - 2, Math.max(1, R - 3), C[k + 1]); if (R > 8) b.circle(X + 4, Z - 5, Math.round(R * .45), C[3]); };
      for (const s of [-1, 1]) { const u = B.on && B.s === 'walk' ? (s > 0 ? f : 1 - f) * 4 : 0; ball(x + s * 12, y - 8 - u, 9); b.rect(x + s * 12 - 9, y - 4 - u, 18, 4, C[0]); }
      const arm = B.s === 'throw' && B.t > .2 ? -26 : B.s === 'hurt' ? -18 : B.s === 'walk' ? f * 4 : 0, T = Y - H; ball(x - look * 27, Y - 34 + arm * .5, 10); ball(x - look * 31, Y - 20 + arm, 9);
      ball(x, Y - 24, 24); ball(x, T + 12, 19); for (let i = 0; i < 9; i++) { const q = -22 + i * 5.5; b.rect(Math.round(x + q), Y - 9 + (i % 2) * 3, 4, 7, C[i % 3 ? 2 : 1]); } b.circle(x + look * 5, Y - 22, 13, C[3]);
      ball(x + look * 26, Y - 36 + arm * .5, 11); ball(x + look * 31, Y - 20 + arm, 10); if (B.s === 'throw' && B.t > .2) ball(x + look * 31, Y - 36 + arm, 8, 2);
      const hx = x + look * 4, hy = T - 1; ball(hx, hy, 14); for (const s of [-1, 1]) { b.rect(hx + s * 13 - 3, hy - 14, 6, 7, INK); b.rect(hx + s * 13 - 2, hy - 13, 4, 8, OCHRE[2]); b.rect(hx + s * 16 - 2, hy - 18, 4, 7, OCHRE[3]); }
      b.circle(hx + look * 3, hy + 2, 9, STEEL[1]); b.style(ST.glow); const ex = hx + look * 3; if (B.s === 'hurt' || B.won) { b.rect(ex - 7, hy - 1, 5, 2, INK); b.rect(ex + 2, hy - 1, 5, 2, INK); } else for (const s of [-7, 2]) { b.rect(ex + s, hy - 4, 5, 5, INK); b.rect(ex + s + 1, hy - 3, 3, 3, B.on ? SCARF[2] : GOLD); }
      const mh = B.s === 'ready' || B.s === 'hurt' ? 6 : 3; b.rect(ex - 5, hy + 4, 11, mh, INK); b.rect(ex - 4, hy + 4, 2, 3, WHITE); b.rect(ex + 3, hy + 4, 2, 3, WHITE); for (let i = 0; i < 5; i++) b.rect(hx - 9 + i * 4, hy - 16 + (i % 2) * 2, 3, 5, C[3]);
      for (const q of B.ice) { const j = q.t > 0 ? Math.floor(sim.tick / 3) % 2 * 2 - 1 : 0, X = q.x + j, Y2 = Math.round(q.y); b.style(ST.glow); for (let i = 0; i < 34; i += 2) { const w = Math.max(1, Math.round((1 - i / 34) * 6)); b.rect(X - w, Y2 - 34 + i, w * 2, 2, i % 6 ? STEEL[3] : WHITE); } if (q.t > 0 && Math.floor(sim.tick / 5) % 2) b.rect(q.x - 9, floor - 1, 18, 2, SCARF[2]); }
      for (const q of B.balls) { const R = Math.round(q.r), X = Math.round(q.x); b.style(ST.prop); b.circle(X, floor - R, R, STEEL[2]); b.circle(X, floor - R - 1, Math.max(2, R - 2), WHITE); const a = q.x / q.r; b.rect(Math.round(X + Math.cos(a) * R * .5) - 1, Math.round(floor - R + Math.sin(a) * R * .5) - 1, 3, 3, STEEL[1]); }
      b.style(ST.glow); for (const q of B.bits) b.rect(Math.round(q.x), Math.round(q.y), 3, 3, q.c ? WHITE : STEEL[2]);
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) if (hash(i, Math.floor(sim.tick / 8)) > .3) b.rect(q, i, 5, 6, i % 16 ? STEEL[2] : WHITE); }
    },
  };
  const burst = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ n) => { for (let i = 0; i < n; i++) B.bits.push({ x, y, vx: (hash(i, n) - .5) * 240, vy: -60 - hash(n, i) * 180, t: .6, c: i % 2 }); };
  B.hud = hudOf(B, o.hp); return B;
}

/** The dragon, facing `dir`, its saddle at (x, y). open: its mouth, 0..1 · sit: wings folded
 * @param {any} b @param {number} x @param {number} y @param {number} dir @param {number} t @param {{ open?: number, hurt?: boolean, sit?: boolean, head?: number }} [o] */
export function drawDragon(b, x, y, dir, t, o = {}) {
  const C = o.hurt ? [WHITE, WHITE, WHITE, WHITE, WHITE] : TOP, R = Math.round, at = (/** @type {number} */ q) => R(x + q * dir), flap = o.sit ? .25 : Math.sin(t * 7), dot = (/** @type {number} */ q, /** @type {number} */ h, /** @type {number} */ r, /** @type {number} */ c) => b.circle(at(q), R(y + h), r, c);
  const wing = (/** @type {number} */ q, /** @type {number[]} */ c) => { for (let i = 0; i < 52; i += 2) { const u = i / 52, top = -6 - Math.sin(u * 2.2) * 40 * flap - u * 8, len = (1 - u) * 26 + 5 + (i % 12 < 6 ? 4 : 0); b.rect(at(q - 8 - i * .9) - 1, R(y + top), 2, R(len), i % 12 < 2 ? c[0] : c[1]); b.rect(at(q - 8 - i * .9) - 1, R(y + top) - 2, 2, 3, c[2]); } };
  b.style(ST.body); wing(16, [C[0], C[0], C[1]]); b.style(ST.back);
  for (let i = 9; i >= 0; i--) { const q = -18 - i * 7, h = 9 + Math.sin(t * 3 - i * .5) * (2 + i * .8); dot(q, h, Math.max(2, 9 - i * .8), C[i % 2 ? 1 : 2]); if (i === 9) { b.rect(at(q - 5) - 4, R(y + h) - 4, 8, 8, SCARF[2]); } }
  for (const q of [-12, 10]) { b.rect(at(q) - 3, R(y + 16), 7, o.sit ? 14 : 9, C[1]); b.rect(at(q + 2) - 4, R(y + (o.sit ? 28 : 23)), 9, 3, OCHRE[3]); }
  dot(-10, 10, 12, C[1]); dot(2, 10, 14, C[2]); dot(12, 9, 11, C[2]); for (let i = -14; i < 18; i += 5) b.rect(at(i) - 2, R(y + 17), 5, 5, OCHRE[i % 2 ? 2 : 3]);
  const hd = o.head ?? -14; for (let i = 0; i < 6; i++) { const u = i / 5; dot(16 + u * 20, 6 + (hd - 6) * u, 8 - i * .5, C[2]); b.rect(at(16 + u * 20 - 6) - 1, R(y + 6 + (hd - 6) * u - 10), 3, 5, OCHRE[3]); }
  const op = R((o.open ?? 0) * 8), hx = 44, hy = hd - 2; b.rect(Math.min(at(hx - 8), at(hx + 8)), R(y + hy - 7), 17, 12, C[2]); b.rect(Math.min(at(hx + 6), at(hx + 22)), R(y + hy - 3), 17, 7, C[3]); b.rect(Math.min(at(hx + 2), at(hx + 20)), R(y + hy + 5 + op), 19, 4, C[1]); if (op) b.rect(Math.min(at(hx + 4), at(hx + 19)), R(y + hy + 4), 16, op + 1, SCARF[2]);
  for (const q of [-7, -2]) { b.rect(at(hx + q) - 1, R(y + hy - 15), 3, 8, PALE[3]); b.rect(at(hx + q - 2) - 1, R(y + hy - 18), 3, 4, PALE[4]); } b.rect(at(hx + 4) - 1, R(y + hy - 5), 4, 4, WHITE); b.rect(at(hx + 5) - 1, R(y + hy - 5), 2, 4, INK); b.rect(at(hx + 20) - 1, R(y + hy - 2), 2, 2, INK);
  b.style(ST.back); for (let i = -12; i < 14; i += 6) b.rect(at(i) - 1, R(y - 5 - (i + 12) % 4), 3, 5, OCHRE[3]); wing(8, [C[1], C[2], C[4]]);
}

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, hp: number, towers: number[], onWin: () => void }} o */
export function createDragon(sim, o) {
  const { x0, x1, floor, towers } = o, mid = (x0 + x1) / 2, deck = floor - 36;
  /** @type {any} */
  const B = {
    name: 'THE DRAGON', hp: o.hp, on: false, won: false, met: false, tries: 0, x: mid, y: 70, s: 'rain', t: 3, dir: -1, side: 1, flash: 0, n: 0, next: 1, fx: 0, fy: 0, words: [], walls: [], marks: [], bolts: [], load: [0, 0], far: 0,
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.min(o.hp, B.hp + 1) : o.hp; B.reset(); B.hp = hp; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode('rival'); },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: mid, y: 70, s: 'rain', t: 3.4, n: 0, next: .8, marks: [], bolts: [], load: [0, 0], walls: [], far: 0 }); },
    /** he fires the ballista on tower i @param {number} i */
    shoot(i) { if (!B.on || B.load[i] > 0) return false; B.load[i] = 2.2; const d = i ? -1 : 1; B.bolts.push({ x: towers[i] + d * 18, y: deck - 13, d }); sim.sound('whoosh', { pitch: .8 }); sim.sound('land_hard', { gain: .5 }); sim.cam.addTrauma(.25); return true; },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); if (!B.on) return; const rage = o.hp - B.hp; B.t -= dt; B.load = B.load.map((/** @type {number} */ q) => Math.max(0, q - dt)); const go = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ k) => { B.x += (x - B.x) * Math.min(1, dt * k); B.y += (y - B.y) * Math.min(1, dt * k); };
      if (B.s === 'rain') {
        go(mid + Math.sin(sim.t * .9) * 150, 66 + Math.sin(sim.t * 2) * 8, 2.4); B.dir = A.x > B.x ? 1 : -1;
        if ((B.next -= dt) <= 0) { B.next = .74 - Math.min(2, rage) * .07; B.marks.push({ x: Math.max(x0 + 14, Math.min(x1 - 14, A.x + A.vx * .35)), t: .85, burn: 0, sx: B.x, sy: B.y }); sim.sound('ignite', { pitch: 1.2 }); }
        if (B.t <= 0) { B.s = 'come'; B.t = 1.5 - rage * .05; B.side = A.x < mid ? -1 : 1; sim.sound('growl'); }
      } else if (B.s === 'come') { go(B.side < 0 ? x0 + 34 : x1 - 34, deck - 4, 3.6); B.dir = -B.side; if (B.t <= 0) { B.s = 'warn'; B.t = 1.1 - rage * .05; sim.sound('growl', { pitch: 1.4 }); } }
      else if (B.s === 'warn') { go(B.side < 0 ? x0 + 34 : x1 - 34, deck - 4, 5); if (B.t <= 0) { B.s = 'breath'; B.t = 2.7; B.far = 0; sim.sound('explosion', { pitch: .6 }); sim.cam.addTrauma(.5); } }
      else if (B.s === 'breath') { B.far = Math.min(x1 - x0, B.far + 620 * dt); if (sim.tick % 9 === 0) { sim.cam.addTrauma(.06); sim.sound('ignite', { gain: .3, pitch: .6 }); } const d = (A.x - (B.side < 0 ? x0 : x1)) * -B.side; if (d < B.far && A.y > floor - 24) sim.die('fire'); if (B.t <= 0) up(); }
      else if (B.s === 'hurt') { B.y += Math.sin(sim.tick) * .6; if (B.t <= 0) up(); }
      for (const q of B.marks) { if (q.t > 0) { if ((q.t -= dt) <= 0) { q.burn = .55; sim.sound('hit', { pitch: .7 }); sim.cam.addTrauma(.15); } } else q.burn -= dt; if (q.burn > .1 && Math.abs(q.x - A.x) < 14) sim.die('fire'); } B.marks = B.marks.filter((/** @type {any} */ q) => q.t > 0 || q.burn > 0);
      B.bolts = B.bolts.filter((/** @type {any} */ q) => { q.x += q.d * 520 * dt; if (Math.abs(q.x - B.x) < 34 && Math.abs(q.y - B.y - 2) < 30 && B.s !== 'hurt') { B.hp--; B.flash = .5; B.s = 'hurt'; B.t = .9; sim.sound('explosion'); sim.cam.addTrauma(.8); if (B.hp <= 0) { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; B.marks = []; B.bolts = []; sim.music.hush(); o.onWin(); } return false; } return q.x > x0 && q.x < x1; });
      if (B.on && sim.dead <= 0 && B.s !== 'hurt' && Math.abs(A.x - B.x) < 34 && A.y > B.y - 10 && A.y - 22 < B.y + 26) sim.die('boss');
    },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      let go = 0, jump = false; const i = B.side < 0 ? 1 : 0, T = towers[i];
      if (B.s === 'rain' || B.s === 'hurt') { const bad = (/** @type {number} */ x) => B.marks.reduce((/** @type {number} */ n, /** @type {any} */ q) => n + (Math.abs(q.x - x) < 22 ? (q.t > .3 ? 2 : 6) : 0), x < x0 + 16 || x > x1 - 16 ? 9 : 0); let best = 1e9; for (const d of [0, -14, 14, -28, 28, -42, 42, -60, 60, -84, 84]) { let c = bad(A.x + d) * 3 + Math.abs(d) * .02 + Math.abs(A.x + d - mid) * .012; for (let k = 10; k < Math.abs(d); k += 10) c += bad(A.x + Math.sign(d) * k) > 5 ? 6 : 0; if (c < best) { best = c; go = Math.abs(d) < 5 ? 0 : d; } } }
      else { const d = T - A.x; go = Math.abs(d) > 6 ? Math.sign(d) : 0; jump = A.grounded ? A.y > deck + 4 && Math.abs(d) < 34 && !B.held : A.vy < 0; if (B.marks.some((/** @type {any} */ q) => { const k = (q.x - A.x) * Math.sign(go); return go && k > 14 && k < 32; })) go = 0; if (Math.abs(d) < 12 && A.grounded && A.y < deck + 4 && B.s !== 'come') B.shoot(i); }
      B.held = jump; p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.update();
    },
    /** @param {any} r @param {any} _A */
    draw(r, _A) {
      const b = r.batch, f = Math.floor(sim.tick / 4); if (Math.abs(mid - sim.cam.x - 320) > 700) return;
      // the two ballistas
      towers.forEach((T, i) => { const d = i ? -1 : 1, ok = B.load[i] <= 0; b.style(ST.prop); b.rect(T - 3, deck - 10, 6, 10, R_DARK[4]); b.rect(T - 9, deck - 3, 18, 3, R_DARK[3]); b.rect(T - 14, deck - 15, 28, 4, OCHRE[1]); b.rect(T - 14, deck - 15, 28, 1, OCHRE[3]); for (const s of [-1, 1]) for (let j = 0; j < 5; j++) b.rect(T + d * (12 - j * 2) - 1, deck - 13 + s * (3 + j * 3), 3, 3, STEEL[2]); if (ok) { b.rect(Math.min(T - d * 6, T + d * 20), deck - 14, 26, 2, PALE[3]); b.rect(T + d * 20 - 2, deck - 16, 5, 6, STEEL[3]); if (B.on && f % 4 < 2) { b.style(ST.glow); b.rect(T - 1, deck - 30, 3, 6, GOLD); b.rect(T - 1, deck - 22, 3, 3, GOLD); } } });
      if (!B.won && (B.met || B.on)) { drawDragon(b, B.x, B.y, B.dir, sim.t, { open: B.s === 'warn' ? .5 : B.s === 'breath' ? 1 : 0, hurt: B.flash > 0 && f % 2 === 0, head: B.s === 'breath' || B.s === 'warn' ? 12 : -14 }); r.addLight({ x: B.x + B.dir * 50, y: B.y, color: [1, .5, .2], intensity: B.s === 'warn' || B.s === 'breath' ? .7 : .2, radius: 100, kind: 'point', soft: true }); }
      b.style(ST.glow); const flame = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ h, /** @type {number} */ k) => { const H = Math.round(h * (.6 + hash(f, k) * .4)); b.rect(x - 4, y - H, 9, H, SCARF[1]); b.rect(x - 2, y - Math.round(H * .7), 6, Math.round(H * .7), SCARF[2]); b.rect(x - 1, y - Math.round(H * .4), 4, Math.round(H * .4), GOLD); };
      if (B.s === 'breath') { const s = -B.side, a = B.side < 0 ? x0 : x1; for (let q = 24; q < B.far; q += 8) flame(Math.round(a + s * q), floor, 30, q); for (let q = 56; q < 84; q += 5) flame(Math.round(a + s * q), floor - 8, 26, q + 3); r.addLight({ x: a + s * Math.min(300, B.far / 2), y: floor - 20, color: [1, .45, .12], intensity: .8, radius: 260, kind: 'point', soft: true }); }
      if (B.s === 'come' || B.s === 'warn') if (f % 2) b.rect(x0 + 4, floor - 2, x1 - x0 - 8, 2, SCARF[2]);
      for (const q of B.marks) { const X = Math.round(q.x), g = X > towers[0] - 40 && X < towers[0] + 40 || X > towers[1] - 40 && X < towers[1] + 40 ? deck : floor; if (q.t > 0) { const u = 1 - q.t / .95; if (f % 2) b.rect(X - 13, g - 2, 26, 2, SCARF[2]); b.circle(Math.round(q.sx + (q.x - q.sx) * u), Math.round(q.sy + (g - q.sy) * u * u), 6, SCARF[2]); b.circle(Math.round(q.sx + (q.x - q.sx) * u), Math.round(q.sy + (g - q.sy) * u * u), 3, GOLD); } else { for (const k of [-9, 0, 9]) flame(X + k, floor, 46, X + k); if (g !== floor) for (const k of [-9, 0, 9]) flame(X + k, g, 36, X + k); r.addLight({ x: X, y: floor - 20, color: [1, .45, .12], intensity: .5, radius: 80, kind: 'point', soft: true }); } }
      for (const q of B.bolts) { const X = Math.round(q.x); b.rect(X - 14, q.y, 28, 3, PALE[3]); b.rect(X + q.d * 14 - 3, q.y - 2, 7, 7, STEEL[3]); }
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) if (hash(i, f) > .35) b.rect(q, i, 5, 6, i % 16 ? SCARF[1] : SCARF[3]); } void ASH; void TAU;
    },
  };
  const up = () => { B.s = 'rain'; B.t = 3.8 + (o.hp - B.hp) * .3; B.next = .9; };
  B.hud = hudOf(B, o.hp); return B;
}

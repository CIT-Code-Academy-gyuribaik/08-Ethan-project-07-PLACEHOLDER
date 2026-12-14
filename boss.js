// @ts-check
// Two fights with one rule: learn the pattern, stay alive, and land on the boss's head while it is worn out.
//   bug          hops at the hero; every landing sends a shock both ways along the floor. Worn out after a few hops
//   replacement  throws words (low ones to jump, high ones to stay under), then dashes; dizzy when it meets the wall
import { hash, MAG, CYAN, WHITE, INK, PLUM, GOLD, PALE, SCARF, R_DARK, ST, PEOPLE } from './kit.js';

/** @param {any} sim @param {{ kind: 'bug' | 'replacement', name: string, x0: number, x1: number, floor: number, hp: number, onWin: () => void, onStart?: () => void }} o */
export function createBoss(sim, o) {
  const { x0, x1, floor } = o, bug = o.kind === 'bug';
  const B = {
    ...o, hp: o.hp, on: false, won: false, met: false, esc: 0, held: false, x: bug ? x1 - 90 : x1 - 50, y: floor, vx: 0, vy: 0, s: 'rest', t: 1, n: 0, dir: -1, flash: 0, tries: 0,
    waves: /** @type {{ x: number, d: number, v: number, l: number }[]} */ ([]), words: /** @type {{ x: number, y: number, d: number, w: string }[]} */ ([]), walls: /** @type {any[]} */ ([]),
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.min(o.hp, B.hp + 1) : o.hp; B.reset(); B.hp = hp; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode(bug ? 'boss' : 'rival'); },
    /** he died: the fight starts again when he comes back, the boss one hit stronger than he left it */
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: bug ? x1 - 90 : x1 - 50, y: floor, vx: 0, vy: 0, s: 'rest', t: 0.9, n: 0, dir: -1, waves: [], words: [], walls: [] }); },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); if (!B.on) return;
      const rage = bug ? o.hp - B.hp : Math.min(3, o.hp - B.hp), feet = A.y; B.t -= dt;
      const tired = B.s === 'tired';
      if (bug) {
        if (B.s === 'rest' && B.t <= 0) { if (B.n >= 2 + rage) { B.s = 'tired'; B.t = 2.1 - rage * 0.25; B.n = 0; sim.sound('error'); } else { B.s = 'hop'; B.n++; B.vy = -360; const aim = A.x + A.vx * 0.25 - B.x; B.vx = Math.max(-190, Math.min(190, aim / 0.8)); B.dir = Math.sign(aim) || 1; sim.sound('jump', { pitch: 0.5 }); } }
        else if (B.s === 'hop') {
          B.vy += 900 * dt; B.y += B.vy * dt; B.x = Math.max(x0 + 26, Math.min(x1 - 26, B.x + B.vx * dt));
          if (B.y >= floor) { B.y = floor; B.s = 'rest'; B.t = Math.max(0.28, 0.62 - rage * 0.13); sim.cam.addTrauma(0.35); sim.sound('land_hard', { x: B.x, y: floor }); for (const d of [-1, 1]) B.waves.push({ x: B.x + d * 20, d, v: 140 + rage * 22, l: 190 }); }
        } else if (tired && B.t <= 0) { B.s = 'rest'; B.t = 0.25; }
      } else {
        if (B.s === 'rest' && B.t <= 0) { B.s = 'speak'; B.n = 0; B.t = 0.35; }
        else if (B.s === 'speak' && B.t <= 0) {
          if (B.n >= 3 + Math.min(2, rage)) { B.s = 'aim'; B.t = 0.9 - rage * 0.06; B.n = 0; B.dir = A.x > B.x ? 1 : -1; sim.sound('ui_select'); }
          else { const low = hash(B.n + B.hp * 7, B.tries) < 0.62; B.words.push({ x: B.x + B.dir * 12, y: floor - (low ? 11 : 44), d: A.x > B.x ? 1 : -1, w: ['WELCOME', 'PLAYER', 'READY', 'FIGHT'][(B.n + B.hp) % 4] }); B.n++; B.t = 0.82 - rage * 0.03; sim.sound('blip', { pitch: 0.7 }); }
        } else if (B.s === 'aim' && B.t <= 0) { B.s = 'dash'; B.n++; B.vx = B.dir * (275 + rage * 24); sim.sound('growl'); }
        else if (B.s === 'dash') {
          B.x += B.vx * dt; if (B.x < x0 + 14 || B.x > x1 - 14) { B.x = Math.max(x0 + 14, Math.min(x1 - 14, B.x)); B.vx = 0; sim.cam.addTrauma(0.4); sim.sound('land_hard'); B.dir = -B.dir; if (B.n > Math.min(2, rage)) { B.s = 'tired'; B.t = 2.3 - rage * 0.15; B.n = 0; } else { B.s = 'aim'; B.t = 0.42; } }
        } else if (tired && B.t <= 0 && !(B.t > -.6 && !A.grounded && Math.abs(A.x - B.x) < 44)) { B.s = 'rest'; B.t = 0.4; }      // it does not wake up under a jump that is already on its way
        if (B.s === 'rest' || B.s === 'speak') B.dir = A.x > B.x ? 1 : -1;
      }
      if (B.s === 'back') { B.vy += 900 * dt; B.y += B.vy * dt; B.x = Math.max(x0 + 26, Math.min(x1 - 26, B.x + B.vx * dt)); if (B.y >= floor && B.vy > 0) { B.y = floor; B.s = 'rest'; B.t = 0.5; } }
      for (const w of B.waves) { w.x += w.d * w.v * dt; w.l -= w.v * dt; if (Math.abs(w.x - A.x) < 8 && feet > floor - 11) sim.die('shock'); } B.waves = B.waves.filter((w) => w.l > 0 && w.x > x0 && w.x < x1);
      for (const w of B.words) { w.x += w.d * (222 + rage * 12) * dt; if (Math.abs(w.x - A.x) < 15 && Math.abs(w.y - (feet - 9)) < 12) sim.die('words'); } B.words = B.words.filter((w) => w.x > x0 && w.x < x1);
      // touching it: on the head while it is worn out, or not at all
      const half = bug ? 25 : 14, tall = bug ? (tired ? 22 : 40) : 26, near = Math.abs(A.x - B.x) < half;
      if (sim.dead > 0 || B.s === 'back') return;
      if (near && tired && A.vy > 0 && feet > B.y - tall - 8 && feet < B.y - 3) {
        B.hp--; B.flash = 0.3; sim.ctl.vy = -330; sim.safe = 0.5; sim.sound('explosion'); sim.cam.addTrauma(0.7); B.waves = []; B.words = [];
        if (B.hp <= 0) { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; sim.music.hush(); o.onWin(); return; }
        B.s = 'back'; B.vy = -380; B.vx = (A.x < (x0 + x1) / 2 ? x1 - 60 - B.x : x0 + 60 - B.x) / 0.84; B.n = 0;
      } else if (near && !tired && feet > B.y - tall + 4 && feet - 18 < B.y) sim.die('boss');
    },
    /** the autopilot's fight @param {any} p @param {any} A */
    bot(p, A) {
      const i = p, dx = B.x - A.x; let go = 0, jump = false;
      if (B.s === 'tired') { go = Math.abs(dx) > 5 ? Math.sign(dx) : 0; jump = (A.grounded && Math.abs(dx) < 46) || A.vy < 0; if (A.grounded && Math.abs(dx) < 16) { go = dx > 0 ? -1 : 1; if (A.x < x0 + 24) go = 1; if (A.x > x1 - 24) go = -1; jump = false; } }
      else if (bug) {
        if (B.s === 'hop' || B.s === 'back') { const land = B.s === 'hop' ? B.x + B.vx * Math.max(0, (360 + B.vy) < 0 ? 0 : (360 - B.vy) / 900) : B.x; B.esc = B.esc || (land - x0 > x1 - land ? -1 : 1); go = Math.abs(land - A.x) < 120 ? B.esc : 0; }
        else { B.esc = 0; if (Math.abs(dx) < 110) go = dx > 0 ? -1 : 1; }
        jump = B.waves.some((w) => { const d = (A.x - w.x) * w.d; return d > 0 && d < 36; }) && A.grounded || A.vy < -20;
      } else {
        if (B.s === 'rest' || B.s === 'speak' || B.s === 'aim') { const want = Math.abs(dx) < 150 ? (dx > 0 ? -1 : 1) : 0; go = want && A.x + want * 30 > x0 + 10 && A.x + want * 30 < x1 - 10 ? want : 0; if (!go && Math.abs(dx) > 170) go = A.x < x0 + 130 ? 1 : A.x > x1 - 130 ? -1 : 0; }
        const on = B.s === 'dash' && (A.x - B.x) * B.dir > 0; if (on) go = Math.abs(dx) < 170 || !A.grounded ? -B.dir : 0; else if (B.s === 'dash') go = B.dir;
        jump = A.grounded && (B.words.some((w) => { const d = (A.x - w.x) * w.d; return w.y > floor - 20 && d > 0 && d < 40 + (Math.sign(go) === -w.d ? 26 : 6); }) || (on && Math.abs(dx) < (Math.abs(B.vx) + Math.abs(A.vx)) * .3)) || A.vy < -20;
      }
      if (jump && A.grounded && B.held) jump = false; B.held = jump; i.set('right', go > 0); i.set('left', go < 0); i.set('jump', jump); i.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      if (B.won && B.kind === 'bug') return; const b = r.batch, f = Math.floor(sim.tick / 5), x = Math.round(B.x), y = Math.round(B.y), tired = B.s === 'tired', hurt = B.flash > 0;
      if (bug) {
        drawBug(b, x, y, f, { tired, low: B.s === 'rest' && B.t < 0.16 && B.on, hurt, look: A.x > x ? 1 : -1, torn: sim.broken, v: B.vx });
        r.addLight({ x, y: y - 20, color: sim.broken ? [1, .05, .4] : [1, .6, .3], intensity: sim.broken ? .6 : .35, radius: 120, kind: 'point', soft: true });
      } else {
        const R = PEOPLE.real, p = R.pose; p.turn = B.dir; p.legs = B.s === 'dash' ? 'walk' : 'stand'; p.stride = (B.x / 30) % 1; p.hands.fill(NaN); if (B.s === 'speak') p.hands.set([11, 21, NaN, NaN]); if (B.s === 'aim') p.hands.set([-9, 12, -10, 14]); if (tired) p.hands.set([6, 27, -6, 27]);
        b.style(ST.solid); for (let i = 0; i < 9; i++) b.rect(x - B.dir * (4 + i) - (B.dir > 0 ? 3 : 0) - (B.s === 'dash' ? B.dir * i : 0), y - 23 + i * 2, 4 + (i >> 2), 2, SCARF[1 + (i % 3 === 0 ? 1 : 0)]);
        R.build(); if (!hurt || f % 2) R.draw(r, x, y); b.style(ST.glow);
        if (tired) for (let i = 0; i < 3; i++) { const a = sim.t * 5 + i * 2.1; b.rect(Math.round(x + Math.cos(a) * 11), Math.round(y - 36 + Math.sin(a) * 3), 3, 3, GOLD); }
        r.addLight({ x, y: y - 16, color: [1, .75, .4], intensity: .4, radius: 80, kind: 'point', soft: true });
      }
      if (tired) { const Y = y - (bug ? 44 : 52) + Math.floor(sim.t * 5) % 2 * 2; b.style(ST.glow); for (let i = 0; i < 4; i++) b.rect(x - 4 + i, Y + i, 9 - i * 2, 1, GOLD); b.rect(x - 1, Y - 7, 3, 7, GOLD); }
      b.style(ST.glow); for (const w of B.waves) for (let i = 0; i < 4; i++) { const h = 12 - i * 3; b.rect(Math.round(w.x - w.d * i * 4) - 2, floor - h, 4, h, (i + f) % 2 ? (sim.broken ? MAG : PALE[1]) : sim.broken ? CYAN : PALE[3]); }
      if (B.on) { b.style(ST.back); for (const q of [x0 - 5, x1 + 1]) for (let i = 0; i < floor; i += 8) if (hash(i, f) > 0.35) b.rect(q + Math.floor(hash(f, i) * 5), i, 3, 5, bug ? (sim.broken ? (i % 16 ? MAG : CYAN) : i % 16 ? R_DARK[3] : R_DARK[4]) : GOLD); }
      void PALE; void R_DARK;
    },
    /** @param {any} ui @param {any} u */
    hud(ui, u) { if (!B.on) return; u.text(B.name, 320, 8, GOLD); for (let i = 0; i < o.hp; i++) { ui.rect(320 - o.hp * 17 + i * 34, 28, 30, 8, INK, 1); ui.rect(321 - o.hp * 17 + i * 34, 29, 28, 6, i < B.hp ? GOLD : R_DARK[2], 1); } },
  };
  return B;
}

/** The bug. A big old beetle; once the world is torn it is made of the same stuff as the tear
 * @param {any} b @param {number} x @param {number} y @param {number} f a held step @param {{ tired?: boolean, low?: boolean, hurt?: boolean, look?: number, torn?: boolean, v?: number }} o */
export function drawBug(b, x, y, f, o) {
  const h = o.tired ? 11 : o.low ? 17 : 21, look = (o.look ?? 1) * 3, t = !!o.torn; b.style(t ? ST.glow : ST.solid);
  if (!t) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const q = (f + i) % 2 ? 1 : 0, X = x + s * (12 + i * 5); b.rect(X + (s < 0 ? -5 : 0), y - 8 - q, 6, 2, R_DARK[4]); b.rect(X + s * 5 - (s < 0 ? 1 : 0), y - 7 - q, 2, 7 + q, R_DARK[4]); }
  for (let q = 0; q < h; q++) {
    const u = q / h, j = t ? (hash(f + q, 3) - .5) * 12 : 0, w = Math.round((o.tired ? 56 : 44) * Math.sqrt(Math.max(.1, 1 - u * u * .85)) + j), dx = t ? Math.round((hash(f, q) - .5) * 9) : 0, X = x - (w >> 1) + dx, Y = y - 2 - q * 2;
    if (t) { b.rect(X, Y, w, 2, o.hurt ? WHITE : q % 4 === 0 ? CYAN : q % 4 === 2 ? MAG : q % 4 === 1 ? INK : PLUM); continue; }
    b.rect(X, Y, w, 2, o.hurt ? WHITE : INK); if (w > 6 && !o.hurt) { b.rect(X + 2, Y, w - 4, 2, u > .5 ? SCARF[1] : SCARF[0]); if (u > .62) b.rect(X + (w >> 2), Y, w >> 2, 2, SCARF[2]); b.rect(x - 1, Y, 2, 2, INK); if (q % 6 === 3 && u < .8) for (const s of [-.3, .22]) b.rect(Math.round(x + s * w), Y - 1, 5, 4, INK); }
  }
  const ey = y - Math.round(h * 1.35);
  for (const s of [-9, 5]) { if (o.tired) b.rect(x + s - 1, ey, 7, 2, WHITE); else { b.rect(x + s + look, ey - 3, 6, 7, WHITE); b.rect(x + s + look + (look > 0 ? 3 : 0), ey - 1, 3, 4, INK); } }
  if (!o.tired) for (let i = 0; i < 7; i++) b.rect(x - 12 + i * 4 + look, ey + 8 + (i % 2) * 2, 3, 2, WHITE);
  if (!t) for (const s of [-1, 1]) { b.rect(x + s * 6 - 1, y - h * 2 - 8, 2, 9, R_DARK[4]); b.rect(x + s * 9 - 2, y - h * 2 - 11 + (f % 2), 4, 3, SCARF[2]); }
}

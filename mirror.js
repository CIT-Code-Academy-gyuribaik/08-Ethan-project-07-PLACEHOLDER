// @ts-check
// The last fight: the picture of him. It cannot be hit, because what hurts one of them hurts both.
//   phase 1  MIRROR  it stands where his reflection would be. A pen stabs the floor: stand where only IT gets hit
//   phase 2  ECHO    it runs his own path one second behind him. Keep moving, and lead it under the pen
import { hash, MAG, CYAN, WHITE, INK, PLUM, R_DARK, ST, GOLD } from './kit.js';
import { drawHim } from './paper.js';
const DELAY = 54, LIVE = [.3, .5], SLOT = 40;

/** @param {any} sim @param {{ c: number, half: number, floor: number, hp: number, onPhase: () => void, onWin: () => void }} o */
export function createMirror(sim, o) {
  const { c, half, floor } = o, x0 = c - half, x1 = c + half, STEP = 1 / 60;
  const B = {
    ...o, name: 'YOU?', hp: o.hp, phase: 1, on: false, won: false, met: false, tries: 0, flash: 0, calm: 0, cool: 1, n: 0, mx: c + 150, my: floor, f0: c + 150, gone: false,
    strikes: /** @type {{ x: number, t: number, live: number, full?: number }[]} */ ([]), waves: /** @type {{ x: number, d: number, wait: number }[]} */ ([]), trail: /** @type {any[]} */ ([]), words: /** @type {any[]} */ ([]), walls: /** @type {any[]} */ ([]),
    look: { v: 0, air: false, d: -1 }, from: /** @type {any} */ (null), plan: /** @type {any} */ (null), age: 0, press: 0,
    start() { if (B.on || B.won) return; B.reset(); B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode(B.phase === 1 ? 'mirror' : 'mirror2'); },
    /** after a death the phase starts again, not the whole fight */
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, walls: [], hp: o.hp, flash: 0, calm: 1, cool: 1.1, strikes: [], waves: [], trail: [], plan: null, press: 0, f0: B.mx, from: null }); },
    /** he touched it */ touch() { sim.die('self'); B.flash = .5; if (sim.dead > 0) sim.hint('You hit him. It hurt you too. Let the PEN hit him!'); },
    hurt() { B.hp--; B.flash = .5; B.calm = .8; sim.sound('explosion'); sim.cam.addTrauma(.6); if (B.hp > 0) return;
      B.strikes = []; B.waves = [];
      if (B.phase === 1) { B.phase = 2; B.hp = o.hp; B.trail = []; B.f0 = B.mx; B.from = null; B.calm = 1; B.cool = 1.4; B.n = 0; o.onPhase(); }
      else { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; sim.music.hush(); o.onWin(); } },
    /** where the pen comes down next @param {any} A */
    aim(A) {
      const rage = o.hp - B.hp, q = (/** @type {number} */ k) => hash(B.n * 13 + k, B.tries * 7 + B.hp); B.n++;
      if (B.phase === 1) {
        if (B.n % 3 === 0) { for (let i = 0; i < (rage > 0 ? 2 : 1); i++) for (const d of [-1, 1]) B.waves.push({ x: c, d, wait: .5 + i * .75 }); sim.sound('growl'); return; }
        const s = A.x < c ? -1 : 1, me = Math.max(0, Math.min(6, Math.floor(Math.abs(A.x - c) / SLOT))), near = [1, 2, 3, 4, 5, 6].filter((i) => i !== me && Math.abs(i - me) <= (rage > 2 ? 2 : 3)), good = near[Math.floor(q(1) * near.length)], t = 1.36 - rage * .08;
        for (let i = 0; i < 7; i++) { const r = q(i + 2), x = (i + .5) * SLOT, both = i !== good && (i === me || r < .5); if (both || (i !== good && r < .72)) B.strikes.push({ x: c + s * x, t, live: LIVE[0] }); if (both || i === good) B.strikes.push({ x: c - s * x, t, live: LIVE[0] }); }
      } else {
        const d = Math.abs(A.vx) > 20 ? Math.sign(A.vx) : A.facing || 1, want = q(1) < .55 ? d * (85 + q(2) * 45) : -d * (50 + q(2) * 40); let x = A.x + want; if (x < x0 + 26 || x > x1 - 26) x = A.x - want;
        x = Math.round(Math.max(x0 + 26, Math.min(x1 - 26, x))); const t = 1.42; B.strikes.push({ x, t, live: LIVE[1] });
        for (let i = 0; i < Math.min(4, rage + 1); i++) { const e = x0 + 30 + q(5 + i) * (half * 2 - 60); if (Math.abs(e - x) > 62) B.strikes.push({ x: Math.round(e), t, live: LIVE[1] }); }
      }
      for (const s of B.strikes) s.full = s.t;
      sim.sound('ui_select', { pitch: .7 });
    },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); if (!B.on || sim.dead > 0) return; B.calm = Math.max(0, B.calm - dt);
      const was = B.mx; B.from ??= A.x;
      if (B.phase === 1) { B.mx = 2 * c - A.x; B.my = A.y; B.show({ ...A, x: B.mx, facing: -A.facing, vx: -A.vx }, dt); }
      else {
        if (!B.trail.length && Math.abs(A.x - B.from) < 10) { B.show({ ...A, x: B.mx, y: floor, vx: 0, vy: 0, facing: Math.sign(A.x - B.mx) || 1, grounded: true }, dt); return; }      // it waits for his first step
        B.trail.push({ ...A }); if (B.trail.length > DELAY + 1) B.trail.shift();
        if (B.trail.length <= DELAY) { const u = B.trail.length / DELAY, e = u * u * (3 - 2 * u), p = B.trail[0]; B.mx = B.f0 + (p.x - B.f0) * e; B.my = floor; B.show({ ...A, x: B.mx, y: floor, vy: 0, vx: (B.mx - was) / dt, facing: Math.sign(p.x - B.f0) || 1, grounded: true, state: 'run' }, dt); }
        else { const p = B.trail[0]; B.mx = p.x; B.my = p.y; B.show(p, dt); }
      }
      if (!B.strikes.length && !B.waves.length && (B.cool -= dt) <= 0) { B.aim(A); B.cool = B.phase === 1 ? .55 : .35; }
      for (const s of B.strikes) {
        const b = s.t; s.t -= dt; if (b > 0 && s.t <= 0) { sim.sound('hit'); sim.cam.addTrauma(.14); } if (s.t > 0) continue;
        if (Math.abs(A.x - s.x) < 16) { sim.die('pen'); return; }
        if (!B.calm && Math.abs(B.mx - s.x) < 20) { B.hurt(); if (!B.strikes.length) return; }
      }
      B.strikes = B.strikes.filter((s) => s.t > -s.live);
      for (const w of B.waves) { if (w.wait > 0) { if ((w.wait -= dt) <= 0) sim.sound('land_hard'); continue; } w.x += w.d * 212 * dt; if (Math.abs(w.x - A.x) < 8 && A.y > floor - 11) sim.die('shock'); } B.waves = B.waves.filter((w) => Math.abs(w.x - c) < half);
      if ((B.phase === 1 || (!B.calm && B.trail.length > DELAY)) && Math.abs(B.mx - A.x) < (B.phase === 1 ? 14 : 11) && Math.abs(B.my - A.y) < 20) B.touch();
    },
    /** @param {any} a how it moves now @param {number} _dt */ show(a, _dt) { B.look = { v: a.vx, air: !a.grounded, d: a.facing || 1 }; },
    /** the autopilot tries a hundred ways to spend the next second and a half and takes the best @param {any} p @param {any} A */
    bot(p, A) {
      if (!B.plan || B.age % 4 === 0) {
        let best = -1e9; const T1 = [8, 26, 50], J = A.grounded ? [-1, 0, 12, 26, 42] : [-1];
        for (const a of [0, -1, 1]) for (const t1 of T1) for (const d of [0, -1, 1]) for (const j of J) { if (a === d && t1 !== 8) continue; const s = B.guess(A, a, t1, d, j); if (s > best) { best = s; B.plan = { a, t1, d, j }; B.age = 0; } }
      }
      const q = B.plan; if (q.j === B.age && A.grounded) B.press = 20; const go = B.age < q.t1 ? q.a : q.d; B.age++; B.press--;
      p.set('right', go > 0); p.set('left', go < 0); p.set('jump', B.press > 0); p.update();
    },
    /** @param {any} A @param {number} a @param {number} t1 @param {number} d @param {number} j */
    guess(A, a, t1, d, j) {
      let x = A.x, y = A.y, vx = A.vx, vy = A.grounded ? 0 : A.vy, pts = 0, hit = B.calm > 0; const own = [];
      for (let k = 0; k < 96; k++) {
        const go = (k < t1 ? a : d) * 120; vx += Math.max(-12, Math.min(12, go - vx)); x = Math.max(x0 + 5, Math.min(x1 - 5, x + vx * STEP)); if (k === j && y >= floor) vy = -285; vy += 15; y = Math.min(floor, y + vy * STEP); if (y >= floor && vy > 0) vy = 0; own.push([x, y]);
        let fx = 2 * c - x, fy = y; if (B.phase === 2) { const i = B.trail.length + k - DELAY; if (i < 0) { fx = 1e6; } else if (i < B.trail.length) { fx = B.trail[i].x; fy = B.trail[i].y; } else [fx, fy] = own[i - B.trail.length]; }
        for (const s of B.strikes) { const t = s.t - k * STEP; if (t > .02 || t < -s.live) continue; if (Math.abs(x - s.x) < 21) return pts - 1000 + k; if (!hit && Math.abs(fx - s.x) < 15) { hit = true; pts += 260 - k; } }
        for (const w of B.waves) { const t = k * STEP - Math.max(0, w.wait); if (t > 0 && Math.abs(w.x + w.d * 195 * t - x) < 12 && y > floor - 14) return pts - 1000 + k; }
        if (Math.abs(fx - x) < (B.phase === 1 ? 20 : 15) && Math.abs(fy - y) < 23) return pts - 1000 + k;
      }
      return pts - (B.phase === 2 && !B.trail.length && a === 0 ? 50 : 0) - Math.abs(Math.abs(x - c) - (B.phase === 1 ? 150 : 60)) * .05 - (j >= 0 ? 1 : 0);
    },
    /** @param {any} r @param {any} _A */
    draw(r, _A) {
      const b = r.batch, f = Math.floor(sim.tick / 5); if (!B.met || B.gone) return;
      if (B.phase === 2 && B.on) { b.style(ST.back); for (let i = 4; i < B.trail.length; i += 6) { const p = B.trail[i]; b.rect(Math.round(p.x) - 2, Math.round(p.y) - 20, 5, 5, i % 12 < 6 ? MAG : PLUM); b.rect(Math.round(p.x) - 3, Math.round(p.y) - 14, 7, 9, i % 12 < 6 ? PLUM : MAG); } }      // the way it is going to take: his own
      const L = B.look, dark = B.phase === 2, hit = B.flash > 0, pose = L.air ? 'jump' : Math.abs(L.v) > 20 ? `w${Math.floor(sim.tick / 6) % 4}` : 'stand';
      b.style(dark ? ST.him : ST.twin); drawHim(b, pose, B.mx, B.my, 1, { face: 2, dark, flash: hit && f % 2 > 0, flip: L.d < 0, mad: hit ? 1 : hash(f >> 1, 9) < .2 ? .7 : 0, f });
      r.addLight({ x: B.mx, y: B.my - 16, color: [1, .05, .4], intensity: dark ? .5 : .08, radius: 70, kind: 'point', soft: true });
      if (B.phase === 1 && B.on) { b.style(ST.back); for (let y = 40; y < floor; y += 12) b.rect(c - 1, y + (f % 12), 2, 6, hash(y, f) > .9 ? MAG : CYAN); }
      for (const w of B.waves) { b.style(ST.glow); if (w.wait > 0) { b.rect(c - 14, floor - 3, 28, 3, f % 2 ? MAG : INK); continue; } for (let i = 0; i < 4; i++) { const h = 12 - i * 3; b.rect(Math.round(w.x - w.d * i * 4) - 2, floor - h, 4, h, (i + f) % 2 ? MAG : INK); } }
    },
    /** the pen @param {any} r */
    ink(r) {
      const fx = r.fx, f = Math.floor(sim.tick / 4);
      for (const s of B.strikes) {
        const x = s.x - 18;
        if (s.t > 0) { const full = s.full, u = Math.max(0, Math.min(1, 1 - s.t / full)), w = Math.round(36 * u), hot = s.t < .4 && f % 2; for (let y = 44; y < floor; y += 10) { fx.rect(x, y + (f % 10), 1, 5, MAG, .9); fx.rect(x + 35, y + (f % 10), 1, 5, MAG, .9); } fx.rect(x, 40, 36, floor - 40, MAG, hot ? .3 : .08 + u * .1); fx.rect(x + 18 - (w >> 1), floor - 4, w, 4, hot ? WHITE : MAG, 1); const tip = 30 + Math.round(u * 26); fx.rect(s.x - 7, 0, 15, Math.max(1, tip - 14), INK, 1); fx.rect(s.x - 5, 0, 11, Math.max(1, tip - 16), GOLD, 1); fx.rect(s.x - 5, 0, 3, Math.max(1, tip - 16), WHITE, .5); for (let k = 0; k < 7; k++) { fx.rect(s.x - 7 + k, tip - 14 + k * 2, 15 - k * 2, 2, INK, 1); if (k < 5) fx.rect(s.x - 5 + k, tip - 14 + k * 2, 11 - k * 2, 2, WHITE, 1); } }
        else { for (let k = 0; k < 9; k++) { const w = 4 + Math.floor(hash(f + k, s.x) * 10); fx.rect(x + Math.floor(hash(k, f + s.x) * (36 - w)), 0, w, floor, k % 3 ? INK : MAG, 1); } fx.rect(x - 4, floor - 5, 44, 5, MAG, 1); }
      }
    },
    /** @param {any} ui @param {any} u */
    hud(ui, u) { if (!B.on) return; ui.rect(320 - o.hp * 17 - 8, 0, o.hp * 34 + 14, 40, INK, .9); u.text(B.phase === 1 ? 'YOU?' : 'YOU.', 320, 6, MAG); for (let i = 0; i < o.hp; i++) { ui.rect(320 - o.hp * 17 + i * 34, 26, 30, 8, INK, 1); ui.rect(321 - o.hp * 17 + i * 34, 27, 28, 6, i < B.hp ? MAG : R_DARK[2], 1); } },
  };
  return B;
}

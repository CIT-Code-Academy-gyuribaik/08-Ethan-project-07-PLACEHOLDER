// @ts-check
// The last fight: the picture of him. It cannot be hit, because what hurts one of them hurts both.
//   phase 1  MIRROR  it stands where his reflection would be. A pen stabs the floor: stand where only IT gets hit
//   phase 2  ECHO    it runs his own path one second behind him. Keep moving, and lead it under the pen
import { prop } from './props.js';
import { hash, MAG, CYAN, WHITE, INK, PLUM, R_DARK, ST, GOLD } from './kit.js';
import { drawHim } from './paper.js'; import { stampText, measure, FONT_TINY } from './engine/ui/font.js';
const DELAY = 54, LIVE = [.3, .5], SLOT = 40;

/** THE "YOU?" BAR, drawn from the user's design: a pink bar in a thorny plum frame, a name plate on top with a dash for each hp,
 * three hanging blades on each side and a sparkle at each end. @param {any} ui @param {any} u @param {string} name @param {number} hp @param {number} max @param {boolean} hit @param {number} t @param {boolean} two  PHASE 2 (the user's second picture): crimson, flames, two blades, drips */
let shown = -1, was = false, pink = 0, lastT = 0;
function bar(ui, u, name, hp, max, hit, t, two) {
  const dt = Math.min(.1, Math.max(0, t - lastT)); lastT = t;
  if (two && !was) { shown = 0; pink = .5; } was = two;   /* feedback 4: phase 2 flashes the screen magenta and the bar refills */
  if (pink > 0) { ui.rect(0, 0, 640, 360, MAG, pink * .9); pink -= dt; }
  const P = two ? 0xd8305c : 0xe8709a, P2 = two ? 0xff6a8e : 0xf6a8c8, FL = 0xd04a86, PL = 0x7a4a72, PD = 0x3a1c36, K = INK, R = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h, /** @type {number} */ c) => ui.rect(Math.round(x), Math.round(y), w, h, c, 1);
  const L = 140, W = 360, Y = 46, H = 14, cx = 320; shown = shown < 0 || shown > max ? hp : shown + Math.sign(hp - shown) * Math.min(Math.abs(hp - shown), Math.max(.06, Math.abs(hp - shown) * .12));
  const star = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ s) => { R(x - 1, y - s, 2, s * 2, P); R(x - s, y - 1, s * 2, 2, P); R(x - 2, y - 2, 4, 4, P2); };
  // a dark backing, like the black in the user's picture (the grid is white paper)
  for (let i = 0; i < 6; i++) ui.rect(96 + i * 4, 0, 448 - i * 8, 80 - i * 2, K, .22 + i * .12);
  // the hanging blades, three each side
  for (const sx of [-1, 1]) for (let i = two ? 1 : 0; i < 3; i++) { const x = cx + sx * (two ? 50 + i * 44 : 118 + i * 34), y = 6 + (i === 1 ? 2 : 0); R(x - 3, y, 6, 2, PL); R(x - 2, y + 2, 4, 14, K); R(x - 2, y + 2, 1, 14, PL); R(x + 1, y + 2, 1, 14, PL); star(x, y + 22, 3); if (i === 1) R(x - 1, y + 16, 2, 2, P); }
  // the bar: a plum frame with thorns at both ends
  R(L - 4, Y - 4, W + 8, H + 8, K); R(L - 2, Y - 2, W + 4, 2, PL); R(L - 2, Y + H, W + 4, 2, PL); R(L - 4, Y, 2, H, PL); R(L + W + 2, Y, 2, H, PL);
  R(L, Y, W, H, 0x1e0c22); const fw = Math.max(0, Math.round(W * shown / max));
  for (let i = fw + 4; i < W - 2; i += 6) for (let j = 0; j < H; j += 2) { const h = hash(i * 13 + j, Math.floor(t * 6)); if (h < .16) R(L + i, Y + j, h < .05 ? 4 : 2, 2, h < .05 ? 0x4a1c4a : 0x30163a); }   /* feedback 2: the empty part is darker, with a corrupted flicker */ R(L, Y, fw, H, hit && shown > hp - .01 ? 0xffffff : P);   /* white on a hit, not while it refills */ if (fw > 4) { R(L + 2, Y + 2, fw - 4, 2, P2); R(L, Y + H - 2, fw, 2, two ? 0x8a1838 : 0xb04870); }
  if (two && fw > 8 && fw < W) for (let j = 0; j < H; j += 2) R(L + fw, Y + j, 2 + ((j * 7 + Math.floor(t * 9)) % 5) * 2, 2, (j / 2) % 2 ? 0x8a1838 : P);   /* a ragged end */
  /* flames: little pink licks that flicker, phase 2 only */ const flame = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ h, /** @type {number} */ d) => { if (!two) return; const k = Math.floor(t * 8 + x) % 3; for (let i = 0; i < h; i += 2) R(x + d * Math.round(Math.sin(i * .5 + k) * 3) - 2, y - i, Math.max(2, 10 - i / 2), 2, i < h / 3 ? 0x8a1838 : i < h * .7 ? FL : P2); };
  for (const sx of [-1, 1]) { flame(cx + sx * 74, 34, 22, sx); flame(cx + sx * 94, 44, 14, sx); flame(cx + sx * 46, 14, 14, -sx); flame(L + (sx < 0 ? -14 : W + 12), Y - 2, 20, sx); flame(L + (sx < 0 ? -26 : W + 24), Y + 8, 12, sx); if (two) for (const q of [0, 6, 10]) R(cx + sx * (W / 2 - 14 - q), Y + H + 4, 2, 8 + (q % 4) * 3 + (Math.floor(t * 2 + q) % 2) * 2, q ? PL : FL); }   /* and drips under the ends */
  for (const sx of [-1, 1]) { const ex = sx < 0 ? L - 4 : L + W + 4;
    for (let i = 0; i < 6; i++) { R(ex + sx * (2 + i * 3), Y - 6 - i * 3, 2, 2, PL); R(ex + sx * (2 + i * 3), Y + H + 4 + i * 3, 2, 2, PL); }   /* thorny curls up and down */
    R(ex + sx * 10, Y - 14, 2, 4, PL); R(ex + sx * 10, Y + H + 10, 2, 4, PL); star(ex + sx * 22, Y + H / 2, 6); }
  for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) R(cx + sx * (60 + i * 8), Y + H + 4 + (i % 2) * 2, 4, 2, PL);   /* little thorns under the bar */
  star(cx, Y + H + 12, 5);
  if (two) for (let i = 0; i < 14; i++) { const a = hash(i, 7), x = L - 20 + a * (W + 40), y = Y + H + 6 - ((t * (14 + a * 16) + i * 9) % 70); R(x + Math.sin(t * 2 + i) * 3, y, i % 3 ? 2 : 3, i % 3 ? 2 : 3, i % 2 ? P2 : FL); }   /* feedback 3: pink bits float up around the bar */
  // the name plate
  const pw = 150, px = cx - pw / 2, py = 8, ph = 36; R(px - 2, py, pw + 4, ph, K); R(px, py - 2, pw, 2, PL); R(px, py + ph, pw, 2, PL); R(px - 4, py + 2, 2, ph - 4, PL); R(px + pw + 2, py + 2, 2, ph - 4, PL); R(px, py, pw, ph, 0x1a0e1a);
  for (const sx of [-1, 1]) for (let i = 0; i < 5; i++) R(cx + sx * (pw / 2 + 4 + i * 3), py + ph - 2 - i * 4 + (i > 2 ? 6 : 0), 2, 2, PL);   /* curls from the plate down to the bar */
  star(cx, py - 4 + Math.round(Math.sin(t * 3)), two ? 9 : 6); if (two) R(cx - 1, py - 16, 2, 6, P);
  u.text(name, cx, py + (two ? 2 : 5), P); if (two) { const T = '- PHASE 2 -', w = measure(T, FONT_TINY); stampText({ put: (/** @type {number} */ X, /** @type {number} */ Y2, /** @type {number} */ c) => ui.rect(X, Y2, 1, 1, c, 1) }, T, Math.round(cx - w / 2), py + 19, { color: P2, font: FONT_TINY }); }
  const dw = 13, gap = 5, all = max * dw + (max - 1) * gap; for (let i = 0; i < max; i++) R(cx - all / 2 + i * (dw + gap), py + ph - 7, dw, 3, i < hp ? P : PD);
}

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
      for (const w of B.waves) { b.style(ST.glow); if (w.wait > 0) { b.rect(c - 14, floor - 3, 28, 3, f % 2 ? MAG : INK); continue; }  prop(b, 'shock', w.x, floor, w.d, f % 2, 1); }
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
    hud(ui, u) { if (!B.on) return; bar(ui, u, B.phase === 1 ? 'YOU?' : 'YOU.', B.hp, o.hp, B.flash > 0, sim.t, B.phase > 1); },   /* the user's own bar design (2026-12-29 screenshot) */
  };
  return B;
}

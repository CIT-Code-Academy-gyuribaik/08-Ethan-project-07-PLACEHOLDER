// @ts-check
// The cutter (X: ahead, with UP above him, with DOWN in the air below him, and then he bounces), his hearts, the mobs the
// devs throw at him, the arenas, and everything else that can be cut: paper, ropes, wires.
//   def.mobs    [kind, x, y, range]            kinds: crawl, fly, spit, fix (a boss)
//   def.arenas  [{ x0, x1, waves: [[mob…]…], name?, won? }]   shut until every wave is gone
//   def.cuts    [{ kind: 'sheet' | 'tear' | 'rope' | 'wire', x, y, w, h, n, done?, plank?: [x, y, w], ok? }]
import { font, FONT_UI, FONT_BOLD, scaleFont } from './engine/pixelcore.js';
import { hash, MAG, CYAN, WHITE, INK, PLUM, GOLD, SEA, STEEL, R_DARK, ASH, OCHRE, SCARF, ST } from './kit.js';
const TEXT = scaleFont(FONT_UI, 2); void FONT_UI; void FONT_BOLD;
export const HEARTS = 3;
const HP = /** @type {Record<string, number>} */ ({ crawl: 2, fly: 1, spit: 3, fix: 18 }), TALL = /** @type {Record<string, number>} */ ({ crawl: 15, fly: 16, spit: 30, fix: 40 }), WIDE = /** @type {Record<string, number>} */ ({ crawl: 10, fly: 11, spit: 8, fix: 17 });
const WIRE = /** @type {Record<string, number>} */ ({ pink: MAG, blue: CYAN, gold: GOLD, white: WHITE });
const FRAGILE = new Set(['mob', 'shot', 'glitch', 'thorns', 'shock', 'deleted', 'crushed']);      // costs a heart; the rest is the end of him
/** @param {any} sim @param {any} def @param {{ powers: Set<string> }} RUN */
export function createFight(sim, def, RUN) {
  let n = 0;
  /** @param {any[]} q */
  const mob = ([k, x, y, r = 60], arena = -1) => ({ k, x, y, hx: x, hy: y, r, hp: HP[k], f: 0, s: 'wait', t: .6 + (n++ % 3) * .4, vx: 0, vy: 0, d: -1, flash: 0, arena, dead: false, n: 0, called: false });
  const F = {
    hp: HEARTS, t: 0, cool: 0, dir: 'side', face: 1, seen: /** @type {Set<any>} */ (new Set()), mobs: /** @type {any[]} */ ([]), shots: /** @type {any[]} */ ([]), waves: /** @type {any[]} */ ([]), bits: /** @type {any[]} */ ([]),
    cuts: (def.cuts ?? []).map((/** @type {any} */ c) => ({ ...c, left: c.n ?? 1, shake: 0, gone: false, wall: null })), arena: -1, wave: 0, won: new Set(), walls: /** @type {any[]} */ ([]), kills: 0,
    armed() { return RUN.powers.has('cutter'); },
    start(/** @type {number} */ from) { for (const c of F.cuts) { if (c.x < from - 8) F.sever(c, true); else if (c.kind === 'shutter') { c.drop = 0; c.on = false; } else if (c.kind === 'sheet' || c.kind === 'tear') c.wall = sim.world.addSolid(c.x, 0, c.w, c.y + c.h); } (def.arenas ?? []).forEach((/** @type {any} */ a, /** @type {number} */ i) => { if (a.x1 < from) F.won.add(i); }); F.fill(from); },
    fill(/** @type {number} */ from) { F.mobs = (def.mobs ?? []).filter((/** @type {any[]} */ q) => q[1] > from - 40).map((/** @type {any[]} */ q) => mob(q)); },
    /** something is cut through @param {any} c @param {boolean} [quiet] */
    sever(c, quiet = false) {
      if (c.gone) return; c.gone = true; if (c.wall) { sim.world.removeSolid(c.wall); c.wall = null; } if (c.plank) { const [x, y, w] = c.plank; sim.world.addSolid(x, y, w, 8, { oneWay: true }); c.fall = quiet ? 0 : 1; }
      if (!quiet) { sim.sound('hit'); sim.cam.addTrauma(.25); F.dust(c.x + c.w / 2, c.y + c.h / 2, 16, WHITE); c.done?.(sim, c); } },
    dust(/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ k, /** @type {number} */ c, c2 = c) { for (let i = 0; i < k; i++) F.bits.push({ x, y, vx: (hash(i, F.bits.length + k) - .5) * 260, vy: -40 - hash(F.bits.length, i) * 170, t: .5 + hash(i, 4) * .3, c: i % 2 ? c : c2 }); },
    /** true: it only cost him a heart @param {string} why */
    hurt(why) {
      if (!def.hearts || !FRAGILE.has(why)) return false; if (F.hp <= 1) { F.hp = 0; return false; }
      F.hp--; sim.safe = 1.3; sim.sound('hurt'); sim.cam.addTrauma(.45); const near = F.mobs.filter((m) => !m.dead).sort((a, b) => Math.abs(a.x - sim.ctl.anim.x) - Math.abs(b.x - sim.ctl.anim.x))[0], d = near && Math.abs(near.x - sim.ctl.anim.x) < 60 ? Math.sign(sim.ctl.anim.x - near.x) || 1 : -sim.ctl.facing || -1;
      sim.ctl.vx = d * 170; sim.ctl.vy = Math.min(sim.ctl.vy, why === 'thorns' ? -250 : -170); sim.moves.dash = 0; return true; },
    heal() { F.hp = HEARTS; },
    respawn() { F.heal(); for (const c of F.cuts) if (c.kind === 'shutter') { if (c.wall) sim.world.removeSolid(c.wall); c.wall = null; c.drop = 0; c.on = false; c.gone = false; c.left = c.n; } F.t = 0; F.shots = []; F.waves = []; F.shut(); F.arena = -1; F.fill(sim.ctl.anim.x); },
    shut() { for (const w of F.walls) sim.world.removeSolid(w); F.walls = []; },
    /** @param {number} i */
    enter(i) { const a = def.arenas[i]; F.arena = i; F.wave = 0; F.walls = [sim.world.addSolid(a.x0 - 8, 0, 8, 360), sim.world.addSolid(a.x1, 0, 8, 360)]; F.mobs = F.mobs.filter((m) => m.x < a.x0 || m.x > a.x1); F.mobs.push(...a.waves[0].map((/** @type {any[]} */ q) => mob(q, i))); sim.music.mode(a.name ? 'rival' : 'boss'); sim.sound('growl'); if (a.hint && !sim.told.has(a)) { sim.told.add(a); sim.hint(a.hint); } },
    /** @param {any} m @param {number} d @param {number} k */
    hit(m, d, k) {
      m.hp -= 1; m.flash = .14; sim.sound('hit', { pitch: 1 + k * .1 }); sim.cam.addTrauma(m.k === 'fix' ? .12 : .18); F.dust(m.x, m.y - TALL[m.k] / 2, 5, MAG, CYAN); if (m.k !== 'fix' && m.k !== 'spit') { m.x += d * 14; m.kx = d * 90; }
      if (m.hp <= 0) { m.dead = true; F.kills++; if (m.heart && F.hp < HEARTS) { F.hp++; sim.sound('pickup'); F.dust(sim.ctl.anim.x, sim.ctl.anim.y - 20, 8, 0xff5a6a); } sim.sound('explosion', { pitch: m.k === 'fix' ? .7 : 1.3 }); sim.cam.addTrauma(m.k === 'fix' ? 1 : .3); F.dust(m.x, m.y - TALL[m.k] / 2, m.k === 'fix' ? 60 : 18, MAG, CYAN); } },
    /** where the blade is now [x0, y0, x1, y1] @param {any} A */
    blade(A) { return F.dir === 'up' ? [A.x - 18, A.y - 66, A.x + 18, A.y - 14] : F.dir === 'down' ? [A.x - 16, A.y - 6, A.x + 16, A.y + 26] : F.face > 0 ? [A.x - 4, A.y - 34, A.x + 38, A.y + 1] : [A.x - 38, A.y - 34, A.x + 4, A.y + 1]; },
    /** @param {number} dt @param {any} A @param {any} input */
    update(dt, A, input) {
      F.cool = Math.max(0, F.cool - dt); if (F.t > 0) F.t--;
      if (F.armed() && F.cool <= 0 && sim.ctl.anim.state !== 'climb' && input.pressed('cut')) { F.t = 10; F.cool = .28; F.face = sim.ctl.facing || 1; F.dir = input.down('up') ? 'up' : input.down('down') && !A.grounded ? 'down' : 'side'; F.seen.clear(); sim.sound('whoosh', { pitch: 1.4, gain: .5 }); }
      const K = F.t > 2 ? F.blade(A) : null, inB = (/** @type {number} */ a, /** @type {number} */ b, /** @type {number} */ c, /** @type {number} */ d) => !!K && a < K[2] && c > K[0] && b < K[3] && d > K[1];
      const pogo = () => { if (F.dir === 'down') { sim.ctl.vy = -300; sim.ctl.body.rising = true; sim.moves.spent = sim.moves.twice = false; } };
      // what can be cut. One swing cuts one wire: the nearest
      if (K) {
        /** @type {any} */ let wire = null;
        for (const c of F.cuts) { if (c.gone || F.seen.has(c) || (c.kind === 'shutter' && !c.wall) || !inB(c.x, c.y, c.x + c.w, c.y + c.h)) continue; if (c.kind === 'wire') { if (!F.seen.has('wire') && (!wire || Math.abs(c.x - A.x) < Math.abs(wire.x - A.x))) wire = c; continue; } F.seen.add(c); c.shake = .2; if (--c.left <= 0) F.sever(c); else { sim.sound('hit', { pitch: .8 }); F.dust(F.face > 0 ? c.x : c.x + c.w, A.y - 14, 7, WHITE); } }
        if (wire) { F.seen.add('wire'); wire.ok ? F.sever(wire) : F.trap(wire); }
        if (F.dir === 'down' && !F.seen.has('pogo')) for (const [a, b, y] of def.thorns) if (inB(a, y - 10, b, y)) { F.seen.add('pogo'); sim.safe = Math.max(sim.safe, .25); sim.sound('hit', { pitch: 1.5 }); pogo(); break; }
      }
      F.shots = F.shots.filter((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.t -= dt; if (inB(s.x - 5, s.y - 5, s.x + 5, s.y + 5)) { F.dust(s.x, s.y, 5, GOLD, WHITE); sim.sound('hit', { pitch: 1.7 }); pogo(); return false; } if (Math.abs(s.x - A.x) < 8 && s.y > A.y - 26 && s.y < A.y + 2) { sim.die('shot'); return false; } return s.t > 0; });
      F.waves = F.waves.filter((w) => { w.x += w.d * 170 * dt; w.l -= 170 * dt; if (Math.abs(w.x - A.x) < 8 && A.y > w.y - 11 && A.y < w.y + 6) sim.die('shock'); return w.l > 0; });
      for (const m of F.mobs) {
        if (m.dead) continue; const near = m.arena >= 0 || Math.abs(m.x - A.x) < 290; m.flash = Math.max(0, m.flash - dt); if (!near && m.f === 0) continue;
        if (m.f < 1) { m.f = Math.min(1, m.f + dt / .7); if (m.f === 1) sim.sound('land_hard', { x: m.x, y: m.y, pitch: 1.4 }); continue; }
        F.think(m, dt, A);
        const h = TALL[m.k], w = WIDE[m.k]; if (K && !F.seen.has(m) && inB(m.x - w, m.y - h, m.x + w, m.y)) { F.seen.add(m); F.hit(m, Math.sign(m.x - A.x) || F.face, F.seen.size); pogo(); }
        if (!m.dead && Math.abs(m.x - A.x) < w + 4 && A.y > m.y - h + 2 && A.y - 22 < m.y) sim.die('mob');
      }
      F.mobs = F.mobs.filter((m) => !m.dead);
      for (const b of F.bits) { b.vy += 620 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt; } F.bits = F.bits.filter((b) => b.t > 0); for (const c of F.cuts) { c.shake = Math.max(0, c.shake - dt); if (c.fall) c.fall = Math.max(0, c.fall - dt * 3); }
      for (const c of F.cuts) if (c.kind === 'shutter' && !c.gone && !c.wall) {                // a door that comes down
        if (!c.on && A.x > c.x - c.far && A.x < c.x) { c.on = true; sim.sound('growl', { gain: .4 }); } if (!c.on) continue; if ((c.drop += dt / c.t) < .93) continue;
        c.drop = 1; c.left = c.n; if (Math.abs(A.x - c.x - 7) < 14) sim.place(c.x + 22, A.y, true); c.wall = sim.world.addSolid(c.x, 0, c.w, c.h); sim.sound('land_hard'); sim.cam.addTrauma(.3); }
      // the arenas
      if (sim.dead > 0) return;
      if (F.arena < 0) (def.arenas ?? []).forEach((/** @type {any} */ a, /** @type {number} */ i) => { if (!F.won.has(i) && A.x > a.x0 + 24 && A.x < a.x1 - 24 && A.grounded && F.arena < 0) F.enter(i); });
      else if (!F.mobs.some((m) => m.arena === F.arena)) { const i = F.arena, a = def.arenas[i]; if (++F.wave < a.waves.length) F.mobs.push(...a.waves[F.wave].map((/** @type {any[]} */ q) => mob(q, i))); else { F.won.add(i); F.arena = -1; F.shut(); F.shots = []; F.waves = []; F.heal(); sim.sound('power_up'); sim.music.mode(def.music); a.won?.(sim); if (sim.demo) sim.plan(); } }
    },
    /** the wrong wire @param {any} c */
    trap(c) { c.shake = .5; sim.sound('error'); sim.cam.addTrauma(.4); sim.tell(['DEV', ['wrong wire.', 'nope.', 'ha. wrong one.'][F.kills % 3]]); if (F.mobs.filter((m) => m.called).length < 3) { const m = mob(['crawl', c.x + 60, 320, 90]); m.called = true; F.mobs.push(m); } },
    /** @param {any} m @param {number} dt @param {any} A */
    think(m, dt, A) {
      const dx = A.x - m.x, dy = A.y - m.y; m.t -= dt; if (m.kx) { m.x += m.kx * dt; m.kx *= .85; if (Math.abs(m.kx) < 8) m.kx = 0; }
      const a = m.arena >= 0 ? def.arenas[m.arena] : null, lo = a ? a.x0 + 14 : m.hx - m.r, hi = a ? a.x1 - 14 : m.hx + m.r;
      if (m.k === 'crawl') { const on = Math.abs(dx) < 190 && Math.abs(dy) < 60; if (on && m.t <= 0) { m.d = Math.sign(dx) || 1; m.t = .35; } m.x += m.d * (on ? 82 : 32) * dt; if (m.x < lo || m.x > hi) { m.x = Math.max(lo, Math.min(hi, m.x)); m.d = -m.d; m.t = .5; } }
      else if (m.k === 'fly') {
        if (m.s === 'wait') { m.x += (m.hx + Math.sin(sim.t * 1.4 + m.hx) * 26 - m.x) * .06; m.y += (m.hy + Math.sin(sim.t * 2.6 + m.hx) * 8 - m.y) * .06; if (Math.abs(dx) < 170 && m.t <= 0) { m.s = 'aim'; m.t = .44; sim.sound('ui_select', { pitch: .8 }); } }
        else if (m.s === 'aim') { if (m.t <= 0) { const d = Math.hypot(dx, dy - 10) || 1; m.vx = dx / d * 265; m.vy = (dy - 10) / d * 265; m.s = 'dive'; m.t = Math.min(.95, d / 265 + .2); } }
        else if (m.s === 'dive') { m.x += m.vx * dt; m.y += m.vy * dt; if (m.y > 318) m.y = 318; if (m.t <= 0) { m.s = 'wait'; m.t = 1.1; } }
        m.x = Math.max(lo - (a ? 0 : 130), Math.min(hi + (a ? 0 : 130), m.x));
      } else if (m.k === 'spit') { m.d = Math.sign(dx) || 1; if (m.t <= 0 && Math.abs(dx) < 270) { if (m.s === 'wait') { m.s = 'aim'; m.t = .5; } else { m.s = 'wait'; m.t = 1.3; const d = Math.hypot(dx, dy) || 1; F.shots.push({ x: m.x + m.d * 10, y: m.y - 20, vx: dx / d * 175, vy: (dy + 8) / d * 175, t: 2.6 }); sim.sound('blip', { pitch: .6 }); } } }
      else F.boss(m, dt, A, dx, lo, hi);
    },
    /** THE FIX: the devs' own repair robot. It leaps, throws plasters, then is out of breath; at half strength it calls help */
    boss(/** @type {any} */ m, /** @type {number} */ dt, /** @type {any} */ A, /** @type {number} */ dx, /** @type {number} */ lo, /** @type {number} */ hi) {
      const rage = m.hp <= HP.fix / 2 ? 1 : 0, floor = m.hy; if (m.s !== 'leap' && m.s !== 'rush') m.d = Math.sign(dx) || 1;
      if (m.s === 'wait' && m.t <= 0) { const q = m.n++ % 4; if (rage && !m.called) { m.called = true; sim.sound('growl'); sim.tell(['DEV', 'more. send MORE.']); F.mobs.push(...[['crawl', lo + 30, floor, 90], ['fly', hi - 60, 220, 90]].map((q) => ({ ...mob(q, m.arena), heart: true })));      // each of them has a heart in it
        } if (q === 3) { m.s = 'tired'; m.t = 1.6 - rage * .3; sim.sound('error'); } else if (q === 1) { m.s = 'throw'; m.t = .5; m.left = 4 + rage; } else if (q === 2 && rage) { m.s = 'aim'; m.t = .6; } else { m.s = 'leap'; m.vy = -390; m.vx = Math.max(-230, Math.min(230, dx / .84)); sim.sound('jump', { pitch: .5 }); } }
      else if (m.s === 'leap') { m.vy += 900 * dt; m.y += m.vy * dt; m.x += m.vx * dt; if (m.y >= floor) { m.y = floor; m.s = 'wait'; m.t = .55 - rage * .15; sim.cam.addTrauma(.4); sim.sound('land_hard', { x: m.x, y: floor }); for (const d of [-1, 1]) F.waves.push({ x: m.x + d * 20, y: floor, d, l: 180 }); } }
      else if (m.s === 'throw' && m.t <= 0) { const low = m.left % 2; F.shots.push({ x: m.x + m.d * 18, y: floor - (low ? 9 : 38), vx: m.d * (165 + rage * 25), vy: 0, t: 3 }); sim.sound('blip', { pitch: .7 }); m.t = .55; if (--m.left <= 0) { m.s = 'wait'; m.t = .8; } }
      else if (m.s === 'aim' && m.t <= 0) { m.s = 'rush'; m.t = 1.6; m.vx = m.d * 300; sim.sound('growl'); }
      else if (m.s === 'rush') { m.x += m.vx * dt; if (m.x <= lo + 4 || m.x >= hi - 4 || m.t <= 0) { m.s = 'tired'; m.t = 1.5; m.n = 0; sim.cam.addTrauma(.5); sim.sound('land_hard'); } }
      else if (m.s === 'tired' && m.t <= 0) { m.s = 'wait'; m.t = .3; }
      m.x = Math.max(lo + 4, Math.min(hi - 4, m.x));
    },
    /** the autopilot: true when the fight is in its hands @param {any} p @param {any} A */
    bot(p, A) {
      const set = (/** @type {number} */ go, /** @type {boolean} */ jump, /** @type {boolean} */ cut, up = false) => { p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.set('cut', cut && sim.tick % 4 < 2); p.set('up', up); p.update(); return true; };
      if (!F.armed()) return false;
      const own = F.arena >= 0, l = F.mobs.filter((m) => !m.dead && (own ? m.arena === F.arena : m.f > 0 && Math.abs(m.x - A.x) < 62 && Math.abs(m.y - A.y) < 44)).sort((a, b) => Math.abs(a.x - A.x) - Math.abs(b.x - A.x)), m = l[0];
      const c = F.cuts.find((/** @type {any} */ q) => !q.gone && (q.kind !== 'wire' || q.ok) && (q.kind !== 'shutter' || q.wall) && q.x + q.w > A.x + 2 && q.x - A.x < (q.kind === 'wire' ? 10 : 24));
      const shot = F.shots.find((s) => (A.x - s.x) * s.vx > 0 && Math.abs(s.x - A.x) < 44 && Math.abs(s.y - A.y + 12) < 24), wave = F.waves.some((w) => (A.x - w.x) * w.d > 0 && Math.abs(A.x - w.x) < 36);
      if (!m && !own) { if (c && A.grounded && sim.hold <= 0) return set(A.facing < 0 ? 1 : 0, false, true); p.set('cut', false); p.set('up', false); return false; }
      if (m && !own && (!A.grounded || Math.abs(m.x - A.x) > 42)) { p.set('cut', Math.abs(m.x - A.x) < 46 && sim.tick % 4 < 2); p.set('up', false); return false; }
      if (!m) return set(0, false, false); const dx = m.x - A.x, d = Math.abs(dx), s = Math.sign(dx) || 1, high = m.y < A.y - 44, turn = A.facing !== s;
      if (shot && m.k === 'fix') return set(0, A.vy < 0 || (A.grounded && shot.y > A.y - 20), shot.y < A.y - 20); if (shot && Math.sign(shot.x - A.x) === A.facing) return set(0, false, true); if (wave && A.grounded) return set(0, true, false);
      if (m.k === 'fix' && m.s !== 'tired') { const a = def.arenas[F.arena], room = s > 0 ? A.x - a.x0 : a.x1 - A.x; if (m.s === 'leap' && d < 70) return set(room > 40 ? -s : s, false, false); if (m.s === 'rush') return set(A.grounded ? 0 : s, d < 92 || A.vy < 0, false); if (d > 60) return set(d > 120 ? s : 0, A.vy < 0, false); return set(turn ? s : d < 34 && room > 40 ? -s : 0, A.vy < 0, d < 44 && !turn); }
      if (high) return set(d > 14 && own ? s : 0, false, d < 22, true);
      return set(turn ? s : d > 38 ? (own ? s : 0) : d < 20 ? -s : 0, A.vy < 0, d < 46 && !turn);
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      const b = r.batch, f = Math.floor(sim.tick / 5), X = sim.cam.x, on = (/** @type {number} */ x) => x > X - 60 && x < X + 700;
      for (const c of F.cuts) if (on(c.x)) {
        const j = c.shake > 0 ? (f % 2 ? 2 : -2) : 0, x = c.x + j;
        if (c.gone) { if (c.plank) { const [px, py, w] = c.plank, up = Math.round((c.fall ?? 0) ** 2 * 80); b.style(ST.solid); b.rect(px, py - up, w, 8, OCHRE[1]); b.rect(px, py - up, w, 2, OCHRE[3]); for (let i = 12; i < w; i += 24) b.rect(px + i, py - up, 2, 8, OCHRE[0]); } else if (c.kind === 'wire') { b.style(ST.prop); b.rect(x, c.y - 60, 4, 70, WIRE[c.color]); b.rect(x, c.y + c.h - 12, 4, 12, WIRE[c.color]); } continue; }
        if (c.kind === 'wire') { b.style(ST.glow); b.rect(x - 1, c.y - 60, 6, c.h + 60, INK); b.rect(x, c.y - 60, 4, c.h + 60, WIRE[c.color]); b.rect(x + 1, c.y - 60, 1, c.h + 60, WHITE); continue; }
        if (c.kind === 'rope') { b.style(ST.solid); for (let y = 0; y < c.y + c.h; y += 6) b.rect(x + (y % 12 ? 0 : 1), y, 4, 6, OCHRE[y % 12 ? 2 : 1]); if (c.plank) { const [px, py, w] = c.plank; b.rect(px, py - 80, w, 8, OCHRE[1]); b.rect(px, py - 80, w, 2, OCHRE[3]); for (const q of [px + 2, px + w - 5]) b.rect(q, 0, 2, py - 80, OCHRE[2]); } b.style(ST.glow); for (let y = c.y; y < c.y + c.h; y += 8) b.rect(x - 4, y, 12, 2, MAG); continue; }
        if (c.kind === 'shutter') { const h = Math.round(18 + c.drop * (c.h - 18)); b.style(ST.solid); b.rect(x - 5, 0, c.w + 10, 14, R_DARK[3]); b.rect(x, 0, c.w, h, INK); b.rect(x + 1, 0, c.w - 2, h - 1, STEEL[1]); for (let y = h % 12; y < h - 4; y += 12) b.rect(x + 1, y, c.w - 2, 2, STEEL[0]); b.style(ST.glow); for (let i = 0; i < c.w; i += 4) b.rect(x + i, h - 5, 2, 4, f % 2 ? GOLD : MAG); const cut = (c.n - c.left) / c.n; if (c.wall && cut > 0) b.rect(x + 5, c.h - Math.round(cut * 120), 4, Math.round(cut * 120), WHITE); continue; }
        const torn = c.kind === 'tear'; b.style(ST.solid); b.rect(x, 0, c.w, c.y + c.h, torn ? ASH[2] : ASH[3]); b.rect(x, 0, 2, c.y + c.h, INK); b.rect(x + c.w - 2, 0, 2, c.y + c.h, INK);
        b.style(ST.glow); for (let y = 8; y < c.y + c.h; y += 12) b.rect(x + (c.w >> 1) - 1, y, 3, 7, torn ? INK : MAG); const cut = (c.n - c.left) / c.n; if (cut > 0) b.rect(x + (c.w >> 1) - 3, c.y + c.h - Math.round(cut * 200), 7, Math.round(cut * 200), INK);
      }
      for (const m of F.mobs) if (on(m.x) && m.f > 0) F.figure(b, r, m, f);
      b.style(ST.glow);
      for (const s of F.shots) { const x = Math.round(s.x), y = Math.round(s.y); b.rect(x - 5, y - 5, 10, 10, INK); b.rect(x - 4, y - 4, 8, 8, f % 2 ? MAG : GOLD); b.rect(x - 2, y - 2, 4, 4, WHITE); r.addLight({ x, y, color: [1, .4, .3], intensity: .3, radius: 30, kind: 'point', soft: true }); }
      for (const w of F.waves) for (let i = 0; i < 4; i++) { const h = 12 - i * 3; b.rect(Math.round(w.x - w.d * i * 4) - 2, w.y - h, 4, h, (i + f) % 2 ? MAG : CYAN); }
      if (F.arena >= 0) { const a = def.arenas[F.arena]; b.style(ST.back); for (const q of [a.x0 - 6, a.x1]) for (let y = 0; y < 320; y += 8) b.rect(q + Math.floor(hash(f, y) * 5), y, 4, 6, y % 16 ? MAG : CYAN); }
      if (F.t > 0) {                                                   // the blade, and the cut it leaves in the air
        const u = 1 - F.t / 10, base = F.dir === 'up' ? -Math.PI / 2 : F.dir === 'down' ? Math.PI / 2 : F.face > 0 ? 0 : Math.PI, s = F.dir === 'side' ? F.face : sim.ctl.facing || 1, cx = A.x, cy = A.y - 15, a1 = base + s * (-1.15 + u * 2.3); b.style(ST.glow);
        for (let i = 0; i < 26; i++) { const a = a1 - s * i * .075; if (i * .075 > u * 2.3) break; for (let d = 29 + (i >> 2); d < 36; d += 2) b.rect(Math.round(cx + Math.cos(a) * d), Math.round(cy + Math.sin(a) * d), 2, 2, i < 8 ? WHITE : i < 17 ? STEEL[3] : STEEL[2]); }
        for (let d = 7; d < 34; d++) b.rect(Math.round(cx + Math.cos(a1) * d) - 1, Math.round(cy + Math.sin(a1) * d) - 1, 3, 3, d < 15 ? GOLD : d < 17 ? INK : WHITE);
      } else if (F.armed() && sim.dead <= 0 && !sim.done) { b.style(ST.solid); const s = sim.ctl.facing || 1, x = Math.round(A.x) - s * 7, y = Math.round(A.y); for (let i = 0; i < 9; i++) b.rect(x - s * (i >> 1) - 1, y - 22 + i * 2, 3, 2, i < 4 ? STEEL[3] : GOLD); }
      for (const q of F.bits) b.rect(Math.round(q.x), Math.round(q.y), 3, 3, q.c);
    },
    /** @param {any} b @param {any} r @param {any} m @param {number} f */
    figure(b, r, m, f) {
      const x = Math.round(m.x), y = Math.round(m.y), h = TALL[m.k], w = WIDE[m.k]; b.style(ST.glow);
      if (m.f < 1) { for (let i = 0; i < 26; i++) { const a = hash(i, 7) * 6.28, d = (1 - m.f) ** 2 * (40 + hash(i, 3) * 60); b.rect(Math.round(x + (hash(i, 1) - .5) * w * 2 + Math.cos(a) * d), Math.round(y - hash(i, 2) * h + Math.sin(a) * d), 4, 3, i % 3 ? (i % 2 ? MAG : CYAN) : INK); } return; }      // it forms out of the mess
      r.addLight({ x, y: y - h / 2, color: [1, .1, .45], intensity: .35, radius: m.k === 'fix' ? 110 : 52, kind: 'point', soft: true }); const W1 = m.flash > 0 ? WHITE : 0, c = (/** @type {number} */ k) => W1 || k;
      if (m.k === 'crawl') { const sq = f % 4 < 2 ? 1 : 0; for (let q = 0; q < 7; q++) { const ww = Math.round(22 * Math.sqrt(1 - (q / 7.5) ** 2)) + (q ? 0 : 2) + sq; b.rect(x - (ww >> 1), y - 2 - q * 2 + (q > 4 ? sq : 0), ww, 2, c(q === 6 ? MAG : PLUM)); } for (let i = 0; i < 4; i++) b.rect(x - 9 + Math.floor(hash(f, i) * 16), y - 4 - i * 2, 4, 2, c(i % 2 ? CYAN : MAG)); for (const s of [0, 6]) { b.rect(x - 5 + s + m.d * 3, y - 11, 4, 4, WHITE); b.rect(x - 4 + s + m.d * 4, y - 10, 2, 3, INK); } }
      else if (m.k === 'fly') { const fl = f % 2 * 4, hot = m.s === 'aim' && f % 2; b.rect(x - 11, y - 16, 22, 17, INK); b.rect(x - 10, y - 15, 20, 15, c(hot ? WHITE : ASH[2])); b.rect(x - 10, y - 15, 20, 4, c(MAG)); b.rect(x + 6, y - 14, 3, 2, WHITE); for (let i = 0; i < 5; i++) { b.rect(x - 3 + i, y - 9 + i, 2, 2, PLUM); b.rect(x + 2 - i, y - 9 + i, 2, 2, PLUM); } for (const s of [-1, 1]) { b.rect(x + (s > 0 ? 11 : -18), y - 15 + fl, 7, 3, CYAN); b.rect(x + (s > 0 ? 12 : -16), y - 12 + fl, 4, 2, SEA); } }      // an error box with wings
      else if (m.k === 'spit') { const op = m.s === 'aim'; b.rect(x - 8, y - 30, 16, 30, INK); for (let q = 0; q < 13; q++) b.rect(x - 7 + (hash(f, q) > .85 ? 2 : 0), y - 28 + q * 2, 14, 2, c([ASH[1], ASH[2], SEA][Math.floor(hash(q, 5) * 3)])); b.rect(x - 4 + m.d * 2, y - 25, 3, 4, MAG); b.rect(x + 2 + m.d * 2, y - 25, 3, 4, MAG); b.rect(x - 4 + m.d * 2, y - 18, 9, op ? 8 : 2, INK); if (op) b.rect(x - 2 + m.d * 2, y - 16, 5, 4, f % 2 ? GOLD : MAG); }
      else {
        const tired = m.s === 'tired', sh = tired ? 5 : 0, hot = m.s === 'aim' && f % 2, air = m.s === 'leap'; b.style(ST.solid);
        for (const s of [-10, 4]) { b.rect(x + s, y - 8 - (air ? -3 : 0), 7, 8, INK); b.rect(x + s + 1, y - 7 - (air ? -3 : 0), 5, 6, c(STEEL[1])); }
        b.rect(x - 18, y - 34 + sh, 36, 27 - sh, INK); b.rect(x - 16, y - 32 + sh, 32, 23 - sh, c(hot ? WHITE : ASH[2])); b.rect(x - 16, y - 32 + sh, 32, 3, c(ASH[3])); b.rect(x - 16, y - 13, 32, 4, c(ASH[1]));
        b.rect(x - 3, y - 27 + sh, 7, 15, c(SCARF[1])); b.rect(x - 7, y - 23 + sh, 15, 7, c(SCARF[1]));      // the red cross
        b.rect(x - 11, y - 47 + sh, 22, 14, INK); b.rect(x - 9, y - 45 + sh, 18, 10, R_DARK[2]); for (const s of [-6, 3]) if (tired) b.rect(x + s, y - 40 + sh, 4, 1, CYAN); else b.rect(x + s + m.d, y - 43 + sh, 4, 5, m.hp <= HP.fix / 2 ? MAG : CYAN); b.rect(x - 1, y - 53 + sh, 2, 6, INK); b.rect(x - 2, y - 56 + sh, 4, 4, f % 4 < 2 ? MAG : R_DARK[3]);
        const ay = m.s === 'throw' ? -30 : tired ? -12 : -22; for (const s of [-1, 1]) { b.rect(x + (s > 0 ? 18 : -26), y + ay, 8, 6, INK); b.rect(x + (s > 0 ? 18 : -25), y + ay + 1, 7, 4, c(STEEL[2])); b.rect(x + (s > 0 ? 24 : -30), y + ay - 3, 6, 11, c(OCHRE[2])); }
        if (tired) { b.style(ST.glow); for (let i = 0; i < 3; i++) { const a = sim.t * 5 + i * 2.1; b.rect(Math.round(x + Math.cos(a) * 16), Math.round(y - 52 + Math.sin(a) * 4), 3, 3, GOLD); } }
      }
      if (m.k !== 'fix' && m.hp < HP[m.k]) { b.style(ST.glow); for (let i = 0; i < HP[m.k]; i++) b.rect(x - HP[m.k] * 3 + i * 6, y - h - 8, 5, 2, i < m.hp ? MAG : INK); }
    },
    /** @param {any} ui @param {any} u */
    hud(ui, u) {
      if (def.hearts && !sim.cine && !sim.done) for (let i = 0; i < HEARTS; i++) { const x = (sim.objective ? 18 + Math.max(font.measure(sim.objective, TEXT) + 20, 60) : 12) + i * 24, y = 12, k = i < F.hp ? (F.hp === 1 && sim.tick % 40 < 20 ? WHITE : 0xff5a6a) : R_DARK[2]; for (const [a, b, w, h] of [[0, 0, 8, 10], [10, 0, 8, 10], [8, 3, 2, 10], [2, 10, 14, 3], [5, 13, 8, 2], [7, 15, 4, 2]]) ui.rect(x + a - 1, y + b - 1, w + 2, h + 2, INK, 1); for (const [a, b, w, h] of [[0, 1, 8, 8], [1, 0, 6, 1], [10, 1, 8, 8], [11, 0, 6, 1], [8, 3, 2, 10], [2, 9, 14, 3], [5, 12, 8, 2], [7, 14, 4, 2]]) ui.rect(x + a, y + b, w, h, k, 1); }
      const m = F.mobs.find((q) => q.k === 'fix'); if (m) { u.text(def.arenas[m.arena]?.name ?? '', 320, 8, GOLD); ui.rect(200, 28, 240, 9, INK, 1); ui.rect(201, 29, Math.round(238 * m.hp / HP.fix), 7, MAG, 1); }
    },
  };
  return F;
}

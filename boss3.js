// @ts-check
// BOSS_NEW. A boss that is not finished, in the test room. The devs patch it WHILE he fights it: an update window drops into the arena,
// and if he cuts the window before its bar is full, the update is cancelled. Its HITBOX is unfinished too: a dotted box off to one side; only that can be cut. The last update cannot be waited out: 'boss cannot die'.
// Same face to the rest of the game as boss.js: on, won, met, hp, start, reset, update, bot, draw, hud, words.
import { lv } from './diff.js';
import { critter } from './critters.js';
import { hash, WHITE, INK, GOLD, STEEL, ASH, SCARF, R_DARK, MAG, CYAN, ST } from './kit.js'; import { robot, poseOf, drawRuns } from './robot.js'; import { NOTE } from './stuff.js';
const MAX = 20, AT = [15, 10, 5], NEWS = [['new: LASER', 5.5], ['new: 2x SPEED', 5.5], ['new: CANNOT DIE', 0]], CUTS = [3, 3, 4], WW = 132, WH = 62;

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, onWin: () => void }} o */
export function createNew(sim, o) {
  const { x0, x1, floor } = o, mid = (x0 + x1) / 2;
  /** @type {any} */
  const B = {
    name: 'BOSS_NEW', hp: MAX, on: false, won: false, met: false, tries: 0, x: x1 - 90, y: floor, vx: 0, vy: 0, s: 'wait', t: 1, d: -1, n: 0, flash: 0, ping: 0, patch: 0, laser: false, fast: false, words: [], walls: [], /** @type {any} */ win: null, crates: [], bits: [], ver: 1,
    start() { if (B.on || B.won) return; const top = B.patch ? AT[B.patch - 1] : MAX, low = B.patch < 3 ? AT[B.patch] + 1 : 1; if (B.at !== B.patch) { B.at = B.patch; B.k = 0; } else if (B.tries) B.k++; const hp = !B.tries ? MAX : lv().name === 'EASY' ? Math.min(top, B.hp + 1) : Math.max(low, top - Math.max(0, B.k - 2));   /* the user: +1 was too easy. A death puts him back at the start of this phase; from the 3rd death in one phase it starts 1 lower each time, so nobody is stuck (EASY keeps +1) */ B.reset(); B.hp = hp; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.fight.heal(); sim.music.mode('boss'); },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { hx: undefined, side: 1, on: false, x: x1 - 90, y: floor, vx: 0, vy: 0, s: 'wait', t: 1.2, d: -1, n: 0, win: null, walls: [], crates: [], bits: [] }); if (sim.fight) sim.fight.waves = []; },
    /** the update is over: in, or cancelled @param {boolean} cut */
    done(cut) {
      const i = B.patch; B.patch++; B.ver = B.patch + 1; const w = B.win; B.win = null; sim.cam.addTrauma(.5);
      if (cut) { burst(w.x, floor - 40, 22); sim.sound('explosion', { pitch: 1.4 }); B.s = 'dizzy'; B.t = i === 2 ? 3 : 2.2; B.y = floor; sim.tell(i === 2 ? ['DEV', 'it can die AGAIN? who broke that?'] : ['DEV', ['who pressed CANCEL?', 'the update failed AGAIN.'][i]]); }
      else { if (i === 0) B.laser = true; else B.fast = true; sim.sound('power_up'); sim.tell(['DEV 2', ['it worked. it has a laser now.', 'it is fast now. is that too fast?'][i]]); } },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); B.ping = Math.max(0, B.ping - dt); B.miss = Math.max(0, (B.miss ?? 0) - dt); B.ghost = B.ghost ?? {}; for (const q of B.bits) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; } B.bits = B.bits.filter((/** @type {any} */ q) => q.t > 0); if (!B.on) return;
      const F = sim.fight, k = B.fast ? 1.3 : 1, dx = A.x - B.x; B.t -= dt * k;
      // the next update comes in as soon as it has lost enough
      if (!B.win && B.patch < 3 && B.hp <= AT[B.patch]) { const far = B.x > mid ? x0 + 90 : x1 - 90; B.win = { x: far, y: -80, u: 0, left: CUTS[B.patch], shake: 0 }; sim.sound('ui_open'); sim.tell(['DEV', ['pause. i have an idea. UPDATE!', 'still too easy. UPDATE!', 'fine. now it can NOT die.'][B.patch]]); if (B.patch === 0) sim.hint('An update! Cut the window to cancel it!'); if (B.patch === 2) sim.hint('It cannot die! Cut the update window!'); }
      const w = B.win; if (w) { w.shake = Math.max(0, w.shake - dt); if (w.y < floor - WH - 6) { w.y = Math.min(floor - WH - 6, w.y + 420 * dt); if (w.y >= floor - WH - 6) { sim.sound('land_hard'); sim.cam.addTrauma(.25); } } else if (NEWS[B.patch][1]) { w.u += dt / /** @type {number} */ (NEWS[B.patch][1]); if (w.u >= 1) B.done(false); } else w.u = 1; }
      // its hitbox is unfinished too (the user: not just slashing it): a dotted box that sits off to one side and trails behind. Only THAT can be cut
      const want = Math.max(x0 + 30, Math.min(x1 - 30, B.x + (B.side ?? 1) * 96)); B.hx = B.hx ?? want; B.hx += (want - B.hx) * Math.min(1, dt * (B.fast ? 2.4 : 1.6)); const hx = B.hx;
      // the cutter
      const K = F.t > 2 ? F.blade(A) : null, inK = (/** @type {number} */ a, /** @type {number} */ b, /** @type {number} */ c, /** @type {number} */ d) => !!K && a < K[2] && c > K[0] && b < K[3] && d > K[1], pogo = () => { if (F.dir === 'down') { sim.ctl.vy = -300; sim.ctl.body.rising = true; } };
      if (B.win && B.win.y > 0 && !F.seen.has(B.win) && inK(w.x - WW / 2, w.y, w.x + WW / 2, w.y + WH)) { F.seen.add(B.win); w.shake = .2; sim.sound('hit', { pitch: 1.5 }); burst(A.x + F.face * 24, A.y - 16, 7); pogo(); if (--w.left <= 0) B.done(true); }
      if (!F.seen.has(B) && !F.seen.has(B.ghost) && inK(B.x - 24, B.y - 84, B.x + 24, B.y) && !inK(hx - 24, floor - 84, hx + 24, floor)) { F.seen.add(B); pogo(); B.miss = .6; sim.sound('error', { gain: .4 }); }   /* the body: NO HITBOX */
      if (!F.seen.has(B.ghost) && inK(hx - 24, floor - 84, hx + 24, floor)) { F.seen.add(B.ghost); pogo();
        if (B.win) { B.ping = .5; sim.sound('hit', { pitch: .5, gain: .6 }); } else { B.hp--; B.flash = .14; sim.sound('hit', { pitch: 1.1 }); sim.cam.addTrauma(.16); burst(B.x, B.y - 34, 6); if (B.hp <= 0) { B.on = false; B.won = true; B.y = floor; for (const q of B.walls) sim.world.removeSolid(q); B.walls = []; B.crates = []; F.waves = []; F.heal(); sim.sound('explosion'); sim.cam.addTrauma(1); burst(B.x, B.y - 30, 40); sim.music.hush(); o.onWin(); return; } } }
      // what it can do so far
      if (B.s === 'wait') { B.d = Math.sign(dx) || 1; if (B.t <= 0) { const list = ['hop', 'crates', 'hop', B.laser ? 'aim' : 'hop', 'tired'], q = list[B.n++ % list.length]; B.s = q;
        if (q === 'hop') { B.vy = -400; B.vx = Math.max(-240, Math.min(240, dx / .89)); sim.sound('jump', { pitch: .5 }); } else if (q === 'crates') { B.t = 1.5; for (let i = 0; i < 4; i++) B.crates.push({ x: Math.max(x0 + 16, Math.min(x1 - 16, A.x + [0, -74, 74, 148 * (hash(B.n, 3) > .5 ? 1 : -1)][i])), y: -20 - i * 46, v: 0, t: .85 + i * .16 }); sim.sound('ui_move', { pitch: 1.6 }); } else if (q === 'aim') { B.t = .95; sim.sound('power_up', { pitch: .6, gain: .5 }); } else { B.t = 1.5; sim.sound('error', { gain: .5 }); } } }
      else if (B.s === 'hop') { B.vy += 900 * dt; B.y += B.vy * dt; B.x = Math.max(x0 + 26, Math.min(x1 - 26, B.x + B.vx * dt)); if (B.y >= floor) { B.y = floor; B.s = 'wait'; B.t = .75; B.fell = sim.t; B.side = -(B.side ?? 1); sim.cam.addTrauma(.4); sim.sound('land_hard', { x: B.x, y: floor }); for (const d of [-1, 1]) F.waves.push({ x: B.x + d * 24, y: floor, d, l: 200 }); } }
      else if (B.s === 'aim' && B.t <= 0) { B.s = 'laser'; B.t = .42; sim.sound('explosion', { pitch: 1.7, gain: .6 }); sim.cam.addTrauma(.3); }
      else if (B.s === 'laser') { if ((A.x - B.x) * B.d > 0 && A.y > floor - 16) sim.die('shot'); if (B.t <= 0) { B.s = 'wait'; B.t = .6; } }
      else if (['crates', 'tired', 'dizzy'].includes(B.s) && B.t <= 0) { B.s = 'wait'; B.t = .35; }
      B.crates = B.crates.filter((/** @type {any} */ q) => { if ((q.t -= dt) > 0) return true; q.v += 900 * dt; q.y += q.v * dt; if (Math.abs(q.x - A.x) < 16 && q.y > A.y - 24 && q.y - 24 < A.y) { sim.die('crushed'); burst(q.x, q.y, 8); return false; } if (q.y >= floor) { burst(q.x, floor - 8, 8); sim.sound('hit', { pitch: 1.2, gain: .6 }); return false; } return true; });
      if (B.on && sim.dead <= 0 && B.s !== 'dizzy' && Math.abs(A.x - B.x) < 23 && A.y > B.y - 56 && A.y - 22 < B.y) sim.die('mob');
    },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      const F = sim.fight, d = B.x - A.x, near = Math.abs(d), s = Math.sign(d) || 1, room = s > 0 ? A.x - x0 : x1 - A.x; let go = 0, jump = A.vy < 0, cut = false;
      const wave = F.waves.some((/** @type {any} */ w) => (A.x - w.x) * w.d > 0 && Math.abs(A.x - w.x) < 38), bad = (/** @type {number} */ x) => B.crates.some((/** @type {any} */ q) => Math.abs(q.x - x) < 24 && q.t < .7);
      const T = B.win && B.win.y > 100 ? B.win.x : (B.hx ?? B.x), td = T - A.x, ts = Math.sign(td) || 1, reach = T === B.win?.x ? 88 : 46;
      const lands = B.s === 'hop' && B.vy > 0 && B.y > floor - 34 && near < 54; if (B.s !== 'hop') B.esc = 0; else if (!B.esc) B.esc = near < 120 && room < 110 ? s : near < 50 || room > 110 ? -s : s;
      if ((wave || lands) && A.grounded) { jump = true; go = lands ? B.esc : 0; }
      else if (B.s === 'laser' || (B.s === 'aim' && B.t < .1)) jump = A.grounded || A.vy < 0;
      else if (bad(A.x)) { go = [-1, 1].find((q) => !bad(A.x + q * 34) && A.x + q * 34 > x0 + 10 && A.x + q * 34 < x1 - 10) ?? 1; }
      else if (B.s === 'hop') go = near < 120 || B.vy < 0 ? B.esc : 0;
      else if (near < 36 && B.s !== 'dizzy') go = room > 30 ? -s : s;
      else if (Math.abs(td) > reach) { go = ts; if (bad(A.x + go * 30)) go = 0; if (T !== B.x && s === ts && near < 80 && B.s !== 'hop') { jump = false; go = 0; } }
      else if (sim.ctl.facing !== ts) go = ts; else cut = true;
      if (near < 46 && sim.ctl.facing === s) cut = true;
      p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.set('cut', cut && sim.tick % 4 < 2); p.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      const b = r.batch, f = Math.floor(sim.tick / 5), R = Math.round, X = sim.cam.x; if (Math.abs(mid - X - 320) > 760 || B.gone) return; void A;
      const x = R(B.x), y = R(B.y), hurt = B.flash > 0 && !B.won, low = B.s === 'tired' || B.s === 'dizzy' || B.won ? 8 : B.s === 'wait' && B.t < .18 ? 4 : 0, d = B.d, T = y - 92 + low, hot0 = B.s === 'aim' || B.s === 'laser';
      b.style(ST.solid); const doing = B.gone ? '' : B.won ? (B.walks ? 'walk' : 'sad') : B.s === 'wait' && (B.t < .16 || (B.fell ?? 0) > sim.t - .16) ? 'ready' : B.s;
      drawRuns(b, robot(poseOf(doing, sim.t, B.laser || B.s === 'aim' || B.s === 'laser', B.vy)), x, y, d, hurt); r.addLight({ x: x + d * 8, y: y - 50, color: B.laser ? [1, .2, .6] : [1, .7, .3], intensity: .3, radius: 60, kind: 'point', soft: true });
      b.style(ST.glow); const ey = y - 76 + (hot0 ? 5 : 0), hot = hot0;
      if (B.fast && B.on) for (let i = 0; i < 3; i++) b.rect(x - d * (44 + i * 8) - 5, y - 26 - i * 16, 12, 2, f % 2 ? CYAN : WHITE);
      if (B.s === 'tired' || B.s === 'dizzy') for (let i = 0; i < 3; i++) { const a = sim.t * 5 + i * 2.1; b.rect(R(x + Math.cos(a) * 20), R(T - 6 + Math.sin(a) * 4), 4, 4, GOLD); }
      if (B.win && B.patch === 2) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28 + sim.t * 2; b.rect(R(x + Math.cos(a) * 52) - 1, R(y - 46 + Math.sin(a) * 52) - 1, 4, 4, i % 2 ? CYAN : WHITE); }
      if (B.on && B.hx !== undefined) { const hx = R(B.hx), top = floor - 84, c = B.flash > 0 ? WHITE : CYAN; for (let i = 0; i < 48; i += 6) if ((i / 6 + f) % 3) { b.rect(hx - 24 + i, top, 4, 2, c); b.rect(hx - 24 + i, floor - 2, 4, 2, c); } for (let j = 0; j < 84; j += 6) if ((j / 6 + f) % 3) { b.rect(hx - 24, top + j, 2, 4, c); b.rect(hx + 22, top + j, 2, 4, c); } for (const [cx, cy] of [[hx - 24, top], [hx + 18, top], [hx - 24, floor - 6], [hx + 18, floor - 6]]) b.rect(cx, cy, 6, 6, c); r.addLight({ x: hx, y: floor - 42, color: [.3, .9, 1], intensity: .25, radius: 50, kind: 'point', soft: true }); sim.marks.push(['HITBOX', hx - 22 - X, top - 12, NOTE, CYAN]); }   /* the hitbox, dotted, with its name */
      if (B.miss > 0) sim.marks.push(['NO HITBOX', x - 34 - X, T - 28 - R((.6 - B.miss) * 16), NOTE, MAG]);
      if (B.ping > 0) sim.marks.push([B.patch === 2 ? 'CANNOT DIE' : 'UPDATING', x - 34 - X, T - 28 - R((.5 - B.ping) * 16), NOTE, CYAN]);
      // the laser: a thin warning line at his knees, then the real thing
      const lx = d > 0 ? x + 18 : x0, lw = d > 0 ? x1 - x - 18 : x - 18 - x0; if (B.s === 'aim' && f % 2) b.rect(lx, floor - 11, lw, 1, MAG); if (B.s === 'laser') { b.rect(lx, floor - 15, lw, 11, MAG); b.rect(lx, floor - 12, lw, 5, WHITE); r.addLight({ x: lx + lw / 2, y: floor - 10, color: [1, .1, .5], intensity: .8, radius: 260, kind: 'point', soft: true }); }
      if (hot) for (let i = 0; i < 14; i++) b.rect(x + d * (8 + i) - 1, R(ey + i * (floor - 10 - ey) / 14), 3, 3, MAG);
      for (const q of B.crates) { if (f % 2) b.rect(R(q.x) - 12, floor - 2, 24, 2, SCARF[2]); if (q.t <= 0) { const Y = R(q.y); b.style(ST.prop); critter(b, 'crate', q.x, Y); b.style(ST.glow); } }
      const w = B.win; if (w) { const wx = R(w.x - WW / 2) + (w.shake > 0 ? (f % 2 ? 3 : -3) : 0), wy = R(w.y), hurtW = (CUTS[B.patch] - w.left) / CUTS[B.patch];
        b.style(ST.prop); b.rect(wx - 2, wy - 2, WW + 4, WH + 4, INK); b.rect(wx, wy, WW, WH, STEEL[2]); b.rect(wx, wy, WW, 12, STEEL[0]); b.rect(wx + WW - 11, wy + 2, 8, 8, SCARF[1]); b.rect(wx + 6, wy + 44, WW - 12, 10, INK); b.style(ST.glow); b.rect(wx + 8, wy + 46, R((WW - 16) * Math.min(1, w.u)), 6, B.patch === 2 ? MAG : CYAN);
        for (let i = 0; i < hurtW * 14; i++) b.rect(wx + 20 + i * 6, wy + 8 + R(hash(i, 5) * 40), 9, 2, INK); sim.marks.push(['UPDATE', wx + 5 - X, wy + 2, undefined, WHITE], [NEWS[B.patch][0], wx + 7 - X, wy + 21, NOTE, INK]); r.addLight({ x: w.x, y: wy + 30, color: [.4, .8, 1], intensity: .4, radius: 110, kind: 'point', soft: true });
        if (w.y > 100 && f % 6 < 4) { b.rect(R(w.x) - 2, wy - 20, 5, 9, GOLD); b.rect(R(w.x) - 5, wy - 12, 11, 3, GOLD); b.rect(R(w.x) - 2, wy - 9, 5, 3, GOLD); } }
      b.style(ST.glow); for (const q of B.bits) b.rect(R(q.x), R(q.y), 3, 3, q.c ? GOLD : ASH[3]);
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) b.rect(q, i, 5, 6, (i / 8 + f) % 4 < 2 ? GOLD : INK); }
    },
    hud(/** @type {any} */ ui, /** @type {any} */ u) { if (!B.on) return; u.text(`BOSS_NEW  v0.${B.ver}`, 320, 8, GOLD); for (let i = 0; i < MAX; i++) { ui.rect(320 - MAX * 7 + i * 14, 28, 12, 8, INK, 1); ui.rect(321 - MAX * 7 + i * 14, 29, 10, 6, i < B.hp ? (B.win ? CYAN : GOLD) : R_DARK[2], 1); } },
  };
  const burst = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ n) => { for (let i = 0; i < n; i++) B.bits.push({ x, y, vx: (hash(i, n) - .5) * 260, vy: -60 - hash(n, i) * 190, t: .6, c: i % 2 }); };
  return B;
}

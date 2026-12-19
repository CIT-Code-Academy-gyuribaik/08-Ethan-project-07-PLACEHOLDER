// @ts-check
// NPC_07 v31, with the devs' cursor. He wants to be the only NPC_07, so he tries to delete the hero with the devs' own tools:
//   box     a dotted selection box closes on where the hero stands, then DELETE. Get out of it
//   marks   big quest marks "!" rain down, each with a warning on the floor
//   paste   CTRL+V: crates come out of the wall behind NPC_07 and slide at him. Jump them
//   load    the cursor is busy (LOADING...): he cannot dodge. Cut him! (Touching him never hurts: he is only an NPC.)
// After every hit the cursor drags him to the other side. PHASE 2 at half: two boxes at once, more marks, faster crates.
// Same face to the rest of the game as boss3.js: on, won, met, hp, start, reset, update, bot, draw, hud, words.
import { critter } from './critters.js';
import { hash, WHITE, INK, GOLD, MAG, CYAN, SCARF, R_DARK, ST, PEOPLE } from './kit.js'; import { NOTE } from './stuff.js';
const MAX = 10, BW = 60, BH = 70;
export const YELLOW = 0xffc030;

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, onPhase: () => void, onWin: () => void }} o */
export function createSeven(sim, o) {
  const { x0, x1, floor } = o, mid = (x0 + x1) / 2, R = Math.round;
  /** @type {any} */
  const B = {
    name: 'NPC_07', hp: MAX, on: false, won: false, met: false, tries: 0, two: false, x: x1 - 80, y: floor, d: -1, s: 'wait', t: 1, n: 0, flash: 0, calm: 0, words: [], walls: [],
    boxes: /** @type {any[]} */ ([]), marks: /** @type {any[]} */ ([]), crates: /** @type {any[]} */ ([]), bits: /** @type {any[]} */ ([]), drag: /** @type {any} */ (null), gone: false, sit: false,
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.min(MAX, B.hp + 1) : MAX; B.reset(); B.hp = hp; B.two = hp <= MAX / 2; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.fight.heal(); sim.music.mode('rival'); },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: x1 - 80, y: floor, d: -1, s: 'wait', t: 1.3, n: 0, flash: 0, calm: 0, walls: [], boxes: [], marks: [], crates: [], drag: null, later: undefined }); },
    /** the cursor picks him up and puts him down somewhere else @param {number} to */
    move(to) { B.drag = { a: B.x, b: Math.max(x0 + 40, Math.min(x1 - 40, to)), u: 0 }; B.s = 'drag'; sim.sound('ui_move', { pitch: .8 }); },
    /** one step of being dragged @param {number} dt */
    drag1(dt) { const g = B.drag; if (!g) { B.s = 'wait'; return; } g.u = Math.min(1, g.u + dt * 1.8); B.x = g.a + (g.b - g.a) * (g.u * g.u * (3 - 2 * g.u)); B.y = floor - Math.sin(g.u * Math.PI) * 46; if (g.u >= 1) { B.y = floor; B.drag = null; B.s = 'wait'; B.t = .5; B.calm = Math.max(B.calm, .45); sim.sound('land'); } },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); B.calm = Math.max(0, B.calm - dt); for (const q of B.bits) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; } B.bits = B.bits.filter((/** @type {any} */ q) => q.t > 0);
      if (!B.on) { if (B.s === 'drag') B.drag1(dt); return; }
      const F = sim.fight, k = B.two ? 1.2 : 1, dx = A.x - B.x; B.t -= dt * k;
      // the cutter
      const K = F.t > 2 ? F.blade(A) : null, hit = !!K && B.calm <= 0 && B.s !== 'drag' && !F.seen.has(B) && B.x - 12 < K[2] && B.x + 12 > K[0] && B.y - 30 < K[3] && B.y > K[1];
      if (hit) { F.seen.add(B); if (F.dir === 'down') { sim.ctl.vy = -300; sim.ctl.body.rising = true; } B.hp--; B.flash = .2; B.calm = .5; sim.sound('hit', { pitch: 1.1 }); sim.cam.addTrauma(.2); burst(B.x, B.y - 18, 8);
        if (B.hp <= 0) { B.on = false; B.won = true; B.sit = true; B.s = 'wait'; for (const q of B.walls) sim.world.removeSolid(q); B.walls = []; B.boxes = []; B.marks = []; B.crates = []; F.heal(); sim.sound('explosion'); sim.cam.addTrauma(1); burst(B.x, B.y - 20, 40); sim.music.hush(); o.onWin(); return; }
        if (!B.two && B.hp <= MAX / 2) { B.two = true; B.boxes = []; B.marks = []; B.crates = []; B.s = 'angry'; B.t = 1.6; sim.sound('growl'); sim.cam.addTrauma(.6); o.onPhase(); return; }
        if (B.s !== 'load') B.move(A.x < mid ? x1 - 50 : x0 + 50); else B.t = Math.min(B.t, .35); }
      // what he does
      if (B.s === 'drag') B.drag1(dt);
      else if (B.s === 'wait') { B.d = Math.sign(dx) || 1; if (B.t <= 0) { const list = B.two ? ['box', 'marks', 'paste', 'box', 'marks', 'load'] : ['box', 'marks', 'box', 'paste', 'load'], q = list[B.n++ % list.length]; B.s = q;
        if (q === 'box') { B.t = B.two ? 1.7 : 1.3; B.boxes.push(box(A.x, B.two ? 1.05 : 1.2)); sim.sound('ui_select'); if (B.two) B.later = .45; }
        else if (q === 'marks') { B.t = 1.6; const n = B.two ? 5 : 4, s0 = hash(B.n, B.tries) > .5 ? 1 : -1; for (let i = 0; i < n; i++) { const x = Math.max(x0 + 14, Math.min(x1 - 14, A.x + (i - (n >> 1)) * 58 * s0 + (i === n >> 1 ? 0 : 6))); B.marks.push({ x, y: -40, v: 0, t: .85 + Math.abs(i - (n >> 1)) * .16 }); } sim.sound('blip', { pitch: 1.8 }); }
        else if (q === 'paste') { B.t = 1.9; const n = B.two ? 3 : 2; for (let i = 0; i < n; i++) B.crates.push({ x: B.d > 0 ? x0 + 16 : x1 - 16, d: B.d, wait: .45 + i * (B.two ? .75 : .95), v: B.two ? 165 : 130 }); sim.sound('ui_open'); B.words.push({ w: 'CTRL+V', x: B.x, y: B.y - 50, t: 1 }); }
        else { B.t = 2.4; sim.sound('error', { gain: .5 }); } } }
      else if (B.s === 'angry' && B.t <= 0) { B.s = 'wait'; B.t = .4; }
      else if (['box', 'marks', 'paste', 'load'].includes(B.s) && B.t <= 0) { B.s = 'wait'; B.t = B.two ? .4 : .55; }
      if (B.later !== undefined && (B.later -= dt) <= 0) { B.later = undefined; if (B.on) { B.boxes.push(box(A.x + (A.vx > 0 ? 40 : A.vx < 0 ? -40 : 0), 1.1)); sim.sound('ui_select', { pitch: 1.2 }); } }
      // the boxes: dotted, then DELETE
      B.boxes = B.boxes.filter((/** @type {any} */ q) => { q.t -= dt; if (q.t > 0) return true; if (!q.hit) { q.hit = true; sim.sound('hit', { pitch: .7 }); sim.cam.addTrauma(.25); if (Math.abs(A.x - q.x) < BW / 2 + 4 && A.y > floor - BH - 10) sim.die('deleted'); } return q.t > -.25; });
      // the marks
      B.marks = B.marks.filter((/** @type {any} */ q) => { if ((q.t -= dt) > 0) return true; q.v += 1100 * dt; q.y += q.v * dt; if (Math.abs(q.x - A.x) < 13 && q.y > A.y - 26 && q.y - 30 < A.y) { sim.die('crushed'); burst(q.x, q.y, 6); return false; } if (q.y >= floor) { burst(q.x, floor - 4, 5); sim.sound('land_hard', { gain: .4 }); return false; } return true; });
      // the pasted crates
      B.crates = B.crates.filter((/** @type {any} */ q) => { if (q.wait > 0) { q.wait -= dt; return true; } q.x += q.d * q.v * dt; if (Math.abs(q.x - A.x) < 15 && A.y > floor - 20) sim.die('crushed'); if (q.x < x0 + 8 || q.x > x1 - 8) { burst(q.x, floor - 10, 6); return false; } return true; });
      for (const w of B.words) { w.t -= dt; w.y -= 20 * dt; } B.words = B.words.filter((/** @type {any} */ w) => w.t > 0);
    },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      const d = B.x - A.x, near = Math.abs(d), s = Math.sign(d) || 1; let go = 0, jump = A.vy < 0, cut = false;
      const inBox = (/** @type {number} */ x) => B.boxes.some((/** @type {any} */ q) => !q.hit && Math.abs(x - q.x) < BW / 2 + 10), mark = (/** @type {number} */ x) => B.marks.some((/** @type {any} */ q) => Math.abs(q.x - x) < 22 && q.t < .6), safe = (/** @type {number} */ x) => !inBox(x) && !mark(x) && x > x0 + 12 && x < x1 - 12;
      const crate = B.crates.find((/** @type {any} */ q) => q.wait <= 0 && (A.x - q.x) * q.d > 0 && Math.abs(A.x - q.x) < 44);
      if (crate && A.grounded) jump = true;
      else if (!safe(A.x)) { let best = 0; for (let i = 1; i < 12 && !best; i++) for (const q of [1, -1]) if (!best && safe(A.x + q * i * 14)) best = q; go = best || (A.x < mid ? 1 : -1); }
      else if (B.s === 'drag') go = 0;
      else if (B.s === 'load' || B.s === 'wait' || B.s === 'paste') { const want = d - s * 22; if (Math.abs(want) > 8 && safe(A.x + Math.sign(want) * 20)) go = Math.sign(want); if (near < 30 && sim.ctl.facing === s && B.calm <= 0) cut = true; else if (near < 30 && sim.ctl.facing !== s) go = s; if (B.s !== 'load' && near < 18) go = -s; }
      p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.set('cut', cut && sim.tick % 4 < 2); p.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      const b = r.batch, f = Math.floor(sim.tick / 5), X = sim.cam.x; if (Math.abs(mid - X - 320) > 760 || B.gone || !B.met) return; void A;
      const x = R(B.x), y = R(B.y), P = PEOPLE.seven, p = P.pose, hurt = B.flash > 0 && f % 2; p.hands.fill(NaN); p.legs = 'stand'; p.turn = B.d; p.breath = Math.sin(sim.t * 2) > .3 ? 1 : 0; p.blink = sim.t % 3.3 < .1 ? 1 : 0; p.crouch = 0; p.bow = 0;
      const arm = B.on && ['box', 'marks', 'paste'].includes(B.s);
      if (B.sit) { p.legs = 'kneel'; p.bow = .3; } else if (B.s === 'drag') { p.legs = 'stand'; p.hands.set([2, 34, -2, 34]); } else if (B.s === 'load') { p.bow = .15; p.hands.set([6, 8, -4, 8]); } else if (B.s === 'angry') p.hands.set([9, 28, -9, 28]); else if (arm) p.hands.set([12, 26, NaN, NaN]);
      if (!hurt) { P.build(); P.draw(r, x, y); }
      b.style(ST.glow);
      // his quest mark, now red; and the cursor he took from the devs
      if (B.on || B.met && !B.won) { const my = y - 44 + R(Math.sin(sim.t * 3) * 2); quest(b, x, my, B.two ? SCARF[1] : YELLOW); }
      if (!B.sit && !B.gone) { const cx = B.s === 'drag' ? x : x + B.d * (arm ? 18 : 12), cy = B.s === 'drag' ? y - 56 : y - (arm ? 36 : 22); cursor(b, cx, cy, B.s === 'load'); if (B.s === 'load') { for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + sim.t * 6; b.rect(R(x + Math.cos(a) * 12) - 1, R(y - 50 + Math.sin(a) * 12) - 1, 3, 3, i === Math.floor(sim.t * 8) % 8 ? WHITE : CYAN); } sim.marks.push(['LOADING...', x - 34 - X, y - 78, NOTE, CYAN]); } }
      if (B.s === 'angry') for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28 + sim.t * 3; b.rect(R(x + Math.cos(a) * 30) - 1, R(y - 18 + Math.sin(a) * 30) - 1, 3, 3, i % 2 ? SCARF[1] : WHITE); }
      r.addLight({ x, y: y - 30, color: B.two ? [1, .3, .3] : [.8, .6, 1], intensity: .3, radius: 70, kind: 'point', soft: true });
      // selection boxes: marching dots, then a flash
      for (const q of B.boxes) { const bx = R(q.x - BW / 2), by = floor - BH, c = q.hit ? WHITE : q.t < .3 && f % 2 ? MAG : CYAN, m = Math.floor(sim.t * 20) % 6;
        if (q.hit) { b.rect(bx, by, BW, BH, WHITE); r.addLight({ x: q.x, y: by + 30, color: [1, .3, .6], intensity: .7, radius: 90, kind: 'point', soft: true }); continue; }
        for (let i = 0; i < BW; i += 6) { b.rect(bx + (i + m) % BW, by, 3, 1, c); b.rect(bx + (i + 6 - m + BW) % BW, by + BH - 1, 3, 1, c); } for (let j = 0; j < BH; j += 6) { b.rect(bx, by + (j + 6 - m + BH) % BH, 1, 3, c); b.rect(bx + BW - 1, by + (j + m) % BH, 1, 3, c); }
        for (let i = 0; i < 4; i++) b.rect(bx + 2, by + BH - 4 - R((1 - q.t / q.t0) * (BH - 6)) + i, BW - 4, 1, q.t < .3 ? MAG : CYAN);
        sim.marks.push(['DELETE?', bx + 4 - X, by - 14, NOTE, c]); }
      for (const q of B.marks) { if (q.t > 0) { if (f % 2) b.rect(R(q.x) - 8, floor - 2, 16, 2, SCARF[2]); continue; } quest(b, R(q.x), R(q.y) - 26, YELLOW, 2); }
      for (const q of B.crates) { if (q.wait > 0) { if (f % 2) b.rect(R(q.x) - 12, floor - 2, 24, 2, CYAN); continue; } b.style(ST.prop); critter(b, 'crate', q.x, floor); b.style(ST.glow); }
      for (const q of B.bits) b.rect(R(q.x), R(q.y), 3, 3, q.c ? GOLD : VIOL);
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) b.rect(q, i, 5, 6, (i / 8 + f) % 4 < 2 ? 0x9474c4 : INK); }
    },
    hud(/** @type {any} */ ui, /** @type {any} */ u) { if (!B.on) return; const c = B.two ? 0xff5a6a : 0xc8b0ec; u.text(B.two ? 'NPC_07  v31  PHASE 2' : 'NPC_07  v31', 320, 8, c); for (let i = 0; i < MAX; i++) { ui.rect(320 - MAX * 9 + i * 18, 28, 16, 8, INK, 1); ui.rect(321 - MAX * 9 + i * 18, 29, 14, 6, i < B.hp ? c : R_DARK[2], 1); } },
  };
  const VIOL = 0x9474c4;
  /** @param {number} x @param {number} t */
  const box = (x, t) => ({ x: Math.max(x0 + BW / 2, Math.min(x1 - BW / 2, x)), t, t0: t, hit: false });
  const burst = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ n) => { for (let i = 0; i < n; i++) B.bits.push({ x, y, vx: (hash(i, n) - .5) * 260, vy: -60 - hash(n, i) * 190, t: .6, c: i % 2 }); };
  return B;
}

/** a quest mark "!" with an ink outline, s = pixel size @param {any} b @param {number} x @param {number} y @param {number} c @param {number} [s] */
export function quest(b, x, y, c, s = 1) {
  const rows = ['.###.', '#####', '#####', '.###.', '.###.', '.###.', '..#..', '.....', '.###.', '.###.'];
  for (let j = -1; j <= rows.length; j++) for (let i = -1; i <= 5; i++) { const on = (a = i, q = j) => rows[q]?.[a] === '#'; if (on()) continue; if (on(i - 1) || on(i + 1) || on(i, j - 1) || on(i, j + 1)) b.rect(x + (i - 2.5) * s | 0, y + j * s, s, s, INK); }
  rows.forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] === '#') b.rect(x + (i - 2.5) * s | 0, y + j * s, s, s, i === 1 && j < 6 ? WHITE : c); });
}

/** the devs' mouse cursor, an arrow with an ink outline and a tail @param {any} b @param {number} x @param {number} y @param {boolean} busy @param {number} [k] pixel size */
export function cursor(b, x, y, busy, k = 2) {
  const rows = ['#', '##', '#.#', '#..#', '#...#', '#....#', '#.....#', '#......#', '#....###', '#.#..#', '## #..#', '#   #..#', '     #.#', '     ##'];
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== ' ') b.rect(x + i * k, y + j * k, k, k, row[i] === '#' ? INK : busy ? CYAN : WHITE); });
}

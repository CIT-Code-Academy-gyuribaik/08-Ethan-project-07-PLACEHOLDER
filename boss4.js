// @ts-check
// NPC_07 v31, with the devs' cursor. He edits himself to SCALE 300%, floats, and tries to delete the hero with the devs' tools.
// He is only hurt while the cursor is busy (LOADING) or right after a slam (DIZZY); otherwise the cut says BLOCKED.
//   PHASE 1  box     a dotted selection box closes on where the hero stands, then DELETE
//            stomp   he rises, a shadow marks the spot, he slams down: shockwaves both ways. Then he is DIZZY
//            clones  CTRL+V: small copies of old versions walk at the hero. One cut each
//            marks   big "!" rain down, each with a warning on the floor
//   PHASE 2  SELECT ALL: a whole row of the floor is selected. LOW: jump. HIGH: stay on the ground. Two boxes at once
//   PHASE 3  PUBLISH: the machine counts down. At 0 the placeholder is deleted. Attacks come two at a time
// Same face to the rest of the game as boss3.js: on, won, met, hp, start, reset, update, bot, draw, hud, words.
import { lv } from './diff.js';
import { hash, WHITE, INK, GOLD, MAG, CYAN, SCARF, R_DARK, ST, PEOPLE } from './kit.js'; import { NOTE } from './stuff.js'; import { drawSprite } from './sprite.js';
const MAX = 21, TOPS = [21, 14, 7], BW = 64, BH = 72, CLOCK = 60, HOVER = 10;
/** his colours on the big sprite: ochre hair, violet coat [dark, mid, light] */
const HAIR7 = [0x93662a, 0xc4964f, 0xeccc84], COAT7 = [0x2e2048, 0x5a4080, 0xa183ce];
export const YELLOW = 0xffc030;
const VIOL = 0x9474c4, VIOL2 = 0xc8b0ec;

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, onPhase: (n: number) => void, onWin: () => void, onGrow?: () => void }} o */
export function createSeven(sim, o) {
  const { x0, x1, floor } = o, mid = (x0 + x1) / 2, R = Math.round;
  /** @type {any} */
  const B = {
    name: 'NPC_07', hp: MAX, on: false, won: false, met: false, grown: false, tries: 0, phase: 1, x: x1 - 80, y: floor, d: -1, s: 'wait', t: 1, n: 0, flash: 0, calm: 0, ping: 0, clock: CLOCK, words: [], walls: [],
    boxes: /** @type {any[]} */ ([]), marks: /** @type {any[]} */ ([]), clones: /** @type {any[]} */ ([]), rows: /** @type {any[]} */ ([]), bits: /** @type {any[]} */ ([]), ghosts: /** @type {any[]} */ ([]), drag: /** @type {any} */ (null), gone: false, sit: false, later: /** @type {any[]} */ ([]),
    start() { if (B.on || B.won) return; const top = TOPS[B.phase - 1], low = (TOPS[B.phase] ?? 0) + 1; if (B.at !== B.phase) { B.at = B.phase; B.k = 0; } else if (B.tries) B.k++; const hp = !B.tries ? MAX : lv().name === 'EASY' ? Math.min(top, B.hp + 1) : Math.max(low, top - Math.max(0, B.k - 2));   /* the user: +1 was too easy. A death puts him back at the start of this phase; from the 3rd death in one phase it starts 1 lower each time, so nobody is stuck (EASY keeps +1) */ B.reset(); B.hp = hp; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.fight.heal(); sim.music.mode('rival');
      if (!B.grown) { B.s = 'grow'; B.t = 2.6; sim.sound('power_up', { pitch: .6 }); o.onGrow?.(); } },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: x1 - 80, y: floor - HOVER, d: -1, s: 'wait', t: 1.3, n: 0, flash: 0, calm: 0, walls: [], boxes: [], marks: [], clones: [], rows: [], drag: null, later: [], clock: CLOCK }); if (sim.fight) sim.fight.waves = []; },
    /** the cursor picks him up and puts him down somewhere else @param {number} to */
    move(to) { B.drag = { a: B.x, b: Math.max(x0 + 50, Math.min(x1 - 50, to)), y: B.y, u: 0 }; B.s = 'drag'; sim.sound('ui_move', { pitch: .7 }); },
    /** one step of being dragged @param {number} dt */
    drag1(dt) { const g = B.drag; if (!g) { B.s = 'wait'; return; } g.u = Math.min(1, g.u + dt * 1.6); B.x = g.a + (g.b - g.a) * (g.u * g.u * (3 - 2 * g.u)); B.y = g.y - Math.sin(g.u * Math.PI) * 50; if (g.u >= 1) { B.y = floor - HOVER; B.drag = null; B.s = 'wait'; B.t = .45; } },
    /** can the cutter hurt him now? */ open() { return (B.s === 'load' || B.s === 'dizzy') && B.calm <= 0; },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); B.calm = Math.max(0, B.calm - dt); B.ping = Math.max(0, B.ping - dt);
      for (const q of B.bits) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; } B.bits = B.bits.filter((/** @type {any} */ q) => q.t > 0);
      for (const g of B.ghosts) g.t -= dt; B.ghosts = B.ghosts.filter((/** @type {any} */ g) => g.t > 0);
      for (const w of B.words) { w.t -= dt; w.y -= 20 * dt; } B.words = B.words.filter((/** @type {any} */ w) => w.t > 0);
      if (!B.on) { if (B.s === 'drag') B.drag1(dt); return; }
      const F = sim.fight, k = B.phase === 3 ? 1.25 : B.phase === 2 ? 1.1 : 1, dx = A.x - B.x; B.t -= dt * k;
      if (B.s !== 'grow' && B.s !== 'angry' && B.phase === 3 && sim.dead <= 0 && !sim.frozen) { B.clock -= dt; if (Math.floor(B.clock + dt) !== Math.floor(B.clock) && B.clock < 10) sim.sound('blip', { pitch: 2, gain: .4 }); if (B.clock <= 0) { B.clock = CLOCK; sim.tell(['SCREEN', 'PUBLISHED. placeholder deleted.']); F.hp = 1; sim.safe = 0; sim.die('deleted'); return; } }
      // the cutter: only while the cursor is busy
      const K = F.t > 2 ? F.blade(A) : null, touch = !!K && !F.seen.has(B) && B.x - 18 < K[2] && B.x + 18 > K[0] && B.y - 78 < K[3] && B.y > K[1];
      if (touch) { F.seen.add(B); if (F.dir === 'down') { sim.ctl.vy = -300; sim.ctl.body.rising = true; }
        if (!B.open()) { if (B.ping <= 0) { B.ping = .5; B.words.push({ w: 'BLOCKED', x: B.x, y: B.y - 90, t: .7 }); sim.sound('hit', { pitch: .5, gain: .5 }); } }
        else { B.hp--; B.got = (B.got ?? 0) + 1; B.flash = .2; B.calm = .4; sim.sound('hit', { pitch: 1.1 }); sim.cam.addTrauma(.25); burst(B.x, B.y - 40, 10);
          if (B.hp <= 0) { B.on = false; B.won = true; B.sit = true; B.s = 'wait'; B.y = floor; for (const q of B.walls) sim.world.removeSolid(q); B.walls = []; B.boxes = []; B.marks = []; B.clones = []; B.rows = []; F.waves = []; F.heal(); sim.sound('explosion'); sim.cam.addTrauma(1); burst(B.x, B.y - 40, 50); sim.music.hush(); o.onWin(); return; }
          if (B.hp <= TOPS[B.phase]) { B.phase++; B.boxes = []; B.marks = []; B.clones = []; B.rows = []; B.later = []; F.waves = []; B.s = 'angry'; B.t = 2; B.n = 0; B.clock = CLOCK; B.y = floor - HOVER; sim.sound('growl'); sim.cam.addTrauma(.7); F.hp = Math.min(3, F.hp + 1); o.onPhase(B.phase); return; }
          if (B.s === 'dizzy' && B.got >= 1) { B.s = 'wait'; B.t = .35; B.y = floor - HOVER; } else if (B.s === 'load' && B.got >= 2) { B.words.push({ w: 'CTRL+Z', x: B.x, y: B.y - 96, t: .8 }); B.move(A.x < mid ? x1 - 60 : x0 + 60); } } }
      // what he does
      if (B.s === 'drag') B.drag1(dt);
      else if (B.s === 'grow') { if (B.t <= 1.3 && !B.grown) { B.grown = true; sim.cam.addTrauma(.8); sim.sound('explosion', { pitch: .6 }); burst(B.x, floor - 40, 30); } if (B.t <= 0) { B.s = 'wait'; B.t = .8; } }
      else if (B.s === 'wait') { B.d = Math.sign(dx) || 1; B.y = floor - HOVER + Math.sin(sim.t * 3) * 3; if (B.t <= 0) {
        const list = [['box', 'stomp', 'clones', 'marks', 'stomp', 'load'], ['line', 'box2', 'stomp', 'clones', 'line', 'marks', 'load'], ['combo', 'line', 'stomp', 'clones', 'combo', 'line', 'load']][B.phase - 1], q = list[B.n++ % list.length]; B.s = q;
        if (q === 'box' || q === 'box2') { B.t = q === 'box2' ? 1.2 : .85; B.boxes.push(box(A.x, B.phase === 1 ? 1.05 : .95)); sim.sound('ui_select'); if (q === 'box2') B.later.push({ t: .5, f: () => { B.boxes.push(box(sim.ctl.anim.x + (sim.ctl.anim.vx > 0 ? 44 : sim.ctl.anim.vx < 0 ? -44 : 0), 1.05)); sim.sound('ui_select', { pitch: 1.2 }); } }); }
        else if (q === 'marks') { B.t = 1.05; rain(A.x, B.phase > 1 ? 5 : 4); }
        else if (q === 'combo') { B.t = 1.3; B.boxes.push(box(A.x, 1.2)); B.later.push({ t: .55, f: () => rain(sim.ctl.anim.x + 90 * (sim.ctl.anim.x < mid ? 1 : -1), 3) }); sim.sound('ui_select'); }
        else if (q === 'clones') { B.t = .7; const n = B.phase === 3 ? 3 : 2; for (let i = 0; i < n; i++) { const left = (i % 2 === 0) === (A.x > mid); B.clones.push({ x: left ? x0 + 20 : x1 - 20, d: left ? 1 : -1, t: 7, v: 62 + i * 10 + B.phase * 6, wait: .5 + i * .35, ver: 28 + i, hop: 0 }); } sim.sound('ui_open'); B.words.push({ w: 'CTRL+V', x: B.x, y: B.y - 96, t: 1 }); }
        else if (q === 'line') { B.t = 1.35; const low = hash(B.n, B.tries + B.hp) > .45; B.rows.push({ low, t: 1.15, t0: 1.15, hit: false }); sim.sound('ui_select', { pitch: low ? .8 : 1.4 }); B.words.push({ w: 'SELECT ALL', x: B.x, y: B.y - 96, t: 1 }); }
        else if (q === 'stomp') { B.t = 9; B.st = { u: 0, a: B.x, b: Math.max(x0 + 30, Math.min(x1 - 30, A.x)), k: 0 }; sim.sound('jump', { pitch: .4 }); }
        else { B.t = B.phase === 3 ? 2.2 : 2.6; B.got = 0; sim.sound('error', { gain: .6 }); B.y = floor; } } }
      else if (B.s === 'stomp') { const g = B.st; g.u += dt * k;
        if (g.u < .55) { const e = g.u / .55; B.x = g.a + (g.b - g.a) * e; B.y = floor - HOVER - Math.sin(e * Math.PI / 2) * 130; if (Math.abs(sim.ctl.anim.x - g.b) > 10 && e < .8) g.b += Math.sign(sim.ctl.anim.x - g.b) * Math.min(Math.abs(sim.ctl.anim.x - g.b), 200 * dt); }
        else if (g.u < .95) { B.y = floor - HOVER - 130 + Math.sin(sim.t * 30) * 2; }
        else { B.y = Math.min(floor, B.y + 900 * dt * k); if (B.y >= floor) { B.y = floor; sim.cam.addTrauma(.6); sim.sound('land_hard'); sim.sound('explosion', { pitch: .5, gain: .5 }); for (const d of [-1, 1]) F.waves.push({ x: B.x + d * 22, y: floor, d, l: 240 }); B.later.push({ t: B.phase > 1 ? .4 : .55, f: () => { for (const d of [-1, 1]) F.waves.push({ x: B.x + d * 22, y: floor, d, l: 240 }); } }); burst(B.x, floor - 4, 14); if (Math.abs(sim.ctl.anim.x - B.x) < 24 && sim.ctl.anim.y > floor - 40) sim.die('crushed'); B.s = 'dizzy'; B.t = 1.1; B.got = 0; } } }
      else if (B.s === 'angry' && B.t <= 0) { B.s = 'wait'; B.t = .5; }
      else if (B.s === 'dizzy' && B.t <= 0) { B.s = 'wait'; B.t = .3; B.y = floor - HOVER; }
      else if (B.s === 'load' && B.t <= 0) B.move(sim.ctl.anim.x < mid ? x1 - 60 : x0 + 60);
      else if (['box', 'box2', 'marks', 'combo', 'clones', 'line'].includes(B.s) && B.t <= 0) { B.s = 'wait'; B.t = B.phase === 3 ? .15 : .3; }
      if (B.s === 'stomp' || B.s === 'drag') { if (sim.tick % 4 === 0) B.ghosts.push({ x: B.x, y: B.y, t: .3 }); }
      B.later = B.later.filter((/** @type {any} */ q) => { if ((q.t -= dt) > 0) return true; if (B.on) q.f(); return false; });
      // the boxes: dotted, then DELETE
      B.boxes = B.boxes.filter((/** @type {any} */ q) => { q.t -= dt; if (q.t > 0) return true; if (!q.hit) { q.hit = true; sim.sound('hit', { pitch: .7 }); sim.cam.addTrauma(.25); if (Math.abs(A.x - q.x) < BW / 2 + 3 && A.y > floor - BH - 8) sim.die('deleted'); } return q.t > -.25; });
      // a whole row of the floor
      B.rows = B.rows.filter((/** @type {any} */ q) => { q.t -= dt; if (q.t > 0) return true; if (!q.hit) { q.hit = true; sim.sound('explosion', { pitch: 1.3, gain: .6 }); sim.cam.addTrauma(.35); const top = q.low ? floor - 22 : floor - 76, bot = q.low ? floor : floor - 34; if (A.y > top && A.y - 24 < bot) sim.die('deleted'); } return q.t > -.25; });
      // the marks
      B.marks = B.marks.filter((/** @type {any} */ q) => { if ((q.t -= dt) > 0) return true; q.v += 1100 * dt; q.y += q.v * dt; if (Math.abs(q.x - A.x) < 13 && q.y > A.y - 26 && q.y - 30 < A.y) { sim.die('crushed'); burst(q.x, q.y, 6); return false; } if (q.y >= floor) { burst(q.x, floor - 4, 5); sim.sound('land_hard', { gain: .4 }); return false; } return true; });
      // the old versions he pasted
      B.clones = B.clones.filter((/** @type {any} */ c) => { if (c.wait > 0) { c.wait -= dt; return true; } c.t -= dt; c.d = Math.sign(A.x - c.x) || c.d; c.x += c.d * c.v * dt; c.hop = Math.abs(Math.sin(sim.t * 9 + c.ver)) * 3;
        if (K && !F.seen.has(c) && c.x - 9 < K[2] && c.x + 9 > K[0] && floor - 26 < K[3] && floor > K[1]) { F.seen.add(c); burst(c.x, floor - 14, 10); sim.sound('hit', { pitch: 1.5 }); if (F.dir === 'down') { sim.ctl.vy = -300; sim.ctl.body.rising = true; } return false; }
        if (Math.abs(c.x - A.x) < 11 && A.y > floor - 26 && sim.dead <= 0) { sim.die('mob'); burst(c.x, floor - 14, 8); return false; }
        if (c.t <= 0) { burst(c.x, floor - 14, 6); return false; } return true; });
    },
    /** the autopilot @param {any} p @param {any} A */
    bot(p, A) {
      const F = sim.fight, d = B.x - A.x, near = Math.abs(d), s = Math.sign(d) || 1; let go = 0, jump = A.vy < 0, cut = false;
      const inBox = (/** @type {number} */ x) => B.boxes.some((/** @type {any} */ q) => !q.hit && Math.abs(x - q.x) < BW / 2 + 10), mark = (/** @type {number} */ x) => B.marks.some((/** @type {any} */ q) => Math.abs(q.x - x) < 22 && q.t < .7), slam = (/** @type {number} */ x) => B.s === 'stomp' && B.st.u > .5 && Math.abs(x - B.st.b) < 40;
      const safe = (/** @type {number} */ x) => !inBox(x) && !mark(x) && !slam(x) && x > x0 + 12 && x < x1 - 12;
      const wave = F.waves.some((/** @type {any} */ w) => (A.x - w.x) * w.d > 0 && Math.abs(A.x - w.x) < 34), row = B.rows.find((/** @type {any} */ q) => !q.hit), clone = B.clones.find((/** @type {any} */ c) => c.wait <= 0 && Math.abs(c.x - A.x) < 46);
      if (row && row.low) { if (row.t < .3 && A.grounded) jump = true; }
      if (wave && A.grounded && !(row && !row.low)) jump = true;
      if (!safe(A.x)) { let best = 0; for (let i = 1; i < 14 && !best; i++) for (const q of [1, -1]) if (!best && safe(A.x + q * i * 14)) best = q; go = best || (A.x < mid ? 1 : -1); }
      else if (clone) { const cs = Math.sign(clone.x - A.x) || 1; if (sim.ctl.facing !== cs) go = cs; else if (Math.abs(clone.x - A.x) < 34) cut = true; }
      else if (B.open()) { const want = d - s * 24; if (Math.abs(want) > 8 && safe(A.x + Math.sign(want) * 20)) go = Math.sign(want); if (near < 34 && sim.ctl.facing === s) cut = true; else if (near < 34) go = s; }
      else if (near < 50 && B.s !== 'stomp') go = A.x > x0 + 60 && (s > 0 || A.x > x1 - 60) ? -s : s;
      if (row && !row.low && row.t < .7) jump = false;
      p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.set('cut', cut && sim.tick % 4 < 2); p.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      const b = r.batch, f = Math.floor(sim.tick / 5), X = sim.cam.x; if (Math.abs(mid - X - 320) > 760 || B.gone || !B.met) return; void A;
      const x = R(B.x), y = R(B.y), hurt = B.flash > 0 && f % 2, big = B.grown || B.won, H = big ? 78 : 26, c = B.phase === 3 ? SCARF[1] : B.phase === 2 ? 0xff7ab8 : VIOL2;
      // the floor rows he selects
      for (const q of B.rows) { const top = q.low ? floor - 22 : floor - 76, h = q.low ? 22 : 42, m = Math.floor(sim.t * 24) % 8, col = q.hit ? WHITE : q.t < .35 && f % 2 ? MAG : CYAN; b.style(ST.glow);
        if (q.hit) { b.rect(x0, top, x1 - x0, h, WHITE); r.addLight({ x: mid, y: top + h / 2, color: [1, .4, .7], intensity: .8, radius: 260, kind: 'point', soft: true }); continue; }
        for (let i = 0; i < x1 - x0; i += 8) { b.rect(x0 + (i + m) % (x1 - x0), top, 4, 1, col); b.rect(x0 + (i + 8 - m + (x1 - x0)) % (x1 - x0), top + h - 1, 4, 1, col); } const u = 1 - q.t / q.t0; b.rect(x0, top + h - 2 - R(u * (h - 3)), x1 - x0, 1, col);
        sim.marks.push([q.low ? 'LOW: JUMP!' : 'HIGH: STAY DOWN!', mid - 64 - X, top - 18, NOTE, col]); }
      // his shadow and the ghosts he leaves when he flies
      b.style(ST.back); const sw = B.s === 'stomp' && B.st.u > .5 ? 34 : 18; if (y < floor - 2) for (let i = -sw; i <= sw; i += 2) b.rect(R(B.s === 'stomp' ? B.st.b : x) + i, floor - 1, 2, 1, B.s === 'stomp' && f % 2 ? SCARF[2] : INK);
      b.style(ST.glow); for (const g of B.ghosts) { const gx = R(g.x), gy = R(g.y), a = g.t / .3; for (let j = 0; j < H; j += 3) b.rect(gx - R(10 * a), gy - j, R(20 * a), 1, VIOL); }
      // the body: in grow it flickers between the small and the big one
      const grow = B.s === 'grow', showBig = big && !(grow && f % 3 === 0), Q = showBig ? PEOPLE.big7 : PEOPLE.seven, p = Q.pose, k = (showBig ? 78 : 26) / 26;
      p.hands.fill(NaN); p.legs = 'stand'; p.turn = B.d; p.breath = Math.sin(sim.t * 2) > .3 ? 1 : 0; p.blink = sim.t % 3.3 < .1 ? 1 : 0; p.crouch = 0; p.bow = 0;
      const arm = B.on && ['box', 'box2', 'marks', 'combo', 'clones', 'line'].includes(B.s);
      if (B.sit) { p.legs = 'kneel'; p.bow = .3; } else if (B.s === 'drag') p.hands.set([2 * k, 34 * k, -2 * k, 34 * k]); else if (B.s === 'load' || B.s === 'dizzy') { p.bow = .2; p.hands.set([6 * k, 8 * k, -4 * k, 8 * k]); } else if (B.s === 'angry' || B.s === 'stomp') p.hands.set([9 * k, 28 * k, -9 * k, 28 * k]); else if (arm) p.hands.set([12 * k, 26 * k, NaN, NaN]);
      if (big && !B.sit) { b.style(ST.glow); for (let i = 0; i < 18; i++) { const u = (sim.t * (.5 + hash(i, 3) * .4) + hash(i, 7)) % 1, ax = R(x + (hash(i, 11) - .5) * 52 + Math.sin(sim.t * 3 + i) * 3), ay = R(y + 4 - u * (H + 30)); b.rect(ax, ay, u > .7 ? 1 : 2, u > .7 ? 1 : 3, i % 3 ? c : WHITE); } }
      // big: HIS OWN SPRITE (the hero's, user's pick) in NPC_07's colours, every pixel a 3 x 3 block; small: the ordinary NPC
      if (showBig) { const lean = B.s === 'load' || B.s === 'dizzy' ? Math.sin(sim.t * 5) * .7 : B.s === 'angry' ? (f % 2 ? .4 : -.4) : B.s === 'drag' ? -.5 * B.d : 0, bob = B.on && !B.sit && Math.floor(sim.t * 2) % 2 ? -3 : 0;
        drawSprite(b, x, y + bob + (B.sit ? 6 : 0), 3, { hair: HAIR7, coat: COAT7, turn: B.d, blink: sim.t % 3.3 < .12, solid: hurt ? WHITE : undefined, lean }); }
      else if (!hurt) { Q.build(); Q.draw(r, x, y); } else { b.style(ST.glow); for (let j = 0; j < H; j += 2) b.rect(x - R(8 * k), y - j, R(16 * k), 2, WHITE); }
      b.style(ST.glow);
      if (grow) { const u = Math.max(0, 1 - Math.abs(B.t - 1.3) / 1.3); for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + sim.t * 4; b.rect(R(x + Math.cos(a) * 50 * u) - 1, R(y - 40 + Math.sin(a) * 50 * u) - 1, 3, 3, i % 2 ? WHITE : VIOL2); } sim.marks.push([`SCALE ${R(100 + Math.max(0, Math.min(1, (2.6 - B.t) / 1.3)) * 200)}%`, x - 50 - X, y - (big ? 130 : 70), NOTE, WHITE]); }
      // a selected object: dotted frame and eight handles
      if (!B.sit && big && B.on) { const w = 30, top = y - H - 8, m = Math.floor(sim.t * 16) % 6, L = x - w, Rt = x + w, Bt = y + 3, hh = Bt - top;
        for (let i = 0; i < w * 2; i += 6) { b.rect(L + (i + m) % (w * 2), top, 3, 1, c); b.rect(L + (i + 6 - m + w * 2) % (w * 2), Bt, 3, 1, c); } for (let j = 0; j < hh; j += 6) { b.rect(L, top + (j + m) % hh, 1, 3, c); b.rect(Rt, top + (j + 6 - m + hh) % hh, 1, 3, c); }
        for (const [hx, hy] of [[L, top], [x, top], [Rt, top], [L, (top + Bt) >> 1], [Rt, (top + Bt) >> 1], [L, Bt], [x, Bt], [Rt, Bt]]) { b.rect(hx - 3, hy - 3, 7, 7, INK); b.rect(hx - 2, hy - 2, 5, 5, B.open() ? GOLD : WHITE); } }
      // the quest mark over his head and the giant cursor in his hand
      if (!B.sit) quest(b, x, y - H - (big ? 46 : 18) + R(Math.sin(sim.t * 3) * 2), B.phase > 1 ? SCARF[1] : YELLOW, big ? 3 : 1);
      if (!B.sit && !B.gone) { const busy = B.s === 'load', ck = big ? 3 : 2, cx = B.s === 'drag' ? x - 4 : x + B.d * (arm ? 11 : 8) * k, cy = B.s === 'drag' ? y - H - 34 : y - (arm ? 30 : 18) * k; cursor(b, cx, cy, busy, ck);
        if (busy) { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28 + sim.t * 6; b.rect(R(x + Math.cos(a) * 18) - 2, R(y - H - 20 + Math.sin(a) * 18) - 2, 4, 4, i === Math.floor(sim.t * 10) % 10 ? WHITE : CYAN); } sim.marks.push(['LOADING... CUT HIM!', x - 74 - X, y - H - 58, NOTE, CYAN]); }
        if (B.s === 'dizzy') { for (let i = 0; i < 4; i++) { const a = sim.t * 6 + i * 1.57; quest(b, R(x + Math.cos(a) * 24), R(y - H - 12 + Math.sin(a) * 5), GOLD, 1); } sim.marks.push(['DIZZY! CUT HIM!', x - 60 - X, y - H - 52, NOTE, GOLD]); } }
      if (B.s === 'angry') for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28 + sim.t * 3; b.rect(R(x + Math.cos(a) * 54) - 2, R(y - 40 + Math.sin(a) * 54) - 2, 4, 4, i % 2 ? c : WHITE); }
      r.addLight({ x, y: y - H / 2, color: B.phase === 3 ? [1, .25, .25] : [.75, .5, 1], intensity: .45, radius: 120, kind: 'point', soft: true });
      // selection boxes: marching dots, then a flash
      for (const q of B.boxes) { const bx = R(q.x - BW / 2), by = floor - BH, col = q.hit ? WHITE : q.t < .3 && f % 2 ? MAG : CYAN, m = Math.floor(sim.t * 20) % 6;
        if (q.hit) { b.rect(bx, by, BW, BH, WHITE); r.addLight({ x: q.x, y: by + 30, color: [1, .3, .6], intensity: .7, radius: 90, kind: 'point', soft: true }); continue; }
        for (let i = 0; i < BW; i += 6) { b.rect(bx + (i + m) % BW, by, 3, 1, col); b.rect(bx + (i + 6 - m + BW) % BW, by + BH - 1, 3, 1, col); } for (let j = 0; j < BH; j += 6) { b.rect(bx, by + (j + 6 - m + BH) % BH, 1, 3, col); b.rect(bx + BW - 1, by + (j + m) % BH, 1, 3, col); }
        b.rect(bx + 2, by + BH - 4 - R((1 - q.t / q.t0) * (BH - 6)), BW - 4, 2, q.t < .3 ? MAG : CYAN); sim.marks.push(['DELETE?', bx + 4 - X, by - 14, NOTE, col]); }
      for (const q of B.marks) { if (q.t > 0) { if (f % 2) b.rect(R(q.x) - 8, floor - 2, 16, 2, SCARF[2]); continue; } quest(b, R(q.x), R(q.y) - 26, B.phase > 1 ? SCARF[1] : YELLOW, 2); }
      // the old versions: small copies with their number
      for (const cl of B.clones) { const cx = R(cl.x); if (cl.wait > 0) { if (f % 2) b.rect(cx - 10, floor - 2, 20, 2, VIOL2); continue; } const S = PEOPLE.seven, sp = S.pose; sp.hands.fill(NaN); sp.legs = 'walk'; sp.stride = (cl.x / 20) % 1; sp.turn = cl.d; sp.bow = 0; sp.blink = 0; S.build(); S.draw(r, cx, floor - R(cl.hop)); b.style(ST.glow); for (let j = 0; j < 26; j += 4) if ((j / 4 + f) % 3 === 0) b.rect(cx - 7, floor - j - R(cl.hop), 14, 1, VIOL2); sim.marks.push([`v${cl.ver}`, cx - 10 - X, floor - 44, NOTE, VIOL2]); }
      b.style(ST.glow); for (const q of B.bits) b.rect(R(q.x), R(q.y), 3, 3, q.c ? GOLD : VIOL);
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) b.rect(q, i, 5, 6, (i / 8 + f) % 4 < 2 ? VIOL : INK); }
    },
    hud(/** @type {any} */ ui, /** @type {any} */ u) { if (!B.on) return; const c = B.phase === 3 ? 0xff5a6a : B.phase === 2 ? 0xff9ad0 : VIOL2; u.text(`NPC_07  v31  ${['', 'PHASE 2: SELECT ALL', 'PHASE 3: PUBLISH'][B.phase - 1]}`, 320, 8, c);
      for (let i = 0; i < MAX; i++) { ui.rect(320 - MAX * 7 + i * 14, 28, 12, 8, INK, 1); ui.rect(321 - MAX * 7 + i * 14, 29, 10, 6, i < B.hp ? c : R_DARK[2], 1); }
      if (B.phase === 3) { const t = Math.max(0, Math.ceil(B.clock)); u.plate(254, 42, 132, 24, t < 10 ? MAG : 0xff5a6a); u.text(`PUBLISH IN ${t}`, 320, 47, t < 10 && Math.floor(sim.t * 4) % 2 ? WHITE : 0xff9ad0); } },
  };
  /** @param {number} x @param {number} t */
  const box = (x, t) => ({ x: Math.max(x0 + BW / 2, Math.min(x1 - BW / 2, x)), t, t0: t, hit: false });
  /** quest marks around x @param {number} x @param {number} n */
  const rain = (x, n) => { const s0 = hash(B.n, B.tries) > .5 ? 1 : -1; for (let i = 0; i < n; i++) { const q = Math.max(x0 + 14, Math.min(x1 - 14, x + (i - (n >> 1)) * 58 * s0)); B.marks.push({ x: q, y: -40, v: 0, t: .85 + Math.abs(i - (n >> 1)) * .16 }); } sim.sound('blip', { pitch: 1.8 }); };
  const burst = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ n) => { for (let i = 0; i < n; i++) B.bits.push({ x, y, vx: (hash(i, n) - .5) * 280, vy: -60 - hash(n, i) * 200, t: .6, c: i % 2 }); };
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

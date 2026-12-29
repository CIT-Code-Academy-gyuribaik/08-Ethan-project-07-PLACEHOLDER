// @ts-check
import { prop } from './props.js';
import { hearts } from './critters.js';
// Two bosses that are not beaten by jumping on their heads.
//   giant   walks after him; wherever HE stands an icicle comes loose: lead the giant under it. Leaps over him, rolls snowballs
//   dragon  drops fire, then lands on his side and burns the floor: run to the far tower and shoot the ballista
// Same face to the rest of the game as boss.js: on, won, met, hp, start, reset, update, bot, draw, hud, words.
import { giant } from './giant.js'; import { drawDragon } from './dragon.js'; import { drawRuns } from './robot.js';
import { hash, WHITE, INK, GOLD, STEEL, ASH, SCARF, R_DARK, ST, TAU } from './kit.js';

const hudOf = (/** @type {any} */ B, /** @type {number} */ max) => (/** @type {any} */ ui, /** @type {any} */ u) => { if (!B.on) return; u.text(B.two ? B.name2 : B.name, 320, 8, B.two ? SCARF[2] : GOLD); if (B.s === 'roar') u.text('PHASE 2', 320, 52, SCARF[2], u.BIG); for (let i = 0; i < max; i++) { ui.rect(320 - max * 17 + i * 34, 28, 30, 8, INK, 1); ui.rect(321 - max * 17 + i * 34, 29, 28, 6, i < B.hp ? (B.two ? SCARF[2] : GOLD) : R_DARK[2], 1); } };

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, roof: number, hp: number, onWin: () => void }} o */
/** what the giant tries to say when an icicle hits him; it always turns back into his one line (the user: more story) */
const TRY = ['I AM... GRRR. PLAYER. FIGHT.', 'I WANT TO... GRRR. PLAYER. FIGHT.', 'WHY DO I ONLY... GRRR. PLAYER. FIGHT.'];
export function createGiant(sim, o) {
  const { x0, x1, floor, roof } = o, V = 52;
  /** @type {any} */
  const B = {
    name: 'THE SNOW GIANT', name2: 'THE ANGRY SNOW GIANT', two: false, waves: [], hp: o.hp, on: false, won: false, met: false, tries: 0, x: x1 - 90, y: floor, vx: 0, vy: 0, s: 'walk', t: 2, dir: -1, flash: 0, next: 1, words: [], walls: [], ice: [], balls: [], bits: [], step: 0, throws: 0, life: 3, aim: 0,
    /** three hearts for this fight @param {string} why @param {number} from where it came from */
    ouch(why, from) { if (sim.safe > 0 || sim.dead > 0 || sim.frozen || sim.grace > 0) return; if (B.life <= 1) { sim.die(why); return; } B.life--; sim.safe = 1.6; sim.sound('hurt'); sim.cam.addTrauma(.45); sim.ctl.vx = (Math.sign(sim.ctl.anim.x - from) || 1) * 190; sim.ctl.vy = -190; },
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.max(1, B.hp) : o.hp; B.reset(); B.hp = hp; B.two = hp <= o.hp / 2; B.life = 3; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode('boss'); },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: x1 - 90, y: floor, vx: 0, vy: 0, s: 'walk', t: 3.2, dir: -1, next: 1, walls: [], ice: [], balls: [], bits: [], waves: [], throws: 0 }); },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); for (const q of B.bits) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; } B.bits = B.bits.filter((/** @type {any} */ q) => q.t > 0); if (!B.on) return;
      const rage = o.hp - B.hp, d = A.x - B.x; B.t -= dt;
      if (B.s === 'walk') {
        B.dir = d > 0 ? 1 : -1; if (Math.abs(d) > 8) B.x += B.dir * (V + rage * 3) * dt; B.step += dt * 2.6; if (Math.floor(B.step) !== Math.floor(B.step - dt * 2.6)) { sim.sound('land_hard', { gain: .4, pitch: .7 }); sim.cam.addTrauma(.1); }
        const trapped = Math.abs(d) < 74 && (A.x < x0 + 40 || A.x > x1 - 40); if (B.t <= 0 || trapped) { B.s = 'ready'; B.t = .75; sim.sound('growl'); }
      } else if (B.s === 'ready' && B.t <= 0) { const side = d > 0 ? 1 : -1; let to = A.x + side * 150; if (to > x1 - 40 || to < x0 + 40) to = A.x < (x0 + x1) / 2 ? Math.min(x1 - 60, A.x + 190) : Math.max(x0 + 60, A.x - 190); B.vx = (to - B.x) / .95; B.aim = to; B.vy = -430; B.s = 'leap'; sim.sound('jump', { pitch: .4 }); }
      else if (B.s === 'leap') { B.vy += 900 * dt; B.y += B.vy * dt; B.x = Math.max(x0 + 24, Math.min(x1 - 24, B.x + B.vx * dt)); if (B.y >= floor) { B.y = floor; B.s = 'throw'; B.t = .55; B.throws = 1; if (B.two) for (const k of [-1, 1]) B.waves.push({ x: B.x + k * 26, d: k, l: 230 }); sim.cam.addTrauma(.5); sim.sound('land_hard'); } }
      else if (B.s === 'throw' && B.t <= 0) { B.dir = d > 0 ? 1 : -1; if (B.throws-- > 0) { B.balls.push({ x: B.x + B.dir * 26, d: B.dir, r: 8 }); B.t = 1.15; sim.sound('whoosh', { pitch: .6 }); } else { B.s = 'walk'; B.t = 4.6; } }
      else if (B.s === 'hurt' && B.t <= 0) { if (!B.two && B.hp <= o.hp / 2) { B.two = true; B.s = 'roar'; B.t = 1.9; B.life = Math.min(3, B.life + 1); B.ice = []; B.balls = []; sim.safe = Math.max(sim.safe, 2); sim.sound('growl', { pitch: .5 }); sim.cam.addTrauma(.9); } else { B.s = 'ready'; B.t = .6; } }      // half way: phase 2, and a heart back
      else if (B.s === 'roar') { if (sim.tick % 12 === 0) sim.cam.addTrauma(.14); if (B.t <= 0) { B.s = 'ready'; B.t = .75; } }
      for (const q of B.waves) { q.x += q.d * 135 * dt; q.l -= 135 * dt; if (Math.abs(q.x - A.x) < 8 && A.y > floor - 11) B.ouch('shock', q.x); } B.waves = B.waves.filter((/** @type {any} */ q) => q.l > 0 && q.x > x0 && q.x < x1);
      // icicles come loose above him
      if (B.s === 'walk' && (B.next -= dt) <= 0) { B.next = 1.35; B.ice.push({ x: Math.round(A.x), t: 1, y: roof, v: 0 }); sim.sound('ui_move', { pitch: 1.8 }); }
      B.ice = B.ice.filter((/** @type {any} */ q) => {
        if ((q.t -= dt) > 0) return true; q.v += 900 * dt; q.y += q.v * dt;
        if (Math.abs(q.x - B.x) < 32 && q.y > B.y - 74 && B.s !== 'hurt' && B.s !== 'roar') { B.hp--; B.flash = .35; B.s = 'hurt'; B.t = 1.7; B.y = floor; sim.safe = Math.max(sim.safe, .4); burst(q.x, B.y - 74, 22); sim.sound('explosion'); sim.cam.addTrauma(.7); if (B.hp > 0) sim.tell(['THE SNOW GIANT', TRY[(o.hp - B.hp - 1) % TRY.length]]); if (B.hp <= 0) { B.on = false; B.won = true; B.ask = true; B.ice = []; B.balls = []; B.waves = []; sim.music.hush(); sim.tell(['THE SNOW GIANT', '...']); sim.uses.push({ x: Math.round(B.x), r: 34, label: 'ask if he is okay', on: () => !!B.ask, act: () => { B.ask = false; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; o.onWin(); } }); }   /* he does not die: he sits. You win by ASKING (nobody ever did) */ return false; }
        if (Math.abs(q.x - A.x) < 10 && q.y > A.y - 26 && q.y - 30 < A.y) { B.ouch('icicle', q.x); }
        if (q.y >= floor) { burst(q.x, floor - 4, 8); sim.sound('hit', { pitch: 1.6, gain: .6 }); return false; } return true; });
      for (const q of B.balls) { q.x += q.d * (125 + rage * 5) * dt; q.r = Math.min(12, q.r + dt * 3); if (Math.abs(q.x - A.x) < q.r + 3 && A.y > floor - q.r * 2 + 4) B.ouch('snowball', q.x); } B.balls = B.balls.filter((/** @type {any} */ q) => { const ok = q.x > x0 + 6 && q.x < x1 - 6; if (!ok) burst(q.x, floor - 10, 10); return ok; });
      if (B.on && sim.dead <= 0 && B.s !== 'hurt' && B.s !== 'ready' && B.s !== 'roar' && Math.abs(d) < 24 && A.y > B.y - 50 && A.y - 20 < B.y) B.ouch('boss', B.x);
    },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      const d = B.x - A.x, away = d > 0 ? -1 : 1, near = Math.abs(d), room = away < 0 ? A.x - x0 : x1 - A.x; let go = 0, jump = false;
      if (B.s === 'walk') { if (near < 112 && room > 24) go = away; }
      if (B.s === 'throw' || B.s === 'leap') { if (near < 80) go = away; }
      { const bad = (/** @type {number} */ x) => B.ice.reduce((/** @type {number} */ n, /** @type {any} */ q) => n + (Math.abs(q.x - x) < 15 && q.t < .7 ? 6 : 0), x < x0 + 7 || x > x1 - 7 ? 9 : 0) + (B.s !== 'leap' && Math.abs(B.x - x) < 48 ? 12 : 0); let best = 1e9; void room; void near; go = 0;
        for (const k of [0, -16, 16, -32, 32, -56, 56, -84, 84]) { const x = A.x + k; let c = bad(x) * 3 + Math.abs(k) * .02 + Math.abs(x - (x0 + x1) / 2) * (B.s === 'walk' ? .012 : .05) + (B.s === 'walk' ? Math.max(0, 104 - Math.abs(B.x - x)) * .2 : 0); for (let j = 12; j < Math.abs(k); j += 12) { const q = bad(A.x + Math.sign(k) * j); c += q >= 12 ? 20 : q >= 6 ? 9 : 0; } if (c < best) { best = c; go = k; } } }
      for (const q of B.balls) { const k = (A.x - q.x) * q.d; if (k > 0 && k < 44) jump = true; } for (const q of B.waves) { const k = (A.x - q.x) * q.d; if (k > 0 && k < 38) jump = true; }
      jump = (jump && A.grounded && !B.held) || A.vy < -20; B.held = jump; p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      const b = r.batch, x = Math.round(B.x), y = Math.round(B.y); if (Math.abs(x - sim.cam.x - 320) > 420) return;
      const s = B.won ? 'sad' : !B.on ? 'idle' : B.s === 'roar' ? 'ready' : B.s === 'throw' ? (B.throws > 0 && B.t < .5 ? 'hold' : B.throws > 0 && B.balls.length === 0 ? 'ready' : 'throw') : B.s, look = B.s === 'leap' ? Math.sign(B.vx) || 1 : A.x > x ? 1 : -1;
      if (B.s === 'leap') { const X = Math.round(Math.max(x0 + 24, Math.min(x1 - 24, B.aim))); b.style(ST.glow); for (let i = -30; i < 30; i += 6) if ((i / 6 + Math.floor(sim.tick / 4)) & 1) b.rect(X + i, floor - 2, 5, 3, SCARF[2]); }      // where he will land
      b.style(ST.solid); drawRuns(b, giant(s, sim.t, B.step, B.vy), x, y, look, B.flash > 0 && Math.floor(sim.tick / 3) % 2 === 0); if (s === 'hurt') { b.style(ST.glow); for (let i = 0; i < 4; i++) { const a = sim.t * 5 + i * 1.57; b.rect(Math.round(x + Math.cos(a) * 26), Math.round(y - 92 + Math.sin(a) * 5), 4, 4, GOLD); } }
      for (const q of B.ice) { const j = q.t > 0 ? Math.floor(sim.tick / 3) % 2 * 2 - 1 : 0, X = q.x + j, Y2 = Math.round(q.y); b.style(ST.prop); prop(b, 'icicle', X, Y2); b.style(ST.glow); if (q.t > 0 && Math.floor(sim.tick / 5) % 2) b.rect(q.x - 9, floor - 1, 18, 2, SCARF[2]); }
      for (const q of B.balls) { const R = Math.round(q.r), X = Math.round(q.x); b.style(ST.prop); prop(b, 'snowball', X, floor, -1, ((Math.floor(q.x / q.r / 6.283 * 8) % 8) + 8) % 8, R); }
      b.style(ST.solid); for (const q of B.waves) prop(b, 'shock', q.x, floor, q.d, Math.floor(sim.tick / 5) % 2, 0); if (B.two && B.on) r.addLight({ x, y: y - 60, color: [1, .12, .06], intensity: B.s === 'roar' ? .9 : .3, radius: 110, kind: 'point', soft: true });
      b.style(ST.glow); for (const q of B.bits) b.rect(Math.round(q.x), Math.round(q.y), 3, 3, q.c ? WHITE : STEEL[2]);
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) if (hash(i, Math.floor(sim.tick / 8)) > .3) b.rect(q, i, 5, 6, i % 16 ? STEEL[2] : WHITE); }
    },
  };
  const burst = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ n) => { for (let i = 0; i < n; i++) B.bits.push({ x, y, vx: (hash(i, n) - .5) * 240, vy: -60 - hash(n, i) * 180, t: .6, c: i % 2 }); };
  const bar = hudOf(B, o.hp); B.hud = (/** @type {any} */ ui, /** @type {any} */ u) => { bar(ui, u); if (B.on) hearts(ui, B.life, sim.tick % 40 < 20); }; return B;
}

/** @param {any} sim @param {{ x0: number, x1: number, floor: number, hp: number, towers: number[], onWin: () => void }} o */
export function createDragon(sim, o) {
  const { x0, x1, floor, towers } = o, mid = (x0 + x1) / 2, deck = floor - 36;
  /** @type {any} */
  const B = {
    name: 'THE DRAGON', name2: 'THE FURIOUS DRAGON', two: false, wall: false, gap: 0, hp: o.hp, on: false, won: false, met: false, tries: 0, x: mid, y: 70, s: 'rain', t: 3, dir: -1, side: 1, flash: 0, n: 0, next: 1, fx: 0, fy: 0, words: [], walls: [], marks: [], bolts: [], load: [0, 0], far: 0,
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.min(o.hp, B.hp + 1) : o.hp; B.reset(); B.hp = hp; B.two = B.wall = hp <= 2; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode('rival'); },
    reset() { for (const w of B.walls) sim.world.removeSolid(w); Object.assign(B, { on: false, x: mid, y: 70, s: 'rain', t: 3.4, n: 0, next: .8, marks: [], bolts: [], load: [0, 0], walls: [], far: 0 }); },
    /** he fires the ballista on tower i @param {number} i */
    shoot(i) { if (!B.on || B.load[i] > 0) return false; B.load[i] = 2.2; const d = i ? -1 : 1; B.bolts.push({ x: towers[i] + d * 18, y: deck - 13, d }); sim.sound('whoosh', { pitch: .8 }); sim.sound('land_hard', { gain: .5 }); sim.cam.addTrauma(.25); return true; },
    /** @param {number} dt @param {any} A */
    update(dt, A) {
      B.flash = Math.max(0, B.flash - dt); if (!B.on) return; const rage = o.hp - B.hp; B.t -= dt; B.load = B.load.map((/** @type {number} */ q) => Math.max(0, q - dt)); const go = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ k) => { B.x += (x - B.x) * Math.min(1, dt * k); B.y += (y - B.y) * Math.min(1, dt * k); };
      if (B.s === 'rain') {
        go(mid + Math.sin(sim.t * .9) * 150, 66 + Math.sin(sim.t * 2) * 8, 2.4); B.dir = A.x > B.x ? 1 : -1;
        if (B.wall && B.next < .3) {      // phase 2: fire over the whole roof, with one way through
          B.wall = false; B.next = 2.5; B.t = Math.max(B.t, 4.6); const k = A.x > mid ? -1 : 1, g = B.gap = Math.max(x0 + 60, Math.min(x1 - 60, A.x + k * (40 + hash(sim.tick, 3) * 45))); let n = 0; sim.sound('growl', { pitch: 1.3 });
          for (let q = x0 + 14; q < x1 - 8; q += 25) if (Math.abs(q - g) > 44) B.marks.push({ x: q, t: 1.6, T: 1.6, burn: 0, sx: B.x + B.dir * 64, sy: B.y - 14, dim: n++ % 5 !== 0 });
        } else if ((B.next -= dt) <= 0) { B.next = .74 - Math.min(2, rage) * .07; B.marks.push({ x: Math.max(x0 + 14, Math.min(x1 - 14, A.x + A.vx * .35)), t: .85, burn: 0, sx: B.x + B.dir * 64, sy: B.y - 14 }); sim.sound('ignite', { pitch: 1.2 }); }
        if (B.t <= 0) { B.s = 'come'; B.t = 1.5 - rage * .05; B.side = A.x < mid ? -1 : 1; sim.sound('growl'); }
      } else if (B.s === 'come') { go(B.side < 0 ? x0 + 34 : x1 - 34, deck - 4, 3.6); B.dir = -B.side; if (B.t <= 0) { B.s = 'warn'; B.t = 1.1 - rage * .05; sim.sound('growl', { pitch: 1.4 }); } }
      else if (B.s === 'warn') { go(B.side < 0 ? x0 + 34 : x1 - 34, deck - 4, 5); if (B.t <= 0) { B.s = 'breath'; B.t = 2.7; B.far = 0; sim.sound('explosion', { pitch: .6 }); sim.cam.addTrauma(.5); } }
      else if (B.s === 'breath') { B.far = Math.min(x1 - x0, B.far + 620 * dt); if (sim.tick % 9 === 0) { sim.cam.addTrauma(.06); sim.sound('ignite', { gain: .3, pitch: .6 }); } const d = (A.x - (B.side < 0 ? x0 : x1)) * -B.side; if (d < B.far && A.y > floor - 24) sim.die('fire'); if (B.t <= 0) up(); }
      else if (B.s === 'hurt') { B.y += Math.sin(sim.tick) * .6; if (B.t <= 0) { if (!B.two && B.hp <= 2) { B.two = true; B.s = 'roar'; B.t = 2; B.marks = []; sim.safe = Math.max(sim.safe, 2.1); sim.sound('growl', { pitch: .6 }); sim.cam.addTrauma(.9); } else up(); } }
      else if (B.s === 'roar') { go(mid, 92, 3); if (sim.tick % 12 === 0) sim.cam.addTrauma(.14); if (B.t <= 0) up(); }
      for (const q of B.marks) { if (q.t > 0) { if ((q.t -= dt) <= 0) { q.burn = .55; sim.sound('hit', { pitch: .7 }); sim.cam.addTrauma(.15); } } else q.burn -= dt; if (q.burn > .1 && Math.abs(q.x - A.x) < 14) sim.die('fire'); } B.marks = B.marks.filter((/** @type {any} */ q) => q.t > 0 || q.burn > 0);
      B.bolts = B.bolts.filter((/** @type {any} */ q) => { q.x += q.d * 520 * dt; if (Math.abs(q.x - B.x) < 34 && Math.abs(q.y - B.y - 2) < 30 && B.s !== 'hurt' && B.s !== 'roar') { B.hp--; B.flash = .5; B.s = 'hurt'; B.t = .9; sim.sound('explosion'); sim.cam.addTrauma(.8); if (B.hp <= 0) { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; B.marks = []; B.bolts = []; sim.music.hush(); o.onWin(); } return false; } return q.x > x0 && q.x < x1; });
      if (B.on && sim.dead <= 0 && B.s !== 'hurt' && B.s !== 'roar' && Math.abs(A.x - B.x) < 34 && A.y > B.y - 10 && A.y - 22 < B.y + 26) sim.die('boss');
    },
    /** @param {any} p @param {any} A */
    bot(p, A) {
      let go = 0, jump = false; const i = B.side < 0 ? 1 : 0, T = towers[i];
      if (B.marks.some((/** @type {any} */ q) => q.T)) { const d = B.gap - A.x; go = Math.abs(d) > 5 ? d : 0; } else if (B.s === 'rain' || B.s === 'hurt' || B.s === 'roar') { const bad = (/** @type {number} */ x) => B.marks.reduce((/** @type {number} */ n, /** @type {any} */ q) => n + (Math.abs(q.x - x) < 22 ? (q.t > .3 ? 2 : 6) : 0), x < x0 + 16 || x > x1 - 16 ? 9 : 0); let best = 1e9; for (const d of [0, -14, 14, -28, 28, -42, 42, -60, 60, -84, 84]) { let c = bad(A.x + d) * 3 + Math.abs(d) * .02 + Math.abs(A.x + d - mid) * .012; for (let k = 10; k < Math.abs(d); k += 10) c += bad(A.x + Math.sign(d) * k) > 5 ? 6 : 0; if (c < best) { best = c; go = Math.abs(d) < 5 ? 0 : d; } } }
      else { const d = T - A.x; go = Math.abs(d) > 6 ? Math.sign(d) : 0; jump = A.grounded ? A.y > deck + 4 && Math.abs(d) < 34 && !B.held : A.vy < 0; if (B.marks.some((/** @type {any} */ q) => { const k = (q.x - A.x) * Math.sign(go); return go && k > 14 && k < 32; })) go = 0; if (Math.abs(d) < 12 && A.grounded && A.y < deck + 4 && B.s !== 'come') B.shoot(i); }
      B.held = jump; p.set('right', go > 0); p.set('left', go < 0); p.set('jump', jump); p.update();
    },
    /** @param {any} r @param {any} _A */
    draw(r, _A) {
      const b = r.batch, f = Math.floor(sim.tick / 4); if (Math.abs(mid - sim.cam.x - 320) > 700) return;
      // the two ballistas
      towers.forEach((T, i) => { const d = i ? -1 : 1, ok = B.load[i] <= 0; b.style(ST.solid); prop(b, 'ballista', T, deck, d, ok ? 1 : 0); if (ok) { if (B.on && f % 4 < 2) { b.style(ST.glow); b.rect(T - 1, deck - 52, 3, 6, GOLD); b.rect(T - 1, deck - 44, 3, 3, GOLD); } } });
      if (!B.won && (B.met || B.on)) { drawDragon(b, B.x, B.y, B.dir, sim.t, { open: B.s === 'warn' ? .5 : B.s === 'breath' || B.s === 'roar' ? 1 : 0, hurt: B.flash > 0 && f % 2 === 0, head: B.s === 'breath' || B.s === 'warn' ? 12 : -14 }); r.addLight({ x: B.x + B.dir * 50, y: B.y, color: [1, .5, .2], intensity: B.s === 'warn' || B.s === 'breath' ? .7 : .2, radius: 100, kind: 'point', soft: true }); }
      b.style(ST.glow); const flame = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ h, /** @type {number} */ k) => prop(b, 'fire', x, y, k % 2 ? 1 : -1, (((f >> 1) + Math.abs(Math.round(k))) % 6 + 6) % 6, h);
      if (B.s === 'breath') { const s = -B.side, a = B.side < 0 ? x0 : x1; for (let q = 24; q < B.far; q += 8) flame(Math.round(a + s * q), floor, 30, q); for (let q = 56; q < 84; q += 5) flame(Math.round(a + s * q), floor - 8, 26, q + 3); r.addLight({ x: a + s * Math.min(300, B.far / 2), y: floor - 20, color: [1, .45, .12], intensity: .8, radius: 260, kind: 'point', soft: true }); }
      if (B.s === 'come' || B.s === 'warn') if (f % 2) b.rect(x0 + 4, floor - 2, x1 - x0 - 8, 2, SCARF[2]);
      for (const q of B.marks) { const X = Math.round(q.x), g = X > towers[0] - 40 && X < towers[0] + 40 || X > towers[1] - 40 && X < towers[1] + 40 ? deck : floor; if (q.t > 0) { const u = 1 - q.t / (q.T ?? .95); if (f % 2) b.rect(X - 13, g - 2, 26, 2, SCARF[2]); prop(b, 'fireball', q.sx + (q.x - q.sx) * u, q.sy + (g - q.sy) * u * u, q.x < q.sx ? -1 : 1, f % 4); } else { for (const k of [-9, 0, 9]) flame(X + k, floor, 46, X + k); if (g !== floor) for (const k of [-9, 0, 9]) flame(X + k, g, 36, X + k); if (!q.dim) r.addLight({ x: X, y: floor - 20, color: [1, .45, .12], intensity: .5, radius: 80, kind: 'point', soft: true }); } }
      if (B.marks.some((/** @type {any} */ q) => q.T && q.t > 0)) { const X = Math.round(B.gap), k = f % 3; b.style(ST.glow); b.rect(X - 26, floor - 2, 52, 2, GOLD); for (let i = 0; i < 5; i++) b.rect(X - 5 + i, floor - 66 + k + i, 11 - i * 2, 1, GOLD); b.rect(X - 1, floor - 76 + k, 3, 10, GOLD); }      // the way through
      for (const q of B.bolts) { const X = Math.round(q.x); prop(b, 'bolt', X, q.y, q.d); }
      if (B.on) { b.style(ST.back); for (const q of [x0 - 6, x1 + 1]) for (let i = 0; i < floor; i += 8) if (hash(i, f) > .35) b.rect(q, i, 5, 6, i % 16 ? SCARF[1] : SCARF[3]); } void ASH; void TAU;
    },
  };
  const up = () => { B.s = 'rain'; B.t = 3.8 + (o.hp - B.hp) * .3; B.next = .9; B.wall = B.two; };
  B.hud = hudOf(B, o.hp); return B;
}

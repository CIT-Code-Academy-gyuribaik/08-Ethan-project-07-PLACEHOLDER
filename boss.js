// @ts-check
// Two fights with one rule: learn the pattern, stay alive, and land on the boss's head while it is worn out.
//   bug          hops at the hero; every landing sends a shock both ways along the floor. Worn out after a few hops
//   replacement  PLAYER_1, a player's avatar (the sea): throws SKIP / LOL / EZ (low ones to jump, high ones to stay under), then dashes; dizzy when it meets the wall
import { prop } from './props.js';
import { drawBug } from './bug.js'; import { drawSprite } from './sprite.js'; import { stampText, measure, FONT_TINY } from './engine/ui/font.js';
import { hash, MAG, CYAN, INK, GOLD, PALE, SCARF, R_DARK, ST, PEOPLE, WHITE } from './kit.js';

/** @param {any} sim @param {{ kind: 'bug' | 'replacement', name: string, x0: number, x1: number, floor: number, hp: number, onWin: () => void, onStart?: () => void }} o */
export function createBoss(sim, o) {
  const { x0, x1, floor } = o, bug = o.kind === 'bug';
  const B = {
    ...o, hp: o.hp, on: false, won: false, met: false, esc: 0, two: false, to: 0, held: false, x: bug ? x1 - 90 : x1 - 50, y: floor, vx: 0, vy: 0, s: 'rest', t: 1, n: 0, dir: -1, flash: 0, tries: 0,
    waves: /** @type {{ x: number, d: number, v: number, l: number }[]} */ ([]), words: /** @type {{ x: number, y: number, d: number, w: string }[]} */ ([]), walls: /** @type {any[]} */ ([]),
    start() { if (B.on || B.won) return; const hp = B.tries ? Math.min(o.hp, B.hp + 1) : o.hp; B.reset(); B.hp = hp; B.two = !bug && hp <= o.hp / 2; B.on = true; B.tries++; B.walls = [sim.world.addSolid(x0 - 8, 0, 8, floor), sim.world.addSolid(x1, 0, 8, floor)]; sim.music.mode(bug ? 'boss' : 'rival'); },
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
          else { const low = hash(B.n + B.hp * 7, B.tries) < 0.62; B.words.push({ x: B.x + B.dir * 12, y: floor - (low ? 11 : 44), d: A.x > B.x ? 1 : -1, w: ['SKIP', 'LOL', 'SKIP', 'EZ'][(B.n + B.hp) % 4] }); B.n++; B.t = 0.82 - rage * 0.03; sim.sound('blip', { pitch: 0.7 }); }
        } else if (B.s === 'aim' && B.t <= 0) { B.s = 'dash'; B.n++; B.vx = B.dir * (275 + rage * 24); sim.sound('growl'); }
        else if (B.s === 'dash') {
          B.x += B.vx * dt; if (B.x < x0 + 14 || B.x > x1 - 14) { B.x = Math.max(x0 + 14, Math.min(x1 - 14, B.x)); B.vx = 0; sim.cam.addTrauma(0.4); sim.sound('land_hard'); B.dir = -B.dir;
            if (!bug) { crash(A); return; }   /* PLAYER_1: it ran into the wall. A player loses a LIFE and respawns (the only way to beat it) */
            if (B.two && B.n === 1) { B.s = 'crouch'; B.t = .7; B.to = Math.max(x0 + 40, Math.min(x1 - 40, A.x)); sim.sound('ui_select', { pitch: .7 }); } else if (B.n > Math.min(2, rage)) { B.s = 'tired'; B.t = 2.3 - rage * 0.15; B.n = 0; } else { B.s = 'aim'; B.t = 0.42; } }
        } else if (tired && B.t <= 0 && !(B.t > -.6 && !A.grounded && Math.abs(A.x - B.x) < 44)) { B.s = 'rest'; B.t = 0.4; }      // it does not wake up under a jump that is already on its way
        else if (B.s === 'crouch' && B.t <= 0) { B.s = 'slam'; B.vy = -470; B.vx = (B.to - B.x) / (940 / 900); B.dir = Math.sign(B.vx) || 1; sim.sound('jump', { pitch: .6 }); }      // phase 2: a high jump, and the floor shakes both ways
        else if (B.s === 'slam') { B.vy += 900 * dt; B.y += B.vy * dt; B.x += B.vx * dt; if (B.y >= floor && B.vy > 0) { B.y = floor; B.n++; B.s = 'aim'; B.t = 1.15; B.dir = A.x > B.x ? 1 : -1; sim.cam.addTrauma(.5); sim.sound('land_hard'); for (const d of [-1, 1]) B.waves.push({ x: B.x + d * 16, d, v: 150, l: 170 }); } }
        else if (B.s === 'roar') { if (sim.tick % 12 === 0) sim.cam.addTrauma(.12); if (B.t <= 0) { B.s = 'rest'; B.t = .5; } }
        if (B.s === 'rest' || B.s === 'speak') B.dir = A.x > B.x ? 1 : -1;
      }
      if (B.s === 'back') { B.vy += 900 * dt; B.y += B.vy * dt; B.x = Math.max(x0 + 26, Math.min(x1 - 26, B.x + B.vx * dt)); if (B.y >= floor && B.vy > 0) { B.y = floor; B.s = 'rest'; B.t = 0.5; if (!bug && !B.two && B.hp <= o.hp / 2) { B.two = true; B.s = 'roar'; B.t = 1.8; sim.safe = Math.max(sim.safe, 1.9); sim.sound('growl', { pitch: .7 }); sim.cam.addTrauma(.8); } } }
      for (const w of B.waves) { w.x += w.d * w.v * dt; w.l -= w.v * dt; if (Math.abs(w.x - A.x) < 8 && feet > floor - 11) sim.die('shock'); } B.waves = B.waves.filter((w) => w.l > 0 && w.x > x0 && w.x < x1);
      for (const w of B.words) { w.x += w.d * (222 + rage * 12) * dt; if (Math.abs(w.x - A.x) < 15 && Math.abs(w.y - (feet - 9)) < 12) sim.die('words'); } B.words = B.words.filter((w) => w.x > x0 && w.x < x1);
      // touching it: on the head while it is worn out, or not at all
      const half = bug ? 25 : 14, tall = bug ? (tired ? 22 : 40) : 26, near = Math.abs(A.x - B.x) < half;
      if (sim.dead > 0 || B.s === 'back' || B.s === 'roar') return;
      if (bug && near && tired && A.vy > 0 && feet > B.y - tall - 8 && feet < B.y - 3) {
        B.hp--; B.flash = 0.3; sim.ctl.vy = -330; sim.safe = 0.5; sim.sound('explosion'); sim.cam.addTrauma(0.7); B.waves = []; B.words = [];
        if (B.hp <= 0) { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; sim.music.hush(); o.onWin(); return; }
        B.s = 'back'; B.vy = -380; B.vx = (A.x < (x0 + x1) / 2 ? x1 - 60 - B.x : x0 + 60 - B.x) / 0.84; B.n = 0;
      } else if (!bug && near && A.vy > 0 && feet < B.y - tall + 6 && feet > B.y - tall - 10) { sim.ctl.vy = -300; sim.sound('error', { gain: .5 }); B.nope = .8; }   /* on its head: NPCs cannot hurt players */
      else if (near && !tired && feet > B.y - tall + 4 && feet - 18 < B.y) { const free = sim.safe <= 0; sim.die('boss'); if (!bug && B.s === 'dash' && free) { B.vx = 0; B.s = 'aim'; B.t = .9; } }   /* PLAYER_1's dash stops when it hits him: dodge it, or it never reaches the wall */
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
        if (B.s === 'crouch' || B.s === 'slam') { const d = A.x - B.to; B.esc = B.esc || (B.to - x0 > x1 - B.to ? -1 : 1); go = Math.abs(d) < 90 ? B.esc : 0; } else B.esc = 0;
        const on = B.s === 'dash' && (A.x - B.x) * B.dir > 0; if (on) go = Math.abs(dx) < 170 || !A.grounded ? -B.dir : 0; else if (B.s === 'dash') go = B.dir;
        jump = A.grounded && (B.waves.some((w) => { const d = (A.x - w.x) * w.d; return d > 0 && d < 36; }) || B.words.some((w) => { const d = (A.x - w.x) * w.d; return w.y > floor - 20 && d > 0 && d < 40 + (Math.sign(go) === -w.d ? 26 : 6); }) || (on && Math.abs(dx) < (Math.abs(B.vx) + Math.abs(A.vx)) * .3)) || A.vy < -20;
      }
      if (jump && A.grounded && B.held) jump = false; B.held = jump; i.set('right', go > 0); i.set('left', go < 0); i.set('jump', jump); i.update();
    },
    /** @param {any} r @param {any} A */
    draw(r, A) {
      if (B.won && B.kind === 'bug') return; const b = r.batch, f = Math.floor(sim.tick / 5), x = Math.round(B.x), y = Math.round(B.y), tired = B.s === 'tired', hurt = B.flash > 0;
      if (bug) {
        drawBug(b, x, y, f, { tired, low: B.s === 'rest' && B.t < 0.16 && B.on, hurt, look: A.x > x ? 1 : -1, torn: sim.broken, v: B.vx, air: B.s === 'hop' || B.s === 'back' });
        r.addLight({ x, y: y - 20, color: sim.broken ? [1, .05, .4] : [1, .6, .3], intensity: sim.broken ? .6 : .35, radius: 120, kind: 'point', soft: true });
      } else {
        const R = PEOPLE.real, p = R.pose; p.turn = B.dir; p.legs = B.s === 'dash' ? 'walk' : 'stand'; p.stride = (B.x / 30) % 1; p.hands.fill(NaN); if (B.s === 'speak') p.hands.set([11, 21, NaN, NaN]); if (B.s === 'aim' || B.s === 'crouch') p.hands.set([-9, 12, -10, 14]); if (B.s === 'slam' || B.s === 'roar') p.hands.set([9, 30, -9, 30]);
        if ((B.s === 'crouch' || B.s === 'slam') && f % 2) { b.style(ST.glow); b.rect(Math.round(B.to) - 22, floor - 2, 44, 2, SCARF[2]); } if (tired) p.hands.set([6, 27, -6, 27]);
        /* PLAYER_1 (the user: the sea boss is a PLAYER'S AVATAR): the default hero a real player plays, default blue, a name tag over its head. It throws what players do to NPC lines: SKIP */
        void R; if (B.nope > 0) { B.nope -= 1 / 60; const T = 'NPCS CANNOT HURT PLAYERS', w = measure(T, FONT_TINY) + 6, tx = x - (w >> 1), ty = y - 54; b.style(ST.glow); b.rect(tx - 1, ty - 1, w + 2, 11, INK); b.rect(tx, ty, w, 9, MAG); stampText({ put: (/** @type {number} */ X, /** @type {number} */ Y, /** @type {number} */ c) => b.rect(X, Y, 1, 1, c) }, T, tx + 3, ty + 2, { color: WHITE, font: FONT_TINY }); b.style(ST.solid); }
        if (!hurt || f % 2) drawSprite(b, x, y + (B.s === 'crouch' ? 2 : 0), 1, { hair: [0x101018, 0x282838, 0x4c4c68], coat: [0x14286c, 0x2858d0, 0x6c98f8], turn: B.dir, blink: sim.t % 3.1 < .12, solid: hurt ? WHITE : undefined, lean: B.s === 'dash' ? B.dir * 2 : 0 }); b.style(ST.glow); { const T = 'PLAYER_1', w = measure(T, FONT_TINY) + 6, tx = x - (w >> 1), ty = y - 40 + (Math.floor(sim.t * 2) % 2); b.rect(tx - 1, ty - 1, w + 2, 11, INK); b.rect(tx, ty, w, 9, 0x2858d0); stampText({ put: (/** @type {number} */ X, /** @type {number} */ Y, /** @type {number} */ c) => b.rect(X, Y, 1, 1, c) }, T, tx + 3, ty + 2, { color: WHITE, font: FONT_TINY }); b.rect(x - 1, ty + 9, 3, 2, 0x2858d0); }   /* its name tag, like an online game */
        if (tired) for (let i = 0; i < 3; i++) { const a = sim.t * 5 + i * 2.1; b.rect(Math.round(x + Math.cos(a) * 11), Math.round(y - 36 + Math.sin(a) * 3), 3, 3, GOLD); }
        r.addLight({ x, y: y - 16, color: B.two ? [1, .5, .3] : [1, .75, .4], intensity: B.s === 'roar' ? .6 : .34, radius: 80, kind: 'point', soft: true });
      }
      if (tired) { const Y = y - (bug ? 44 : 52) + Math.floor(sim.t * 5) % 2 * 2; b.style(ST.glow); for (let i = 0; i < 4; i++) b.rect(x - 4 + i, Y + i, 9 - i * 2, 1, GOLD); b.rect(x - 1, Y - 7, 3, 7, GOLD); }
      b.style(ST.glow); for (const w of B.waves) prop(b, 'shock', w.x, floor, w.d, f % 2, sim.broken ? 1 : 0);
      if (B.on) { b.style(ST.back); for (const q of [x0 - 5, x1 + 1]) for (let i = 0; i < floor; i += 8) if (hash(i, f) > 0.35) b.rect(q + Math.floor(hash(f, i) * 5), i, 3, 5, bug ? (sim.broken ? (i % 16 ? MAG : CYAN) : i % 16 ? R_DARK[3] : R_DARK[4]) : GOLD); }
      void PALE; void R_DARK;
    },
    /** @param {any} ui @param {any} u */
    hud(ui, u) { if (!B.on) return; u.text(B.two ? 'PLAYER_1  (trying hard now)' : B.name, 320, 8, B.two ? SCARF[2] : GOLD); if (B.s === 'roar') u.text('PHASE 2', 320, 52, SCARF[2], u.BIG); for (let i = 0; i < o.hp; i++) { ui.rect(320 - o.hp * 17 + i * 34, 28, 30, 8, INK, 1); ui.rect(321 - o.hp * 17 + i * 34, 29, 28, 6, i < B.hp ? (B.two ? SCARF[2] : GOLD) : R_DARK[2], 1); } },
  };
  /** PLAYER_1 hit the wall: one life gone, it respawns on the other side @param {any} A */
  function crash(A) { B.hp--; B.flash = .5; B.waves = []; B.words = []; sim.cam.addTrauma(.7); sim.sound('explosion'); sim.puff?.(B.x, B.y - 14, 18, 'spark');
    if (B.hp <= 0) { B.on = false; B.won = true; for (const w of B.walls) sim.world.removeSolid(w); B.walls = []; sim.music.hush(); o.onWin(); return; }
    sim.tell(['SYSTEM', `PLAYER_1 respawned. ${B.hp} ${B.hp === 1 ? 'life' : 'lives'} left.`]); B.s = 'back'; B.vy = -380; B.vx = (A.x < (x0 + x1) / 2 ? x1 - 60 - B.x : x0 + 60 - B.x) / 0.84; B.n = 0; }
  return B;
}

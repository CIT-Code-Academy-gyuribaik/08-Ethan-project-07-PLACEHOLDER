// @ts-check
// The flute (Q: a giant flower in reach pulls him in and flings him on) and the three moves he can find: wall grip
// (the engine's own wall jump), dash and double jump. Used by area.js and tools/rooms.mjs.
/** how far the flute carries, px */
export const REACH = 104;
/** @param {any} ctl the platformer @param {Set<string>} has @param {number[][]} [flowers] [x, y of the head, fling x, fling y] px, px/s; he flies the way he holds */
export function createMoves(ctl, has, flowers = []) {
  const m = { dash: 0, dir: 1, cool: 0, spent: false, twice: false, air: 0, off: false, mute: false, rise: 0, pull: -1, pullT: 0, last: -1, flung: 0, fx: 0, /** @type {(s: string) => void} */ on: () => {},
    /** the flower the flute would wake now, or -1 */
    near() { let best = -1, d = REACH; flowers.forEach(([x, y], i) => { if (i === m.last) return; const q = Math.hypot(x - ctl.anim.x, y - ctl.anim.y + 10); if (q < d) { d = q; best = i; } }); return best; },
    /** he plays. True when a flower answers */
    play() { const i = m.pull >= 0 ? -1 : m.near(); if (i < 0) { m.on('tune'); return false; } m.pull = i; m.pullT = 0; m.flung = 0; m.dash = 0; m.on('pull'); return true; },
    reset() { m.pull = m.last = -1; m.flung = m.dash = 0; m.spent = m.twice = false; },
    /** before the body moves @param {number} dt @param {any} input */
    before(dt, input) {
      const A = ctl.anim, F = ctl.feel, use = !m.off; m.cool = Math.max(0, m.cool - dt);
      F.WALL_JUMP_X = use && has.has('grip') ? 100 : 0; F.WALL_SLIDE_MAX = use && has.has('grip') ? 62 : 0; F.WALL_JUMP_Y = 285; F.WALL_JUMP_LOCK = .08;
      if (A.grounded || A.state === 'climb' || ctl.wallSliding) { m.spent = m.twice = false; m.air = 0; } else m.air++;
      if (A.grounded) { if (m.pull < 0) m.last = -1; if (m.flung < 20) m.flung = 0; }
      if (has.has('flute') && !m.mute && input.pressed('flute')) m.play();
      if (m.pull >= 0) {                                               // the flower draws him in, then throws him
        const [x, y, vx, vy] = flowers[m.pull], dx = x - A.x, dy = y - (A.y - 10), d = Math.hypot(dx, dy);
        if (d < 9 || ++m.pullT > 32) { m.last = m.pull; m.pull = -1; if (d < 24) { ctl.vx = m.fx = Math.abs(vx) * (input.axisX() || ctl.facing || 1); ctl.vy = vy; ctl.body.rising = true; m.flung = 26; m.spent = m.twice = false; m.on('fling'); } } else { const v = Math.min(430, d * 60); ctl.vx = dx / d * v; ctl.vy = dy / d * v - 15; }
        return;
      }
      if (m.flung > 0) { m.flung--; if (ctl.body.wallAt(Math.sign(m.fx) || 1, 1) || (m.flung < 16 && input.axisX() === -Math.sign(m.fx))) m.flung = 0; else ctl.vx = m.fx; }
      if (!use) { m.dash = 0; return; }
      if (has.has('wings') && m.air > 7 && !m.twice && input.pressed('jump') && !(has.has('grip') && (ctl.body.wallAt(1, 3) || ctl.body.wallAt(-1, 3)))) { m.twice = true; ctl.vy = -265; ctl.body.rising = true; input.consume('jump'); m.on('twice'); }
      if (has.has('dash') && m.dash <= 0 && m.cool <= 0 && !m.spent && A.state !== 'climb' && input.pressed('dash')) { m.dash = 10; m.cool = .5; m.rise = Math.min(0, ctl.vy); m.spent = !A.grounded; m.dir = input.axisX() || ctl.facing || 1; m.on('dash'); }
      if (m.dash > 0) { m.dash--; ctl.vx = m.dir * 320; ctl.vy = 0; if (!A.grounded) m.spent = true; if (m.dash === 0) { ctl.vx = m.dir * 130; ctl.vy = m.rise; } }      // a dash early in a jump does not cost him the jump
    } };
  return m;
}
/** the tiles of a room @param {any} d @param {any} parseGrid @param {any} TILE */
export function gridOf(d, parseGrid, TILE) {
  const w = d.width / 8, h = d.height / 8, R = d.room, g = parseGrid(Array.from({ length: h }, () => '.'.repeat(w)), {}, { seed: 1 });
  carve(d, g); for (const [x, a, b] of d.ladders) for (let y = a; y < b; y += 8) g.kinds[(y >> 3) * w + (x >> 3)] = TILE.LADDER; void R; return g;
}
/** writes a room's rock into a tile grid @param {any} d @param {any} g */
export function carve(d, g) { for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) g.kinds[y * g.w + x] = d.solid[(y >> 1) * d.room.w + (x >> 1)] ? 1 : 0; }

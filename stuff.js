// @ts-check
// The things that lie around on the devs' paper and in their machine room.
//   createPens   a giant pencil: E draws the dotted ledges; an eraser comes after them, one by one
//   createDots   connect the dots in the right order; what they draw is a key
//   drawWires    the sign of a wire lock (the wires themselves are cuts, see fight.js)
import { ST, INK, WHITE, MAG, CYAN, GOLD, SEA, OCHRE, ROSE, STEEL } from './kit.js';
import { font, FONT_BOLD, FONT_UI, scaleFont } from './engine/pixelcore.js';
export const NOTE = scaleFont(FONT_UI, 2);
/** @param {any} sim @param {{ x: number, y: number, t: number, plats: number[][] }[]} list */
export function createPens(sim, list) {
  const P = list.map((q) => ({ ...q, on: -1, walls: /** @type {any[]} */ (q.plats.map(() => null)) }));
  const life = (/** @type {any} */ q, /** @type {number} */ i) => q.t + i * .85 - q.on;
  return {
    P, uses: P.map((q) => ({ x: q.x, y: q.y, r: 16, label: 'use the pencil', on: () => q.on < 0, act: () => { q.on = 0; q.plats.forEach(([x, y, w], i) => { q.walls[i] = sim.world.addSolid(x, y, w, 6, { oneWay: true }); }); sim.sound('pickup'); sim.sound('whoosh', { pitch: .8 }); } })),
    update(/** @type {number} */ dt) { for (const q of P) { if (q.on < 0) continue; q.on += dt; q.plats.forEach((_, i) => { if (q.walls[i] && life(q, i) <= 0) { sim.world.removeSolid(q.walls[i]); q.walls[i] = null; sim.sound('blip', { pitch: .5, gain: .3 }); } }); if (q.walls.every((w) => !w)) q.on = -1; } },
    /** the autopilot stops at a pencil that has not drawn yet @param {number} x */ next(x) { const q = P.find((p) => x < p.x + 12 && p.on < 0); return q ? q.x : NaN; },
    /** @param {any} r */
    draw(r) {
      const b = r.batch, X = sim.cam.x;
      for (const q of P) {
        if (q.x < X - 500 || q.x > X + 1000) continue; const w = q.on >= 0 ? Math.round(Math.sin(q.on * 30) * Math.max(0, 1 - q.on * 2) * 4) : 0;
        b.style(ST.solid); for (let i = 0; i < 64; i++) { const x = q.x + 14 + Math.round(i * .42) + w, y = q.y - 8 - i; b.rect(x - 5, y, 10, 1, INK); b.rect(x - 4, y, 8, 1, i < 5 ? INK : i < 14 ? OCHRE[3] : i < 54 ? (i % 2 ? OCHRE[2] : GOLD) : i < 57 ? STEEL[2] : ROSE[2]); if (i > 13 && i < 54) b.rect(x - 4, y, 2, 1, OCHRE[1]); }
        q.plats.forEach(([x, y, n], i) => {
          const l = q.walls[i] ? life(q, i) : 0; b.style(ST.glow);
          if (!q.walls[i]) { for (let k = 0; k < n; k += 8) b.rect(x + k, y, 4, 2, SEA); return; }
          const draw = Math.min(n, Math.max(0, q.on - i * .06) * 320), go = l < 1 ? Math.round((1 - l) * n) : 0; b.rect(x + go, y, Math.max(0, draw - go), 6, INK); b.rect(x + go + 1, y + 2, Math.max(0, draw - go - 2), 3, l < 1.4 && Math.floor(l * 8) % 2 ? WHITE : CYAN);
          if (l < 1) { b.style(ST.solid); b.rect(x + go - 8, y - 12, 18, 14, INK); b.rect(x + go - 7, y - 11, 16, 6, ROSE[3]); b.rect(x + go - 7, y - 5, 16, 6, ROSE[2]); }
        });
      }
    },
  };
}
/** @param {any} sim @param {{ dots: number[][], floor: number, done: () => void }} o dots in their order, [x, y] */
export function createDots(sim, o) {
  const Z = {
    got: 0, won: false, bad: 0, uses: [],
    goal() { return o.dots[Z.got][0]; },
    bot(/** @type {any} */ A) { if (Z.won || !A.grounded || sim.hop > 0) return; const [x, y] = o.dots[Z.got], go = Math.sign(x - A.x); if (y < o.floor - 34 && Math.abs(x - A.x) < 14) sim.hop = 20; for (let i = Z.got + 1; i < o.dots.length; i++) { const d = (o.dots[i][0] - A.x) * go; if (o.dots[i][1] > o.floor - 30 && d > 8 && d < 34) sim.hop = 20; } },
    update(/** @type {number} */ dt, /** @type {any} */ A) {
      Z.bad = Math.max(0, Z.bad - dt); if (Z.won) return;
      o.dots.forEach(([x, y], i) => { if (Z.won || i < Z.got || Z.bad > 0 || Math.abs(x - A.x) > 11 || Math.abs(y - A.y + 13) > 17) return; if (i === Z.got) { Z.got++; sim.sound('pickup', { pitch: .8 + i * .12 }); if (Z.got === o.dots.length) { Z.won = true; sim.sound('power_up'); o.done(); } } else if (Z.got) { Z.got = 0; Z.bad = .6; sim.sound('error'); sim.cam.addTrauma(.2); } });
    },
    draw(/** @type {any} */ r) {
      const b = r.batch, X = sim.cam.x; if (o.dots[0][0] < X - 500 || o.dots[0][0] > X + 1100) return; b.style(ST.glow);
      const n = Z.won ? o.dots.length + 1 : Z.got; for (let i = 1; i < n; i++) { const [x0, y0] = o.dots[i - 1], [x1, y1] = o.dots[i % o.dots.length], k = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3); for (let q = 0; q < k; q++) b.rect(Math.round(x0 + (x1 - x0) * q / k) - 1, Math.round(y0 + (y1 - y0) * q / k) - 1, 3, 3, Z.won ? GOLD : INK); }
      o.dots.forEach(([x, y], i) => { const on = i < Z.got, c = Z.bad > 0 ? MAG : on ? GOLD : i === Z.got ? CYAN : WHITE; b.circle(x, y, 9, INK); b.circle(x, y, 7, c); sim.marks.push([String(i + 1), x - 4 - X, y - 5, FONT_BOLD, INK]); });
    },
  };
  return Z;
}
/** the sign that says which wire is the true one @param {any} sim @param {any} r @param {number} x @param {number} y @param {string[]} lines @param {boolean} open */
export function wireSign(sim, r, x, y, lines, open) {
  const X = sim.cam.x; if (Math.abs(x - X - 320) > 480) return; const b = r.batch, h = 12 + lines.length * 20, w = Math.max(...lines.map((l) => font.measure(l, NOTE))) + 22, x0 = x - (w >> 1); b.style(ST.solid); b.rect(x0, y, w, h, STEEL[1]); b.rect(x0 + 2, y + 2, w - 4, h - 4, INK); b.style(ST.glow); b.rect(x0, y + h, w, 2, open ? CYAN : MAG);
  lines.forEach((l, i) => sim.marks.push([l, x0 + 11 - X, y + 8 + i * 20, NOTE, open ? CYAN : WHITE]));
}
/** torn sky, for every place once he has cut through @param {any} sim @param {any} b */
export function tears(sim, b, MIX = [CYAN, MAG, INK]) {
  const f = Math.floor(sim.tick / 7), h = (/** @type {number} */ a, /** @type {number} */ c) => { const s = Math.sin(a * 127.1 + c * 311.7) * 43758.5453; return s - Math.floor(s); };
  for (let i = Math.floor((sim.cam.x - 80) / 104); i * 104 < sim.cam.x + 700; i++) { const x = i * 104 + Math.floor(h(i, 1) * 60), y = sim.cam.y + 30 + Math.floor(h(i, 2) * 170), n = 3 + Math.floor(h(i, 3) * 5); b.style(ST.back); for (let k = 0; k < n; k++) { const w = 8 + Math.floor(h(f + k, i) * 44); b.rect(x + Math.floor((h(f, k + i) - .5) * 16), y + k * 4, w, 3, MIX[k % 3]); } }
}

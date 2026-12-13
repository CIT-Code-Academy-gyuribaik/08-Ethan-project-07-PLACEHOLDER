// @ts-check
// The puzzles. Each is { uses, update, draw, goal } and calls its `done` once. goal(): where the autopilot stands next (it knows the answers).
import { font, FONT_BOLD, FONT_UI, scaleFont } from './engine/pixelcore.js';
import { ST, GOLD, OCHRE, STEEL, PALE, R_DARK, ROSE, INK, WHITE, CYAN, MAG, hash } from './kit.js';
export const LETTER = scaleFont(FONT_BOLD, 2);
const glow = (/** @type {any} */ r, /** @type {number} */ x, /** @type {number} */ y, /** @type {number[]} */ color, k = .4, radius = 60) => r.addLight({ x, y, color, intensity: k, radius, kind: 'point', soft: true });

/** A bird at rest or in the air @param {any} b @param {number} x @param {number} y its feet @param {number} d @param {boolean} fly @param {number} T @param {number} body @param {number} wing */
export function drawBird(b, x, y, d, fly, T, body, wing) {
  x = Math.round(x); y = Math.round(y); const up = Math.floor(T * 11) % 2, at = (/** @type {number} */ dx, /** @type {number} */ w) => (d > 0 ? x + dx : x - dx - w); b.style(ST.solid);
  if (fly) { b.rect(x - 6, y - 10, 12, 5, body); b.rect(at(5, 5), y - 13, 5, 6, body); b.rect(at(10, 4), y - 11, 4, 2, OCHRE[3]); b.rect(at(-11, 6), y - 9, 6, 2, body); for (let i = 0; i < 4; i++) b.rect(at(-6 + i * 2, 5), up ? y - 13 - i * 3 : y - 6 + i * 3, 5, 3, wing); }
  else { b.rect(x - 4, y - 15, 8, 12, body); b.rect(x - 5, y - 12, 10, 7, body); b.rect(at(-1, 7), y - 21, 7, 7, body); b.rect(at(6, 4), y - 18, 4, 2, OCHRE[3]); b.rect(at(-8, 4), y - 5, 4, 6, body); b.rect(at(-4, 5), y - 11, 5, 7, wing); b.rect(x - 2, y - 3, 1, 3, OCHRE[2]); b.rect(x + 2, y - 3, 1, 3, OCHRE[2]); }
  b.rect(at(fly ? 7 : 3, 2), y - (fly ? 12 : 19), 2, 2, wing === STEEL[2] ? INK : WHITE);
}

/** Bells: somebody plays a tune, he plays it back. The tunes are the start of his own theme @param {any} sim @param {{ xs: number[], y: number, tunes: number[][], near: (A: any) => boolean, done: () => void }} o */
export function createBells(sim, o) {
  const Z = { won: false, round: 0, at: 0, t: 1, mode: 'wait', lit: o.xs.map(() => 0), PITCH: [1, 1.26, 1.5, 2],
    /** @param {number} i */ ring(i) { Z.lit[i] = .42; sim.sound('pickup', { pitch: Z.PITCH[i] * .75 }); },
    /** @param {number} i */ play(i) {
      Z.ring(i); if (i !== o.tunes[Z.round][Z.at]) { Z.mode = 'show'; Z.at = 0; Z.t = 1.2; sim.sound('error'); sim.tell(['WHITE CROW', 'CAW! No!']); return; }
      if (++Z.at < o.tunes[Z.round].length) return; Z.at = 0; Z.t = 1.2; if (++Z.round < o.tunes.length) { Z.mode = 'show'; sim.tell(['WHITE CROW', 'CAW! More!']); } else { Z.won = true; o.done(); }
    },
    uses: o.xs.map((x, i) => ({ x, y: o.y, r: 13, low: true, label: 'ring the bell', on: () => !Z.won && Z.mode === 'play', act: () => Z.play(i) })),
    /** @param {number} dt @param {any} A */ update(dt, A) {
      Z.lit = Z.lit.map((v) => Math.max(0, v - dt)); if (Z.won) return;
      if (!o.near(A)) { Z.mode = 'wait'; Z.at = 0; Z.t = .7; return; }
      if (Z.mode === 'wait') { Z.mode = 'show'; sim.hint('Listen. Then ring the bells in the same order.'); }
      if (Z.mode === 'show' && (Z.t -= dt) <= 0) { if (Z.at < o.tunes[Z.round].length) { Z.ring(o.tunes[Z.round][Z.at++]); Z.t = .55; } else { Z.mode = 'play'; Z.at = 0; } }
    },
    goal() { return Z.mode === 'play' ? o.xs[o.tunes[Z.round][Z.at]] : sim.lastGoal; },
    /** @param {any} r */ draw(r) {
      const b = r.batch; o.xs.forEach((x, i) => { const on = Z.lit[i] > 0, sw = on ? Math.round(Math.sin(Z.lit[i] * 40) * 2) : 0, c = [ROSE[3], GOLD, 0x8fd8a0, 0x8fb8f0][i], y = o.y - 46; b.style(ST.solid); b.rect(x - 1, y - 8, 2, 8, R_DARK[3]); b.style(on ? ST.glow : ST.solid); b.rect(x - 3 + sw, y, 6, 3, on ? WHITE : c); b.rect(x - 5 + sw, y + 3, 10, 6, on ? WHITE : c); b.rect(x - 7 + sw, y + 9, 14, 3, on ? WHITE : c); b.rect(x - 1 + sw * 2, y + 12, 2, 3, R_DARK[1]); if (on) glow(r, x, y + 6, [1, .8, .5], .8, 80); });
      b.style(ST.solid); b.rect(o.xs[0] - 12, o.y - 56, o.xs[o.xs.length - 1] - o.xs[0] + 24, 3, R_DARK[3]);
    } };
  return Z;
}

/** Levers and lamps: each lever flips some of the lamps; all lit, and it is done @param {any} sim @param {{ xs: number[], y: number, flips: number[][], start: number[], lamps: [number, number], done: () => void }} o */
export function createLevers(sim, o) {
  const Z = { won: false, lit: o.start.slice(), down: o.xs.map(() => false), flash: 0,
    /** @param {number} i */ pull(i) { Z.down[i] = !Z.down[i]; for (const k of o.flips[i]) Z.lit[k] ^= 1; Z.flash = .25; sim.sound('land_hard'); sim.sound('ui_select', { pitch: 1 + i * .12 }); if (Z.lit.every(Boolean)) { Z.won = true; o.done(); } },
    uses: o.xs.map((x, i) => ({ x, r: 15, label: 'pull the lever', on: () => !Z.won, act: () => Z.pull(i) })),
    /** @param {number} dt */ update(dt) { Z.flash = Math.max(0, Z.flash - dt); },
    goal() {                                                           // try every set of levers, take the one that works
      for (let m = 1; m < 1 << o.xs.length; m++) { const l = Z.lit.slice(); o.flips.forEach((f, i) => { if (m >> i & 1) for (const k of f) l[k] ^= 1; }); if (l.every(Boolean)) return o.xs[o.flips.findIndex((_, i) => m >> i & 1)]; } return o.xs[0];
    },
    /** @param {any} r */ draw(r) {
      const b = r.batch, T = sim.t, [X, Y] = o.lamps, n = Z.lit.length; b.style(ST.prop); b.rect(X - 8, Y - 8, n * 30 + 10, 32, R_DARK[1]); b.rect(X - 6, Y - 6, n * 30 + 6, 28, R_DARK[2]);
      Z.lit.forEach((on, i) => { const x = X + i * 30, c = on ? GOLD : R_DARK[0]; b.style(on ? ST.glow : ST.solid); b.rect(x, Y, 18, 16, c); b.rect(x + 2, Y - 2, 14, 20, c); if (on) { b.rect(x + 4, Y + 2, 5, 4, WHITE); glow(r, x + 9, Y + 8, [1, .55, .2], .4, 60); } });
      o.xs.forEach((x, i) => {
        const d = Z.down[i]; b.style(ST.solid); b.rect(x - 9, o.y - 7, 18, 7, STEEL[1]); b.rect(x - 9, o.y - 7, 18, 2, STEEL[3]); for (let k = 0; k < 9; k++) b.rect(x - 1 + (d ? k : -k), o.y - 9 - k * 2, 3, 3, PALE[2]); b.rect(x - 4 + (d ? 9 : -8), o.y - 32, 7, 7, ROSE[3]);
        for (let k = 0; k < n; k++) { const hot = o.flips[i].includes(k); b.style(hot ? ST.glow : ST.solid); b.rect(x - n * 4 + k * 8 + 1, o.y - 46, 6, 6, hot ? GOLD : R_DARK[1]); }      // the plate says which lamps it moves
      }); void T;
    } };
  return Z;
}

/** the pictures on the dials: 0 sun, 1 bread, 2 horseshoe, 3 rain, 4 crow @param {any} b @param {number} k @param {number} x @param {number} y */
function picture(b, k, x, y) {
  const R = (/** @type {number} */ a, /** @type {number} */ c, /** @type {number} */ w, /** @type {number} */ h, /** @type {number} */ q) => b.rect(x + a, y + c, w, h, q);
  if (k === 0) { R(-5, -5, 10, 10, GOLD); R(-1, -10, 2, 3, GOLD); R(-1, 7, 2, 3, GOLD); R(-10, -1, 3, 2, GOLD); R(7, -1, 3, 2, GOLD); }
  if (k === 1) { R(-9, -3, 18, 8, PALE[2]); R(-7, -5, 14, 2, PALE[3]); for (const a of [-5, 0, 5]) R(a - 1, -4, 2, 4, OCHRE[2]); }
  if (k === 2) { R(-7, -8, 4, 13, STEEL[3]); R(3, -8, 4, 13, STEEL[3]); R(-5, 4, 10, 4, STEEL[3]); }
  if (k === 3) { R(-8, -7, 16, 5, STEEL[2]); R(-5, -10, 9, 3, STEEL[2]); for (const [a, c] of [[-6, 0], [-1, 2], [4, 0], [-4, 6], [2, 7]]) R(a, c, 2, 4, 0x8fb8f0); }
  if (k === 4) { R(-6, -3, 9, 7, INK); R(1, -8, 6, 6, INK); R(7, -6, 3, 2, OCHRE[3]); R(-10, 0, 4, 3, INK); }
}
/** Dials: turn each to the right picture @param {any} sim @param {{ xs: number[], y: number, want: number[], start: number[], done: () => void }} o */
export function createDials(sim, o) {
  const Z = { won: false, now: o.start.slice(), turn: o.xs.map(() => 0),
    uses: o.xs.map((x, i) => ({ x, r: 15, low: true, label: 'turn the picture', on: () => !Z.won, act: () => { Z.now[i] = (Z.now[i] + 1) % 5; Z.turn[i] = .2; sim.sound('ui_select', { pitch: .8 + Z.now[i] * .1 }); if (Z.now.every((v, k) => v === o.want[k])) { Z.won = true; o.done(); } } })),
    /** @param {number} dt */ update(dt) { Z.turn = Z.turn.map((v) => Math.max(0, v - dt)); },
    goal() { const i = Z.now.findIndex((v, k) => v !== o.want[k]); return o.xs[Math.max(0, i)]; },
    /** @param {any} r */ draw(r) { const b = r.batch; o.xs.forEach((x, i) => { const y = o.y - 58, q = Z.turn[i] > .1 ? 3 : 0; b.style(ST.solid); b.rect(x - 2, o.y - 42, 4, 42, R_DARK[3]); b.rect(x - 17, y - 17, 34, 34, R_DARK[4]); b.rect(x - 15 + q, y - 15, 30 - q * 2, 30, Z.won ? 0x5a7a58 : 0x75644e); if (!q) picture(b, Z.now[i], x, y); }); } };
  return Z;
}

/** Letters in the air: jump into them to spell the word @param {any} sim @param {{ word: string, letters: [string, number][], y: number, floor: number, sign: [number, number], wrong: () => void, done: () => void }} o */
export function createLetters(sim, o) {
  const Z = { won: false, got: 0, free: true, bad: 0, hot: -1, t: 0, uses: [],
    /** @param {number} dt @param {any} A */ update(dt, A) {
      Z.bad = Math.max(0, Z.bad - dt); Z.t = Math.max(0, Z.t - dt); if (A.grounded) Z.free = true; if (Z.won || !Z.free || A.y > o.floor - 14) return;
      const i = o.letters.findIndex(([, x]) => Math.abs(A.x - x) < 14); if (i < 0 || A.y - 24 > o.y + 9) return;      // one letter a jump
      Z.free = false; Z.hot = i; Z.t = .3; if (o.letters[i][0] === o.word[Z.got]) { Z.got++; sim.sound('pickup', { pitch: .8 + Z.got * .15 }); if (Z.got === o.word.length) { Z.won = true; o.done(); } } else { Z.got = 0; Z.bad = .7; sim.sound('error'); o.wrong(); }
    },
    goal() { return (o.letters.find(([c]) => c === o.word[Z.got]) ?? o.letters[0])[1]; },
    /** @param {any} A */ bot(A) { if (!Z.won && A.grounded && Math.abs(A.vx) < 30 && Math.abs(A.x - Z.goal()) < 8) sim.hop = 18; },
    /** @param {any} r */ draw(r) {
      const b = r.batch, f = Math.floor(sim.tick / 6), X = sim.cam.x; b.style(ST.prop);
      if (!Z.won) o.letters.forEach(([c, x], i) => { const y = o.y + Math.round(Math.sin(sim.t * 2 + i) * 2) - (Z.hot === i && Z.t > 0 ? 5 : 0), on = Z.hot === i && Z.t > 0; b.style(ST.solid); b.rect(x - 11, y - 11, 22, 22, on ? (Z.bad > 0 ? MAG : CYAN) : STEEL[2]); b.rect(x - 9, y - 9, 18, 18, INK); sim.marks.push([c, x - font.measure(c, LETTER) / 2 - X, y - 7, LETTER, WHITE]); });
      const [sx, sy] = o.sign, n = o.word.length; b.style(ST.solid); b.rect(sx - 4, sy - 4, n * 20 + 6, 26, Z.won ? 0x3c8a70 : Z.bad > 0 && f % 2 ? MAG : STEEL[1]); b.rect(sx - 2, sy - 2, n * 20 + 2, 22, INK);
      for (let i = 0; i < n; i++) if (i < Z.got) sim.marks.push([o.word[i], sx + 4 + i * 20 - X, sy + 2, LETTER, Z.won ? 0x8ff0c8 : CYAN]); else { b.style(ST.glow); b.rect(sx + 3 + i * 20, sy + 14, 13, 2, hash(f, i) > .9 ? MAG : PALE[2]); }
    } };
  return Z;
}

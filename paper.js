// @ts-check
// Him, as the devs drew him: his own real pixels, big, on graph paper (ref/grid-style-2.png). The pixels are in paper-data.js.
import { hash, MAG, WHITE, INK, PLUM, R_DARK, ASH } from './kit.js'; import { SHEET, COLORS, MID, FOOT } from './paper-data.js';
/** the paper's squares, and the px of one of his own pixels on the wall */
export const Q = 10, BIG = 5;
/** his face turned to you: calm, a smile, too much smile. W white, M magenta, x the dark between teeth */
const FACE = [
  ['....aaa....', '..aabbbaa..', '.abbbcccca.', '.accccccca.', '.adfffffda.', '.affffffga.', '.afafffaga.', '.afafffaga.', '.affffffga.', '..affffga..', '...aglga...'],
  ['....aaa....', '..aabbbaa..', '.abbbcccca.', '.accccccca.', '.adfffffda.', '.affffffga.', '.afafffaga.', '.affffffga.', '.axfffffxa.', '..axxxxxa..', '...aglga...'],
  ['...aaaaa...', '.aabbbbcaa.', 'abbbcccccca', 'acccccccdda', 'aWWWfffWWWa', 'aWMWfffWMWa', 'affffffffga', 'axfffffffxa', 'axWWWWWWWxa', '.axWxWxWxa.', '..axxxxxa..'],
];
const color = (/** @type {string} */ c) => c === 'W' ? WHITE : c === 'M' ? MAG : c === 'x' ? INK : c === 'm' ? COLORS[7] : COLORS[c.charCodeAt(0) - 97];
/** him gone dark: the same boy, only the edges are light */
const night = (/** @type {string} */ c) => c === 'a' ? WHITE : 'WM'.includes(c) ? color(c) : c === 'x' ? INK : 'hjm'.includes(c) ? MAG : 'fig'.includes(c) ? ASH[1] : 'bcdlq'.includes(c) ? R_DARK[4] : PLUM;
/** where a pose has its head: [middle column, top row] @type {Record<string, number[]>} */
const HEAD = Object.fromEntries(Object.entries(SHEET).map(([k, rows]) => { let a = 99, z = 0, top = 99; rows.forEach((r, j) => { if (j > 12) return; for (let i = 8; i < r.length; i++) if ('bcd'.includes(r[i])) { a = Math.min(a, i); z = Math.max(z, i); top = Math.min(top, j); } }); return [k, [Math.round((a + z) / 2), top - 1]]; }));
/** every pixel of one drawing @param {any} b @param {string} pose a key of SHEET @param {number} cx @param {number} foot y under his feet @param {number} q px to one of his pixels
 *  @param {{ face?: number, flip?: boolean, mad?: number, f?: number, dark?: boolean, flash?: boolean, on?: (i: number, j: number) => boolean }} o face: 0..2 = he looks at you, and how much he smiles */
export function drawHim(b, pose, cx, foot, q, o) {
  const rows = SHEET[pose], [hx, hy] = HEAD[pose], face = o.face === undefined ? null : FACE[o.face], f = o.f ?? 0, mad = o.mad ?? 0, tint = o.dark ? night : color, s = o.flip ? -1 : 1, X = Math.round(cx), Y = Math.round(foot) - (FOOT + 1) * q;
  rows.forEach((row, j) => {
    const slip = mad && hash(f, j >> 1) < mad * (j < hy + 11 ? .04 : .2) ? Math.round((hash(j >> 1, f) - .5) * 6 * mad) * q : 0;
    for (let i = 0; i < row.length; i++) {
      let c = row[i]; const u = i - hx + 5, v = j - hy; if (face && v >= 0 && v < 11 && u >= -1 && u < 12) { const n = face[v][u] ?? '.'; c = n !== '.' ? n : 'hj'.includes(c) ? c : '.'; } else if (face && v < 0 && u >= -1 && u < 12) c = '.';
      if (c === '.' || (o.on && !o.on(i, j))) continue; b.rect(X + (s > 0 ? i - MID : MID - i - 1) * q + slip, Y + j * q, q, q, o.flash ? MAG : tint(c));
    }
  });
}

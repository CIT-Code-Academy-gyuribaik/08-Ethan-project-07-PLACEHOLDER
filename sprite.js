// @ts-check
// HIS OWN SPRITE (user: "use the model of this"), read pixel by pixel from a screenshot of the game and turned to face right.
// The character editor draws it on the UI layer; NPC_07's big form (the boss) draws it in the world in his colours, every pixel a block.
// a b c d f: ink, outline, dark legs, trousers, shoes   e i j l: hair (recoloured)   n p: shirt (recoloured)   k: the red scarf
// g h m o q: neck shadow and skin
import { makeStyle } from './engine/pixelcore.js';
export const BASE = ['.......bbb........', '.....bblllbbb.....', '.....bijjllllb....', '......bjjjjddb....', '......bjjjjmoqb...', '......bejlmobqb...', '......beeeoqbob...', '.......bemoomb....', '.......bghmmb.....', '.......bnggb......', '.....kkkkknpb.....', '.....kkkkkpppb....', '.....kkkkkppb.....', '.....bpppnppb.....', '.....bpppnppb.....', '....bnnppnppb.....', '.....bnnpnppb.....', '.....bnnnnnpb.....', '....kbnddddpb.....', '....kaedddddma....', '....kaeadddcma....', '...kkka.acccca....', '...kkk..acccca....', '........acacca....', '.......aca.aa.....', '.......accaffa....'];
export const FIXED = /** @type {Record<string, number>} */ ({ a: 0x130e15, b: 0x1f171f, c: 0x2c2229, d: 0x2f2d40, f: 0x3b4151, g: 0x835c3a, h: 0x886046, m: 0xbc906e, o: 0xd9b279, q: 0xe0ba98 });
export const HAIRTONE = /** @type {Record<string, number>} */ ({ e: 0, i: 1, j: 1, l: 2 }), SHIRTTONE = /** @type {Record<string, number>} */ ({ n: 1, p: 2 });
export const SW = 18, SH = BASE.length;
const STYLE = makeStyle({ z: 0.37, occ: 0, emis: 60, emisGI: 0, outline: null, shade: 'flat' });

/** the sprite in the world, feet at (x, y), every pixel k x k; no scarf: its pixels become coat
 * @param {any} b batch @param {number} x @param {number} y @param {number} k @param {{ hair: number[], coat: number[], turn?: number, blink?: boolean, solid?: number, lean?: number }} o */
export function drawSprite(b, x, y, k, o) {
  const turn = o.turn ?? 1, ox = Math.round(x - (SW * k) / 2), oy = Math.round(y - SH * k), cell = (/** @type {number} */ i, /** @type {number} */ j) => { const r = BASE[j]; if (!r) return null; const c = r[turn > 0 ? i : SW - 1 - i]; if (!c || c === '.') return null; return c === 'k' ? (j > 12 ? null : 'p') : c; };
  b.style(STYLE);
  for (let j = -1; j <= SH; j++) for (let i = -1; i <= SW; i++) { if (cell(i, j)) continue; if (cell(i - 1, j) || cell(i + 1, j) || cell(i, j - 1) || cell(i, j + 1)) b.rect(ox + i * k + sway(j, o.lean, k), oy + j * k, k, k, o.solid ?? 0x0c0810); }
  for (let j = 0; j < SH; j++) for (let i = 0; i < SW; i++) { let c = cell(i, j); if (!c) continue; if (o.blink && c === 'd' && j === 3) c = 'q';
    const col = o.solid ?? (c in HAIRTONE ? o.hair[HAIRTONE[c]] : c in SHIRTTONE ? o.coat[SHIRTTONE[c]] : FIXED[c]); b.rect(ox + i * k + sway(j, o.lean, k), oy + j * k, k, k, col); }
}
/** leaning: the top of him moves sideways in whole blocks @param {number} j @param {number | undefined} lean @param {number} k */
const sway = (j, lean, k) => (lean ? Math.round(lean * (1 - j / SH) * 3) * k : 0);

/** the sprite through any rect function, at (ox, oy) top-left, every pixel k x k; flat: lying on his back (turned a quarter)
 * @param {(x: number, y: number, w: number, h: number, c: number) => void} rect @param {number} ox @param {number} oy @param {number} k
 * @param {{ hair: number[], coat: number[], scarf?: number[], grey?: boolean, flat?: boolean }} o */
export function paintSprite(rect, ox, oy, k, o) {
  const at = (/** @type {number} */ i, /** @type {number} */ j) => { if (o.flat) { const t = i; i = j; j = SH - 1 - t; } const r = BASE[j]; if (!r || i < 0 || i >= SW) return null; const c = r[i]; return !c || c === '.' ? null : c; };
  const W = o.flat ? SH : SW, H = o.flat ? SW : SH, grey = (/** @type {number} */ c) => { const l = ((c >> 16) & 255) * .3 + ((c >> 8) & 255) * .59 + (c & 255) * .11; return l < 40 ? c : [0x4a4a58, 0x8c8c9c, 0xc8c8d4][l < 90 ? 0 : l < 170 ? 1 : 2]; };
  for (let j = -1; j <= H; j++) for (let i = -1; i <= W; i++) if (!at(i, j) && (at(i - 1, j) || at(i + 1, j) || at(i, j - 1) || at(i, j + 1))) rect(ox + i * k, oy + j * k, k, k, 0x0c0810);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const c = at(i, j); if (!c) continue; let col = c in HAIRTONE ? o.hair[HAIRTONE[c]] : c in SHIRTTONE ? o.coat[SHIRTTONE[c]] : c === 'k' ? (o.scarf ?? [0, 0xd56446])[1] : FIXED[c]; if (o.grey) col = grey(col); rect(ox + i * k, oy + j * k, k, k, col); }
}

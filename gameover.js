// @ts-check
// GAME OVER (user): when he runs out of hearts (or falls) in a place with hearts. The world fades to black, GAME OVER drops in letter by
// letter, he lies on the floor in grey, and a dev types a comment. CONTINUE goes back to the last lamp; TITLE goes to the title screen
// (the save is kept, so C continues from there). Drawn like the character editor: big blocks, scanlines. The autopilot continues by itself.
import { INK, WHITE, GOLD, MAG } from './kit.js'; import { paintSprite, SH, SW } from './sprite.js';
const W = 640, H = 360;
const SAYS = ['he died. reload him.', 'again? reload.', 'that one hurt to watch.', 'respawn him. nobody saw that.', 'is the quest npc ok?', 'log it as a bug. reload.', 'he keeps doing that.'];
const HAIR = [0x673d27, 0xa97636, 0xbe8352], COAT = [0x3a7c74, 0x6cb2a8, 0x95d0c2];

/** @param {any} sim @param {number} deaths */
export function startOver(sim, deaths) { sim.over = { t: 0, pick: 0, said: SAYS[deaths % SAYS.length], go: false }; }

/** @param {any} sim @param {number} dt @param {any} input @param {boolean} demo @param {() => void} title @returns {boolean} true while the screen is up */
export function stepOver(sim, dt, input, demo, title) {
  const o = sim.over; if (!o) return false; o.t += dt; if (o.t < 1.6) return true;
  if (demo) { if (o.t > 2.4) end(sim); return true; }
  if (input.pressed('up') || input.pressed('down')) { o.pick ^= 1; sim.sound('ui_move'); }
  if (input.pressed('confirm') || input.pressed('jump') || input.pressed('interact')) { sim.sound('ui_select'); if (o.pick === 0) end(sim); else { sim.over = null; title(); } }
  return true;
}
/** @param {any} sim */
function end(sim) { sim.over = null; sim.dead = 0.0001; }

/** @param {any} sim @param {any} ui @param {any} u */
export function drawOver(sim, ui, u) {
  const o = sim.over; if (!o) return; const t = o.t, a = Math.min(1, Math.max(0, (t - .3) / .5));
  if (a < 1) { for (let y = 0; y < H; y += 8) for (let x = 0; x < W; x += 8) if ((x + y) / 8 < a * (W + H) / 8) ui.rect(x, y, 8, 8, INK, 1); return; }   // a diagonal wipe of black blocks, like an old console
  ui.rect(0, 0, W, H, INK, 1);
  // GAME OVER: each letter drops in and bounces once
  const word = 'GAME OVER', K = 4;
  [...word].forEach((ch, i) => { const at = t - .9 - i * .08; if (at < 0 || ch === ' ') return; const drop = Math.max(0, 1 - at / .25), y = 56 - Math.round(drop * 60) + (at > .25 && at < .35 ? -4 : 0); u.text(ch, 196 + i * 31, y, i < 4 ? MAG : WHITE, u.BIG); void K; });
  // him, on the floor, grey
  if (t > 1.2 && !(Math.floor(t * 10) % 23 === 0)) { const k = 4, ox = (W - SW * k) >> 1, oy = 228 - SH * k; ui.rect(ox - 12, 228, SW * k + 24, 4, 0x2a2038, 1); paintSprite((x, y, ww, hh, c) => ui.rect(x, y, ww, hh, c, 1), ox, oy, k, { hair: HAIR, coat: COAT, grey: true }); }
  // the dev's comment, typed
  if (t > 1.4) { const n = Math.min(o.said.length, Math.floor((t - 1.4) * 30)); u.text('DEV: ' + o.said.slice(0, n), W / 2, 244, 0x8a7a9a); }
  if (t > 1.6) ['CONTINUE', 'TITLE'].forEach((s, i) => { const on = o.pick === i, y = 278 + i * 28; if (on) u.text('>', W / 2 - 80, y, Math.floor(t * 3) % 2 ? GOLD : WHITE); u.text(s, W / 2, y, on ? GOLD : 0x6a5c78); });
  for (let y = 0; y < H; y += 3) ui.rect(0, y, W, 1, INK, .3);
}

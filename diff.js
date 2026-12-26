// @ts-check
// DIFFICULTY (user): EASY, NORMAL, HARD, NIGHTMARE. Chosen on the title screen (UP / DOWN) or in the pause menu (LEFT / RIGHT), kept on
// this computer apart from the save. It changes the hearts and how fast enemies, shots and bosses move. A rule of this game: harder
// has a limit, nothing kills in one hit, so even NIGHTMARE keeps two hearts.
// It also adds things where there is room for them: on HARD and NIGHTMARE some areas switch on extra traps (def.hard).
export const LEVELS = [
  { name: 'EASY', hearts: 5, speed: 0.8, drops: true, color: 0x8ff0c8 },
  { name: 'NORMAL', hearts: 3, speed: 1, drops: true, color: 0xffd69a },
  { name: 'HARD', hearts: 3, speed: 1.2, drops: true, color: 0xff8a58 },
  { name: 'NIGHTMARE', hearts: 2, speed: 1.4, drops: false, color: 0xff2f9a },
];
const KEY = 'placeholder-difficulty';
let i = 1; try { const g = globalThis.localStorage?.getItem(KEY), v = g == null ? NaN : Number(g); if (v >= 0 && v < LEVELS.length) i = v; } catch { /* no storage */ }
try { const q = new URLSearchParams(globalThis.location?.search ?? '').get('level'); if (q != null && +q >= 0 && +q < LEVELS.length) i = +q; } catch { /* no url */ }   // tests: ?level=3
/** the level now */ export const lv = () => LEVELS[i];
export const level = () => i;
/** @param {number} d step it by d (wraps) */
export function stepLevel(d) { i = (i + d + LEVELS.length) % LEVELS.length; try { globalThis.localStorage?.setItem(KEY, String(i)); } catch { /* no storage */ } return LEVELS[i]; }

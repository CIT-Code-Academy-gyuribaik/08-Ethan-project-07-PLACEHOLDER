// @ts-check
// THE MENU (the user's idea): the first screen, its own place, not over the village. A night sky, a big moon, hills drifting by,
// (no NPC on it: the user, 2026-12-29). The title drops in letter by letter.
// CONTINUE (if there is a save) · NEW GAME (asks first if a save would be lost) · SETTINGS · QUIT GAME (desktop app only).
// SETTINGS uses the same list as the pause screen (area.js sim.opts).
import { INK, WHITE, GOLD, MAG, hash } from '../kit.js';
const W = 640, H = 360, RELEASE = typeof location !== 'undefined' && new URLSearchParams(location.search).get('release') === '1';
const SKY = [0x140c1c, 0x1c1028, 0x261434, 0x321a40, 0x40204a, 0x502850, 0x603050], HILLS = [[0x2a1830, 236, .05, 30, .011], [0x1e1226, 262, .12, 22, .017], [0x140c1a, 292, .25, 14, .023]];

/** @type {any} */
export default {
  id: 'menu', nosave: true, width: 960, start: 900, exit: null, next: null, music: 'menu', clean: true,
  zones: { void: { tone: '#0c0810', top: 'edge', pattern: 'panels', cell: [32, 32] } }, tones: { edge: '#0c0810' },
  ground: [[0, 960, 340, 'void']], ledges: [], ladders: [], rides: [], blinks: [], glitches: [], springs: [], gears: [], pistons: [], thorns: [], flowers: [], checks: [], fires: [],
  light: { key: { azimuth: 90, elevation: 70, color: '#f4e8d8', intensity: .2 }, fill: { near: .1, far: .1 }, haze: { color: '#0c0810', from: .1, to: .4 } },
  /** @param {any} b */
  build(b) { b.add('sky', 'sky', b.F(0, 0, 1, 1), '#0c0810'); },
  folk: [], story: [],
  /** @param {any} sim */
  init(sim) {
    sim.v = { page: 'main', i: 0, sure: false, gone: false, drop: [] }; sim.objective = '';
    sim.world.addSolid(860, 0, 8, 340); sim.world.addSolid(950, 0, 8, 340); sim.look.on = true; sim.look.x = 316; sim.look.y = 180; sim.bound = true;
  },
  goal: () => 900,
  bot: () => true,
  /** @param {any} sim */
  rows(sim) { return sim.v.page === 'main' ? [...(sim.saved ? ['CONTINUE'] : []), 'NEW GAME', 'SETTINGS', ...(RELEASE ? ['QUIT GAME'] : [])] : [...sim.opts.list.filter((/** @type {string} */ k) => k !== 'QUIT GAME'), 'BACK']; },
  /** @param {any} sim @param {number} dt */
  update(sim, dt) {
    const s = sim.v, def = sim.def ?? this; sim.look.on = true; sim.look.x = 316; sim.look.y = 180; if (s.gone || sim.leaving) return;
    const start = () => { s.gone = true; sim.sound('ui_open'); sim.swap('editor', {}, { out: 24, hold: 10, in: 20 }); };
    if (sim.demo) { if (sim.t > 1) start(); return; }
    const list = def.rows(sim), hit = (/** @type {string} */ k) => sim.hit(k), ok = hit('confirm') || hit('interact'), d = hit('left') ? -1 : hit('right') ? 1 : 0;
    if (s.i >= list.length) s.i = 0;
    if (hit('up')) { s.i = (s.i + list.length - 1) % list.length; s.sure = false; sim.sound('ui_move'); }
    if (hit('down')) { s.i = (s.i + 1) % list.length; s.sure = false; sim.sound('ui_move'); }
    const k = list[s.i];
    if (s.page === 'settings') {
      if (hit('cancel') || (ok && k === 'BACK')) { s.page = 'main'; s.i = def.rows(sim).indexOf('SETTINGS'); sim.sound('ui_back'); return; }
      if (d || ok) sim.opts.change(k, d, ok);
      return;
    }
    if (!ok) return;
    if (k === 'CONTINUE') { sim.sound('ui_select'); sim.menuPick = 'CONTINUE'; }
    else if (k === 'NEW GAME') { if (sim.saved && !s.sure) { s.sure = true; sim.sound('error'); } else start(); }
    else if (k === 'SETTINGS') { s.page = 'settings'; s.i = 0; sim.sound('ui_select'); }
    else if (k === 'QUIT GAME') window.close();
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v, t = sim.t, R = Math.round, def = sim.def ?? this;
    // the sky in bands, stars, the moon
    for (let i = 0; i < SKY.length; i++) ui.rect(0, i * 36, W, 36, SKY[i], 1); ui.rect(0, SKY.length * 36, W, H, SKY[SKY.length - 1], 1);
    for (let i = 0; i < 70; i++) { const x = R(hash(i, 1) * W / 2) * 2, y = R(hash(i, 2) * 110) * 2, on = (t * (1 + hash(i, 3) * 2) + i) % 3 > .4; if (on) ui.rect(x, y, hash(i, 4) > .85 ? 4 : 2, hash(i, 4) > .85 ? 4 : 2, hash(i, 5) > .5 ? WHITE : 0xc8b8e8, 1); }
    { const mx = 520, my = 96, r = 46; for (let y = -r; y <= r; y += 4) { const w = R(Math.sqrt(r * r - y * y) / 4) * 4; ui.rect(mx - w, my + y, w * 2, 4, 0xf0dcb0, 1); ui.rect(mx - w, my + y, 4, 4, 0xd8bc90, 1); }
      for (const [cx, cy, cr] of [[-14, -12, 8], [12, 8, 12], [-8, 22, 6], [22, -18, 5]]) ui.rect(mx + cx - cr / 2, my + cy - cr / 2, cr, cr, 0xd8bc90, 1);
      for (let y = -r - 12; y <= r + 12; y += 4) { const w = R(Math.sqrt((r + 12) ** 2 - y * y) / 4) * 4; ui.rect(mx - w, my + y, w * 2, 4, 0xf0dcb0, .05); } }
    // clouds drifting
    for (let i = 0; i < 4; i++) { const x = R(((i * 190 + t * (6 + i * 2)) % 820) - 120) & ~3, y = 40 + i * 34; ui.rect(x, y, 64 + i * 8, 8, 0x7a4a6a, .6); ui.rect(x + 12, y - 6, 34, 6, 0x7a4a6a, .6); }
    // hills, far to near, moving slowly
    HILLS.forEach(([c, base, sp, amp, f], j) => { for (let x = 0; x < W; x += 4) { const q = x + t * sp * 60, y = R((base + Math.sin(q * f) * amp + Math.sin(q * f * 2.3 + j) * amp * .4) / 4) * 4; ui.rect(x, y, 4, H - y, c, 1); } });
    // a few trees on the middle hill
    for (let i = 0; i < 7; i++) { const x = (R(((i * 97 - t * .12 * 60) % 760 + 760) % 760) - 60) & ~3, q = x + t * .12 * 60, y = R((262 + Math.sin(q * .017) * 22 + Math.sin(q * .017 * 2.3 + 1) * 8.8) / 4) * 4; ui.rect(x + 6, y - 14, 4, 14, 0x140c1a, 1); ui.rect(x, y - 30, 16, 18, 0x1e1226, 1); ui.rect(x + 4, y - 36, 8, 6, 0x1e1226, 1); }
    // fireflies
    for (let i = 0; i < 14; i++) { const x = R(hash(i, 7) * W + Math.sin(t * .7 + i) * 20), y = R(230 + hash(i, 8) * 110 + Math.cos(t * .9 + i * 2) * 10); if ((t * 1.5 + i * .37) % 2 < 1.4) ui.rect(x & ~1, y & ~1, 2, 2, 0xf8e888, 1); }
    // the title, dropping in letter by letter, a shine now and then
    { const T = 'PLACEHOLDER', F = u.BIG, full = u.font.measure(T, F), x0 = R(W / 2 - full / 2), sweep = ((t - 1.6) % 4.5) * 260 - 40;
      for (let i = 0; i < T.length; i++) { const kk = t * 3.2 - i * .28; if (kk <= 0) continue; const e = Math.min(1, kk), drop = kk < 1 ? -60 * (1 - e) * (1 - e) : kk < 1.25 ? -Math.sin((kk - 1) / .25 * Math.PI) * 5 : R(Math.sin(t * 2 + i * .6) * 1.2), x = x0 + u.font.measure(T.slice(0, i), F), cw = u.font.measure(T[i], F);
        if (kk > .9 && !s.drop[i]) { s.drop[i] = 1; sim.sound('ui_move', { gain: .35, pitch: .8 + i * .05 }); }
        const lit = t > 1.6 && Math.abs(x + cw / 2 - x0 - sweep) < 26; u.font.draw(ui, T[i], x, 22 + R(drop), { font: F, color: lit ? WHITE : GOLD, align: 'left', shadow: INK, outline: INK }); } }
    if (t > 1.3) u.text('a cosy little village'.slice(0, Math.floor((t - 1.3) * 24)), W / 2, 66, 0xf0c8b8);
    if (t < 1.2 || s.gone) { scan(ui); return; }
    // the menu
    const list = def.rows(sim), x = 190, y0 = 116, row = s.page === 'main' ? 34 : 36, h = list.length * row + 18, on = Math.floor(t * 3) % 2;
    u.plate(x - 120, y0 - 12, 240, h, 0x8f6446);
    list.forEach((/** @type {string} */ k, i) => { const y = y0 + i * row, me = i === s.i;
      if (me) { ui.rect(x - 110, y - 5, 220, row - 6, 0x3a2430, 1); u.text('>', x - 96 + (on ? 2 : 0), y, GOLD); }
      if (s.page === 'main') { const label = k === 'NEW GAME' && me && s.sure ? 'SURE? NEW GAME' : k; u.text(label, x, y, me ? (s.sure && k === 'NEW GAME' ? MAG : WHITE) : 0xb89878); if (k === 'NEW GAME' && me && s.sure) u.text('your save will be lost', x, y + 15, 0x9a8478); }
      else if (k === 'BACK') u.text('BACK', x, y + 6, me ? WHITE : 0xb89878);
      else { u.text(k, x, y - 2, me ? WHITE : 0x9a8478); const v = sim.opts.value(k);
        if (typeof v === 'number') { const n = R(v * 10); for (let j = 0; j < 10; j++) { ui.rect(x - 50 + j * 10, y + 14, 8, 11, INK, 1); ui.rect(x - 49 + j * 10, y + 15, 6, 9, j < n ? (me ? GOLD : 0xb89878) : 0x4a3830, 1); } }
        else u.text(v, x, y + 13, me ? GOLD : 0xb89878);
        if (me) { u.text('<', x - 70, y + 13, GOLD); u.text('>', x + 70, y + 13, GOLD); } } });
    u.text(s.page === 'main' ? 'UP DOWN  choose     SPACE  select' : 'LEFT RIGHT  change     ESC  back', 190, 336, 0x9a8478);
    scan(ui);
  },
};
/** faint scanlines, like the creator screen @param {any} ui */
function scan(ui) { for (let y = 0; y < H; y += 3) ui.rect(0, y, W, 1, 0x000000, .12); }

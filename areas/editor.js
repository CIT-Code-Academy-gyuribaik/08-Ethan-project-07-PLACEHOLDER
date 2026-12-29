// @ts-check
// BEFORE EVERYTHING (the user's idea): a dark, empty place and one light. "CREATE YOUR CHARACTER". A blank grey figure floats in the
// light, and the player gives it hair, clothes and one special thing, and it fills with colour. "THIS IS YOU." Then the devs' cursor
// slides in: it is the quest NPC. Their selection box closes on him, the special thing falls and breaks, the colours drain back to
// the default form, the name NPC_07 is stamped under him, and the light goes out. He is an NPC: he does not even choose his form.
// RETRO (user): everything is drawn on the UI layer in big blocks. The figure is a hand-made 18 x 24 sprite, each pixel 6 x 6 on
// screen, in a small old-console palette; the light is dithered and the screen has scanlines.
import { INK, WHITE, GOLD, MAG, CYAN } from '../kit.js'; import { BASE, FIXED } from '../sprite.js';
const W = 640, H = 360, CX = 320, FEET = 276, PX = 6;
/** [name, dark, mid, light]; the first ones are his real colours, taken from his sprite */
const HAIRS = /** @type {[string, number, number, number][]} */ ([['BROWN', 0x673d27, 0xa97636, 0xbe8352], ['BLACK', 0x101018, 0x282838, 0x4c4c68], ['BLOND', 0x7c5410, 0xd8a830, 0xfce070], ['RED', 0x6c1410, 0xc03018, 0xf06838], ['SILVER', 0x585868, 0xa0a0b4, 0xe8e8f4], ['PINK', 0x84204c, 0xe0609c, 0xfca8d0]]);
const CLOTHES = /** @type {[string, number, number, number][]} */ ([['TEAL', 0x3a7c74, 0x6cb2a8, 0x95d0c2], ['RED', 0x6c1410, 0xc83020, 0xf8704c], ['GOLD', 0x704c08, 0xd09820, 0xfcd860], ['VIOLET', 0x302064, 0x6844b8, 0xa888ec], ['BLUE', 0x14286c, 0x2858d0, 0x6c9cfc], ['PINK', 0x84204c, 0xe0609c, 0xfca8d0]]);
const EXTRAS = ['SCARF', 'CAPE', 'CROWN', 'SWORD', 'WINGS'];
const STEPS = /** @type {[string, number][]} */ ([['HAIR', HAIRS.length], ['CLOTHES', CLOTHES.length], ['SOMETHING SPECIAL', EXTRAS.length]]);
const RAMP = /** @type {Record<string, number[]>} */ ({ k: [0x8a2c1c, 0xd56446, 0xf0906c], R: [0x8a2c1c, 0xd56446, 0xf0906c], G: [0x704c08, 0xd09820, 0xfce070], T: [0x404c70, 0x98a8cc, 0xf0f4fc], W: [0x8088a8, 0xd0d8ec, 0xffffff], x: [0x303038, 0x686874, 0xa4a4b0] });
const HAIRTONE = /** @type {Record<string, number>} */ ({ e: 1, i: 2, j: 2, l: 3 }), SHIRTTONE = /** @type {Record<string, number>} */ ({ n: 2, p: 3 });
const GW = 30, GH = 32, BX = 6, BY = 4;   // the grid, and where the body sits in it
const fallRamp = (/** @type {string} */ k) => (k === 'CROWN' ? RAMP.G : k === 'SWORD' ? RAMP.T : k === 'WINGS' ? RAMP.W : RAMP.R);

/** @type {any} */
export default {
  id: 'editor', nosave: true, width: 960, start: 900, exit: null, next: null, music: 'void', clean: true,
  zones: { void: { tone: '#0c0810', top: 'edge', pattern: 'panels', cell: [32, 32] } }, tones: { edge: '#0c0810' },
  ground: [[0, 960, 340, 'void']], ledges: [], ladders: [], rides: [], blinks: [], glitches: [], springs: [], gears: [], pistons: [], thorns: [], flowers: [], checks: [], fires: [],
  light: { key: { azimuth: 90, elevation: 70, color: '#f4e8d8', intensity: .2 }, fill: { near: .1, far: .1 }, haze: { color: '#0c0810', from: .1, to: .4 } },
  /** @param {any} b */
  build(b) { b.add('sky', 'sky', b.F(0, 0, 1, 1), '#0c0810'); },
  folk: [], story: [],
  /** @param {any} sim */
  init(sim) {
    sim.v = { step: 'intro', t: 0, i: 0, pick: [1, 1, 1], pops: [], bits: [], light: 0, cur: { x: 620, y: 40 }, box: 0, hop: 0, cut: 0, fall: null, stamp: 0, glow: 0, reset: 0, flash: 0, shown: [false, false, false] }; sim.objective = '';
    sim.world.addSolid(860, 0, 8, 340); sim.world.addSolid(950, 0, 8, 340); sim.moved = true; sim.look.on = true; sim.look.x = 316; sim.look.y = 180; sim.bound = true;
  },
  goal: () => 900,
  bot: () => true,
  /** @param {any} sim @param {number} dt */
  update(sim, dt) {
    const s = sim.v, hit = (/** @type {string} */ k) => sim.hit(k), demo = sim.demo, ok = hit('confirm') || hit('jump') || hit('interact'); s.t += dt; sim.look.on = true; sim.look.x = 316; sim.look.y = 180;
    for (const p of s.pops) p.t -= dt; s.pops = s.pops.filter((/** @type {any} */ p) => p.t > 0);
    for (const q of s.bits) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; if (q.y > FEET + 4) { q.y = FEET + 4; q.vy *= -.3; q.vx *= .6; } } s.bits = s.bits.filter((/** @type {any} */ q) => q.t > 0);
    s.hop = Math.max(0, s.hop - dt); s.cut = Math.max(0, s.cut - dt); if (s.cut > 0) s.light = s.cut > .12 && s.cut < .26 ? .5 : .04; else s.light += ((s.step === 'dark' || s.step === 'gone' ? 0 : 1) - s.light) * Math.min(1, dt * (s.step === 'dark' ? 2.5 : 1.4)); s.glow = Math.max(0, s.glow - dt); s.flash = Math.max(0, s.flash - dt);
    const pop = (/** @type {number} */ n = 12, /** @type {number} */ c = GOLD) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28; s.pops.push({ x: CX + Math.cos(a) * 30, y: FEET - 84 + Math.sin(a) * 50, vx: Math.cos(a) * 110, vy: Math.sin(a) * 110, t: .45, c }); } };
    if (s.step === 'intro') { if (s.t > 2.4 || (ok && s.t > .6)) { s.step = 'pick'; s.t = 0; } return; }
    if (s.step === 'pick') { const n = STEPS[s.i][1];
      if (demo) { if (s.t > .5) { s.pick[s.i] = 1 + (s.i * 2) % (n - 1); s.shown[s.i] = true; pop(); sim.sound('ui_select'); s.i++; s.t = 0; if (s.i >= STEPS.length) { s.step = 'you'; s.glow = 1.6; } } return; }
      if (hit('left') || hit('right')) { s.pick[s.i] = (s.pick[s.i] + (hit('left') ? n - 1 : 1)) % n; s.shown[s.i] = true; pop(8); s.hop = .22; sim.sound('ui_select', { pitch: 1.2 + s.i * .1 }); }
      if (!s.shown[s.i] && s.t > .1) { s.shown[s.i] = true; pop(8, WHITE); }
      if (ok && s.t > .25) { s.i++; s.t = 0; s.hop = .3; sim.sound('pickup', { pitch: .9 + s.i * .1 }); pop(16); if (s.i >= STEPS.length) { s.step = 'you'; s.glow = 1.6; s.t = 0; } } return; }
    if (s.step === 'you') { if (s.t > 2.6 || (ok && s.t > 1)) { s.step = 'cursor'; s.t = 0; s.cut = .5; s.cur = { x: 700, y: -30 }; sim.sound('land_hard', { pitch: .6 }); sim.sound('error', { pitch: .7 }); sim.cam.addTrauma(.45); } return; }
    if (s.step === 'cursor') { const f = s.cut > 0 ? 0 : Math.min(1, dt * 7); s.cur.x += (CX + 70 - s.cur.x) * f; s.cur.y += (FEET - 170 - s.cur.y) * f;
      if (s.t > 1.2 && !s.talked && s.pick.every((/** @type {number} */ v) => v === 0)) { s.talked = s.same = true; sim.talk([['DEV', 'wait. that is the quest npc.'], ['DEV 2', 'huh. he made himself look... normal.'], ['DEV', 'he picked it HIMSELF?'], ['DEV', 'no. npcs do not pick. we made him like this.'], ['DEV', 'reset it anyway.']]); sim.after = () => { s.step = 'box'; s.t = 0; sim.sound('ui_select'); }; }
      if (s.t > 1.2 && !s.talked) { s.talked = true; const x = EXTRAS[s.pick[2]].toLowerCase(); sim.talk([['DEV', 'wait. that is the quest npc.'], ['DEV 2', `who gave him ${x === 'wings' ? 'wings' : `a ${x}`}?`], ['DEV', 'reset. default form.']]); sim.after = () => { s.step = 'box'; s.t = 0; sim.sound('ui_select'); }; } return; }
    if (s.step === 'box') { s.box = Math.min(1, s.t / .7); if (s.t > 1) { s.step = 'reset'; s.t = 0; s.reset = 0; } return; }
    if (s.step === 'reset') { if (s.t > .75) { s.t = 0; s.flash = .15; sim.sound('hit', { pitch: .7 + s.reset * .15 }); sim.cam.addTrauma(.3);
        if (s.reset === 0) { if (s.pick[2] !== 0) s.fall = { kind: EXTRAS[s.pick[2]], y: 0, vy: -160 }; s.pick[2] = 0; }
        else if (s.reset === 1) { s.pick[1] = 0; pop(14, CLOTHES[0][3]); } else { s.pick[0] = 0; pop(14, HAIRS[0][3]); }
        if (++s.reset >= 3) { s.step = 'stamp'; s.t = 0; } } }
    if (s.fall) { const f = s.fall; f.vy += 900 * dt; f.y += f.vy * dt; if (FEET - 110 + f.y > FEET - 6) { const c = fallRamp(f.kind); for (let i = 0; i < 14; i++) s.bits.push({ x: CX - 12 + Math.random() * 24, y: FEET - 8, vx: (Math.random() - .5) * 300, vy: -100 - Math.random() * 220, t: 1.2, c: c[1 + (i % 2)] }); sim.sound('explosion', { pitch: 1.6, gain: .6 }); s.fall = null; } }
    if (s.step === 'stamp') { if (s.t > .6 && !s.stamp) { s.stamp = 1; sim.sound('land_hard'); sim.cam.addTrauma(.5); }
      if (s.t > 1.4 && !s.said) { s.said = true; sim.talk(s.same ? [['DEV 2', 'nothing changed.'], ['DEV', 'good. now it is OUR choice. lights off.']] : [['DEV 2', 'he looked happy.'], ['DEV', 'npcs do not choose. lights off.']]); sim.after = () => { s.step = 'dark'; s.t = 0; sim.sound('ui_back'); }; } return; }
    if (s.step === 'dark' && s.t > 1.6) { s.step = 'gone'; sim.swap('village', { made: true }, { out: 2, hold: 10, in: 30 }); }
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v, t = sim.t, L = s.light; ui.rect(0, 0, W, H, INK, 1); if (s.step === 'gone') return;
    // the light: a cone of dithered blocks, brighter in the middle, and a stepped pool on the floor
    const B = 4, cone = [0x1c1428, 0x2a2038, 0x3a2e4c];
    for (let y = 0; y < FEET + 4; y += B) { const half = 30 + y * .32; for (let x = Math.floor((CX - half) / B) * B; x < CX + half; x += B) { const d = Math.abs(x + B / 2 - CX) / half, lv = (1 - d) * L * (.55 + .45 * y / FEET) * 3, k = Math.floor(lv), ix = (x / B + y / B) & 1, c = k + (lv - k > (ix ? .66 : .33) ? 1 : 0) - 1; if (c >= 0) ui.rect(x, y, B, B, cone[Math.min(2, c)], 1); } }
    for (let j = 0; j < 3; j++) { const w = Math.round((96 - j * 30) * L / B) * B; ui.rect(CX - w, FEET + 4, w * 2, B, [0x2a2038, 0x3a2e4c, 0x4c3e60][j], 1); }
    if (L < .08) { scan(ui); return; }
    // the figure, two frames of bob like an old idle animation
    const bob = (Math.floor(t * 2) % 2 ? 0 : -PX) - Math.round(Math.sin(Math.min(1, s.hop / .22) * Math.PI) * 4) * PX, ex = EXTRAS[s.pick[2]], blank = s.step === 'intro' || (s.step === 'pick' && s.i === 0 && !s.shown[0]), hasEx = !blank && (s.i > 2 || s.step !== 'pick' || s.shown[2]);
    const fx = CX - (GW * PX) / 2, fy = FEET - (BY + 26) * PX + bob;
    if (s.glow > 0) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28 + t * 2; ui.rect(Math.round((CX + Math.cos(a) * 84) / PX) * PX, Math.round((FEET - 84 + Math.sin(a) * 100) / PX) * PX, PX, PX, i % 2 ? GOLD : WHITE, 1); }
    figure(ui, fx, fy, s.pick, blank, hasEx ? ex : '', t, s.flash > 0 ? WHITE : undefined);
    // what falls off, sparkles, broken bits: all whole blocks
    if (s.fall) { const y = Math.round((FEET - 110 + s.fall.y) / PX) * PX, c = fallRamp(s.fall.kind); ui.rect(CX - 4 * PX, y - PX, 8 * PX, 4 * PX, INK, 1); ui.rect(CX - 3 * PX, y, 6 * PX, 2 * PX, c[1], 1); ui.rect(CX - 3 * PX, y, 2 * PX, PX, c[2], 1); }
    for (const p of s.pops) { const k = .45 - p.t, z = p.t > .2 ? 6 : 3; ui.rect(Math.round((p.x + p.vx * k) / 3) * 3, Math.round((p.y + p.vy * k) / 3) * 3, z, z, p.c, 1); }
    for (const q of s.bits) ui.rect(Math.round(q.x / 3) * 3, Math.round(q.y / 3) * 3, 6, 6, q.c, 1);
    // the devs: a marching selection box of blocks, and their pointer
    if (s.box > 0 && s.step !== 'dark') { const w = Math.round((150 + (1 - s.box) * 160) / PX) * PX, hh = Math.round((186 + (1 - s.box) * 120) / PX) * PX, x0 = CX - w / 2, y0 = Math.round((FEET - 92 - hh / 2) / PX) * PX, m = Math.floor(t * 8) % 2, col = s.step === 'reset' && Math.floor(t * 8) % 2 ? MAG : CYAN;
      for (let i = 0; i <= w; i += PX) if ((i / PX + m) % 2) { ui.rect(x0 + i - 2, y0 - 2, 4, 4, col, 1); ui.rect(x0 + i - 2, y0 + hh - 2, 4, 4, col, 1); }
      for (let j = 0; j <= hh; j += PX) if ((j / PX + m) % 2) { ui.rect(x0 - 2, y0 + j - 2, 4, 4, col, 1); ui.rect(x0 + w - 2, y0 + j - 2, 4, 4, col, 1); }
      for (const [hx, hy] of [[x0, y0], [x0 + w, y0], [x0, y0 + hh], [x0 + w, y0 + hh]]) { ui.rect(hx - 6, hy - 6, 12, 12, INK, 1); ui.rect(hx - 3, hy - 3, 6, 6, WHITE, 1); } }
    if (['cursor', 'box', 'reset', 'stamp'].includes(s.step)) pointer(ui, Math.round(s.cur.x / 3) * 3, Math.round(s.cur.y / 3) * 3);
    // words
    if (s.step === 'intro' || s.step === 'pick') { const n = Math.min(21, Math.floor((s.step === 'intro' ? s.t : 9) * 14)); u.text('CREATE YOUR CHARACTER'.slice(0, n), CX, 20, GOLD); }
    if (s.step === 'pick') { const [label] = STEPS[s.i], v = s.i === 0 ? HAIRS[s.pick[0]][0] : s.i === 1 ? CLOTHES[s.pick[1]][0] : EXTRAS[s.pick[2]], on = Math.floor(t * 3) % 2;
      u.text(label, CX, 290, 0xb8a8d0); u.text(v, CX, 310, WHITE); u.text('<', CX - 90, 310, on ? GOLD : WHITE); u.text('>', CX + 90, 310, on ? GOLD : WHITE);
      { const n = STEPS[s.i][1], w = 27, x0 = CX - (n * w) / 2 + 3; for (let k = 0; k < n; k++) { const x = x0 + k * w, me = k === s.pick[s.i], c = s.i === 0 ? HAIRS[k][2] : s.i === 1 ? CLOTHES[k][2] : (me ? GOLD : 0x8a7aa0), y = me ? 258 : 261; if (me) ui.rect(x - 3, y - 3, 27, 27, WHITE, 1); ui.rect(x - 1, y - 1, 23, 23, INK, 1); if (s.i < 2) { ui.rect(x, y, 21, 21, c, 1); ui.rect(x, y, 21, 6, s.i === 0 ? HAIRS[k][3] : CLOTHES[k][3], 1); ui.rect(x, y + 18, 21, 3, s.i === 0 ? HAIRS[k][1] : CLOTHES[k][1], 1); } else ui.rect(x + 7, y + 7, 7, 7, c, 1); } }
      for (let i = 0; i < 3; i++) ui.rect(CX - 27 + i * 18, 334, 12, 6, i < s.i ? GOLD : i === s.i ? (on ? WHITE : GOLD) : 0x3a3050, 1); u.text('LEFT RIGHT  change     SPACE  choose', CX, 342, 0x6a5c78); }
    if (s.step === 'you') u.text('THIS IS YOU.', CX, 20, s.t % .8 < .6 ? GOLD : WHITE);
    if (s.stamp && s.step !== 'dark') { ui.rect(CX - 72, 294, 144, 36, MAG, 1); ui.rect(CX - 68, 298, 136, 28, 0x2a0c1c, 1); u.text('NPC_07', CX, 304, MAG); }
    scan(ui);
  },
};

/** old screen: a dark line every third row, and dark blocky corners @param {any} ui */
function scan(ui) {
  for (let y = 0; y < H; y += 3) ui.rect(0, y, W, 1, INK, .3);
  for (let i = 0; i < 5; i++) { const w = (5 - i) * 6; for (const [x, y] of [[0, i * 6], [W - w, i * 6], [0, H - 6 - i * 6], [W - w, H - 6 - i * 6]]) ui.rect(x, y, w, 6, INK, 1); }
}

/** the devs' pointer, every pixel a 3 x 3 block @param {any} ui @param {number} x @param {number} y */
function pointer(ui, x, y) {
  const rows = ['#', '##', '#.#', '#..#', '#...#', '#....#', '#.....#', '#......#', '#....###', '#.#..#', '## #..#', '#   #..#', '     #.#', '     ##'];
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] !== ' ') ui.rect(x + i * 3, y + j * 3, 3, 3, row[i] === '#' ? INK : WHITE, 1); });
}

/** the sprite: his body, the extra painted in, an ink outline round everything
 * @param {any} ui @param {number} ox @param {number} oy @param {number[]} pick @param {boolean} blank @param {string} ex @param {number} t @param {number} [solid] */
function figure(ui, ox, oy, pick, blank, ex, t, solid) {
  const g = /** @type {(string | null)[]} */ (new Array(GW * GH).fill(null)), set = (/** @type {number} */ x, /** @type {number} */ y, /** @type {string} */ k) => { if (x >= 0 && y >= 0 && x < GW && y < GH) g[y * GW + x] = k; };
  const rect = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h, /** @type {string} */ k) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) set(BX + x + i, BY + y + j, k); };
  // behind him (he faces right, so his back is on the left)
  if (ex === 'CAPE') for (let j = 10; j < 25; j++) { const f = Math.floor((j - 10) / 3); rect(4 - f, j, 6 + f, 1, 'R'); }
  if (ex === 'WINGS') { const f = Math.floor(t * 4) % 2; for (const [x, y, w, h] of [[0, 9 - f, 6, 3], [-1, 12 - f, 6, 3], [1, 15 - f, 4, 2]]) rect(x, y, w, h, 'W'); }
  // his body; without the scarf, its pixels become shirt or nothing
  BASE.forEach((row, j) => { for (let i = 0; i < row.length; i++) { let k = row[i]; if (k === '.') continue; if (k === 'k' && ex !== 'SCARF' && !blank) { if (j > 12) continue; k = 'p'; } set(BX + i, BY + j, k); } });
  // in front
  if (ex === 'CROWN') { rect(6, -1, 7, 2, 'G'); for (const x of [6, 9, 12]) rect(x, -3, 1, 2, 'G'); rect(9, -1, 1, 1, 'R'); }
  if (ex === 'SWORD') { rect(14, 5, 1, 13, 'T'); rect(12, 18, 5, 1, 'G'); rect(14, 19, 1, 3, 'c'); }
  const hair = HAIRS[pick[0]], shirt = CLOTHES[pick[1]], grey = (/** @type {number} */ c) => { const l = ((c >> 16) & 255) * .3 + ((c >> 8) & 255) * .59 + (c & 255) * .11; return l < 40 ? c : RAMP.x[l < 90 ? 0 : l < 170 ? 1 : 2]; };
  const at = (/** @type {number} */ x, /** @type {number} */ y) => (x < 0 || y < 0 || x >= GW || y >= GH ? null : g[y * GW + x]);
  for (let y = -1; y <= GH; y++) for (let x = -1; x <= GW; x++) if (!at(x, y) && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) ui.rect(ox + x * PX, oy + y * PX, PX, PX, solid ?? INK, 1);
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const k = at(x, y); if (!k) continue; let c;
    if (k in FIXED) c = FIXED[k]; else if (k in HAIRTONE) c = hair[HAIRTONE[k]]; else if (k in SHIRTTONE) c = shirt[SHIRTTONE[k]];
    else { const r = RAMP[k] ?? RAMP.x, up = at(x, y - 1), l = at(x - 1, y), rr = at(x + 1, y); c = up !== k || l !== k ? r[2] : rr !== k ? r[0] : r[1]; }
    if (blank) c = grey(c); if (solid !== undefined) c = solid; ui.rect(ox + x * PX, oy + y * PX, PX, PX, c, 1); }
}

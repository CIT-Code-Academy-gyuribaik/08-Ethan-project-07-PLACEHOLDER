// @ts-check
// THE SERVER (user, optional): a HIDDEN room (world.js ROOMS.server) behind a wall of the old town, past the place where Pixel had to
// stay ("PIXEL. v0.1 only."). In it: the server the old versions run on. He can hack it and change its version. Only 0.6.23 is a real version that Pixel can run on: then Pixel can
// leave the old town and comes with him everywhere (RUN.pixel, kept in the save; the "happy ending?" ending will need it).
// The game does not tell the number; the user will hide it in the world later. Drawn like the editor: big blocks and scanlines.
import { INK, WHITE, GOLD, MAG, CYAN, ST, R_DARK } from './kit.js';
const W = 640, H = 360, WANT = [0, 6, 23], MAX = [9, 9, 99];

/** @param {any} sim @param {() => void} won */
export function createHack(sim, won) {
  const S = { on: false, f: [0, 1, 0], i: 0, t: 0, msg: '', mt: 0, bad: 0, ok: false };
  return {
    S,
    open() { S.on = true; S.t = 0; S.i = 0; S.msg = ''; S.mt = 0; sim.modal = true; sim.bound = true; sim.sound('ui_open'); },
    close() { S.on = false; sim.modal = false; sim.bound = false; sim.quiet = 6; sim.sound('ui_back'); },
    /** @param {number} dt @param {any} input @returns {boolean} true while it is up */
    update(dt, input) {
      if (!S.on) return false; S.t += dt; S.mt = Math.max(0, S.mt - dt); if (S.ok) { if (S.t > 1.4) { S.on = false; sim.modal = false; sim.bound = false; sim.quiet = 6; won(); } return true; }
      if (S.t < .2) return true;
      if (input.pressed('pause') || input.pressed('map')) { this.close(); return true; }
      if (input.pressed('left')) { S.i = (S.i + 2) % 3; sim.sound('ui_move'); } if (input.pressed('right')) { S.i = (S.i + 1) % 3; sim.sound('ui_move'); }
      const n = MAX[S.i] + 1; if (input.pressed('up')) { S.f[S.i] = (S.f[S.i] + 1) % n; sim.sound('ui_select', { pitch: 1.3 }); } if (input.pressed('down')) { S.f[S.i] = (S.f[S.i] + n - 1) % n; sim.sound('ui_select', { pitch: 1.1 }); }
      if (input.pressed('confirm') || input.pressed('interact') || input.pressed('jump')) {
        if (S.f.every((v, i) => v === WANT[i])) { S.ok = true; S.t = 0; S.msg = 'VERSION 0.6.23 FOUND.  PIXEL: COMPATIBLE'; sim.sound('pickup'); sim.cam.addTrauma(.3); }
        else { S.bad++; S.mt = 1.6; S.msg = S.f.join('.') === '0.1.0' ? 'THAT IS THE VERSION NOW.' : `VERSION ${S.f.join('.')} NOT FOUND.`; sim.sound('error'); sim.cam.addTrauma(.15); }
      }
      return true;
    },
    /** @param {any} ui @param {any} u */
    ui(ui, u) {
      if (!S.on) return; const t = sim.t, X = 90, Y = 50, w = 460, h = 260;
      ui.rect(0, 0, W, H, INK, .78); ui.rect(X - 3, Y - 3, w + 6, h + 6, INK, 1); ui.rect(X, Y, w, h, 0x0e1a14, 1);
      ui.rect(X, Y, w, 22, 0x1c4a34, 1); u.text('OLD SERVER   root@v0.1', W / 2, Y + 4, 0x8ff0c8);
      const line = (/** @type {string} */ s, /** @type {number} */ y, c = 0x6cd8a0) => u.text(s, W / 2, y, c);
      line('> SERVER VERSION', Y + 40); line('> SET IT:', Y + 62, 0x4a9a78);
      // three fields, every digit in a box of blocks
      const xs = [W / 2 - 110, W / 2 - 10, W / 2 + 90];
      S.f.forEach((v, i) => { const x = xs[i], on = S.i === i && !S.ok, c = S.ok ? GOLD : on ? WHITE : 0x6cd8a0; ui.rect(x - 34, Y + 92, 68, 48, on ? 0x2a6a4c : 0x16302a, 1); ui.rect(x - 31, Y + 95, 62, 42, 0x0a140f, 1); u.text(String(v), x, Y + 104, c, u.BIG);
        if (on) { const k = Math.floor(t * 3) % 2; u.text('^', x, Y + 80, k ? GOLD : WHITE); u.text('v', x, Y + 142, k ? GOLD : WHITE); } if (i < 2) ui.rect(x + 46, Y + 128, 6, 6, 0x6cd8a0, 1); });
      if (S.msg && (S.mt > 0 || S.ok)) line(S.msg, Y + 176, S.ok ? GOLD : MAG); else line(Math.floor(t * 2) % 2 ? '_' : '', Y + 176);
      if (!S.ok) u.text('ARROWS  change     SPACE  enter     P  leave', W / 2, Y + h - 24, 0x3a7a5c);
      for (let y = Y; y < Y + h; y += 3) ui.rect(X, y, w, 1, INK, .35); void CYAN;
    },
  };
}

/** the server room: its terminal, the hack, and Pixel running in when it works @param {any} def @param {number} x @param {number} floor */
export function mountServer(def, x, floor) {
  const init = def.init, update = def.update, draw = def.draw, ui = def.ui;
  def.init = (/** @type {any} */ sim) => { init?.(sim); const s = sim.v;
    s.hack = createHack(sim, () => { sim.keepPixel(); sim.dog = { x: def.start - 40, y: floor, vx: 0, dir: 1 }; sim.trail.length = 0; sim.scene([{ wait: .5 }, { say: [['PIXEL', 'Woof?'], ['COLLAR', 'PIXEL. v0.6.23.'], ['PIXEL', 'WOOF!']] }]); });
    sim.uses.push({ x, r: 18, label: 'hack the server', on: () => !sim.hasPixel(), act: () => s.hack.open() }); };
  def.update = (/** @type {any} */ sim, /** @type {number} */ dt, /** @type {any} */ A) => { const s = sim.v; if (+sim.app.param('hack', 0) && !s.tested && sim.tick > 30) { s.tested = true; s.hack.open(); }   // test: ?hack=1
    if (s.hack?.update(dt, sim.app.input)) return; update?.(sim, dt, A); };
  def.draw = (/** @type {any} */ sim, /** @type {any} */ r, /** @type {any} */ A) => { draw?.(sim, r, A); rack(r, sim, x, floor); };
  def.ui = (/** @type {any} */ sim, /** @type {any} */ q, /** @type {any} */ u) => { ui?.(sim, q, u); sim.v.hack?.ui(q, u); };
}
/** two tall cabinets of old machines, lights blinking @param {any} r @param {any} sim @param {number} x @param {number} floor */
function rack(r, sim, x, floor) {
  const b = r.batch, t = sim.t, D = R_DARK;
  for (const [X, n] of [[x - 52, 7], [x - 20, 8], [x + 12, 7]]) { const top = floor - n * 13 - 8; b.style(ST.prop); b.rect(X - 1, top - 1, 32, floor - top + 1, INK); b.rect(X, top, 30, floor - top, D[2]); b.rect(X, top, 30, 2, D[4]); b.rect(X, top, 2, floor - top, D[3]); b.rect(X + 28, top + 2, 2, floor - top - 2, D[1]);
    for (let i = 0; i < n; i++) { const y = top + 5 + i * 13; b.rect(X + 4, y, 22, 9, D[1]); b.rect(X + 5, y + 1, 20, 1, D[3]); b.style(ST.glow); for (let j = 0; j < 3; j++) b.rect(X + 13 + j * 4, y + 4, 2, 2, Math.floor(t * (2 + i % 3) + j * 2 + i + X) % 3 ? 0x1e3a2c : sim.hasPixel() ? GOLD : 0x6cd8a0); b.style(ST.prop); } }
  r.addLight({ x, y: floor - 60, color: [.45, 1, .7], intensity: .7, radius: 110, kind: 'point', soft: true });
}

// @ts-check
// THE MACHINE ROOM. The devs try everything: they lock the doors, switch off gravity, switch off the light, send their repair robot,
// delete the place behind him. Then they have him. And then the Bug comes. Not to help: it is hungry, and the cursor looks tasty.
import { ST, hash, INK, MAG, CYAN, WHITE, GOLD, STEEL, R_DARK } from '../kit.js'; import { wireSign, NOTE } from '../stuff.js'; import { drawBug } from '../bug.js';
const ME = 'YOU', LOCK = 800, LOW = [1010, 1850], DARK = [2080, 2980], EDGE = 6600, OUT = 8700;
/** @type {any} */
export default {
  id: 'lockdown', torn: true, broken: true, specks: true, hearts: true, width: 8900, free: [6630], start: 90, next: 'testroom', music: 'clock', quick: 62,
  zones: { deck: { tone: '#3a4058', top: 'steel', pattern: 'panels', cell: [24, 12] } }, tones: { steel: '#6a7898', iron: '#463a3e', copper: '#8a5a3c', beam: '#2c3044' },
  ground: [[0, 1010, 320, 'deck'], [1130, 1250, 280, 'deck'], [1350, 1480, 248, 'deck'], [1590, 1720, 280, 'deck'], [1830, 2400, 320, 'deck'], [2464, 2720, 320, 'deck'], [2780, 4080, 320, 'deck'], [4360, 4760, 320, 'deck'], [4820, 5080, 320, 'deck'], [5140, 5360, 304, 'deck'], [5420, 5600, 288, 'deck'], [5660, 5860, 320, 'deck'], [5920, 7060, 320, 'deck'], [7120, 7420, 320, 'deck'], [7480, 7600, 304, 'deck'], [7660, 8060, 320, 'deck'], [8330, 8900, 320, 'deck']],
  ledges: [[2180, 2250, 272, 'deck'], [4500, 4580, 272, 'deck']], ladders: [], rides: [], pistons: [[3860, 320, 0], [3950, 320, .5], [4660, 320, .25], [8000, 320, 0]], thorns: [[2310, 2340, 320], [2600, 2630, 320], [5000, 5026, 320], [210, 236, 320], [6140, 6170, 320], [6290, 6326, 320], [6450, 6476, 320], [6750, 6780, 320], [7200, 7230, 320], [8640, 8666, 320]],
  blinks: [[4120, 312, 44], [4204, 300, 44], [4288, 308, 44], [8096, 312, 44], [8180, 302, 44], [8262, 310, 40]], glitches: [[2810, 2900, 320], [4390, 4480, 320]], flowers: [[540, 254, 90, -370, 1], [456, 176, 90, -330, 1], [540, 98, 90, -330, 1]], high: [[430, 132], [566, 54]], checks: [960, 2020, 3040, 4720, 6630],
  gates: [[LOCK, 216, 12, 104]],
  mobs: [['crawl', 360, 320, 100], ['fly', 1200, 190, 60], ['fly', 1700, 180, 60], ['crawl', 2200, 320, 80], ['crawl', 2540, 320, 50], ['fly', 2860, 236, 60], ['spit', 4590, 320, 0], ['crawl', 5250, 304, 60], ['crawl', 5760, 320, 60], ['crawl', 6900, 320, 70], ['fly', 7540, 210, 60], ['crawl', 7850, 320, 50], ['spit', 8560, 320, 0], ['fly', 900, 226, 50], ['crawl', 2080, 320, 60], ['fly', 6960, 220, 60], ['spit', 7300, 320, 0], ['fly', 8380, 220, 60]],
  arenas: [{ x0: 3140, x1: 3700, name: 'THE FIX', hint: 'Cut it when it is out of breath!', waves: [[['fix', 3600, 320, 0]]], won: (/** @type {any} */ sim) => sim.talk([['DEV 2', 'that robot took me three WEEKS.'], ['DEV', 'no more toys. i will do it myself.']]) }],
  cuts: [...['pink', 'gold', 'blue', 'white', 'gold'].map((color, i) => ({ kind: 'wire', color, ok: i === 1, x: 540 + i * 46, y: 252, w: 4, h: 62, done: (/** @type {any} */ sim) => { sim.open(0); } })), { kind: 'sheet', x: 4900, y: 0, w: 12, h: 320, n: 1 }, { kind: 'sheet', x: 5500, y: 0, w: 12, h: 288, n: 1 }, { kind: 'sheet', x: 6040, y: 0, w: 12, h: 320, n: 1 },
    // the escape: steel doors that come down in front of him; too late means cutting
    ...[7330, 7770, 7930, 8470].map((x) => ({ kind: 'shutter', x, y: 0, w: 14, h: 320, n: 4, far: 300, t: 2.9 }))],
  chase: { from: 4830, to: EDGE - 120, speed: 112, lag: 235 },
  light: { key: { azimuth: 110, elevation: 50, color: '#a8b8f0', intensity: .55 }, fill: { near: .38, far: .46 }, haze: { color: '#28304e', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#20243c');
    b.add('racks', 'far', b.FO([[0, .3], [.08, .3], [.08, .16], [.18, .16], [.18, .4], [.28, .4], [.28, .22], [.4, .22], [.4, .34], [.52, .34], [.52, .14], [.62, .14], [.62, .42], [.74, .42], [.74, .24], [.88, .24], [.88, .36], [1, .36], [1, 1], [0, 1]]), '#2e3450', { form: 'relief', pattern: { kind: 'panels', cell: .04 } });
    b.add('works', 'mid', b.FO([[0, .7], [.14, .7], [.14, .62], [.3, .62], [.3, .74], [.5, .74], [.5, .66], [.68, .66], [.68, .76], [1, .76], [1, 1], [0, 1]]), '#282c44', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    b.hall(0, 1000, [[60, 260, 60], [380, 500, 70], [840, 960, 60]], { tone: '#343a52', pattern: { kind: 'panels', cell: .06 }, form: 'relief', sill: '#6a7898' });
    b.hall(1980, 4760, [[2030, 2160, 60], [2420, 2560, 70], [2800, 2960, 60], [3180, 3660, 40], [3760, 3820, 80], [4130, 4330, 60], [4560, 4640, 70]], { tone: '#343a52', pattern: { kind: 'panels', cell: .06 }, form: 'relief', sill: '#6a7898' });
    b.hall(7060, 8900, [[7140, 7280, 60], [7370, 7600, 50], [7680, 7740, 80], [7800, 7900, 70], [8080, 8310, 50], [8350, 8450, 70]], { tone: '#343a52', pattern: { kind: 'panels', cell: .06 }, form: 'relief', sill: '#6a7898' });
    for (const [x, y] of [[40, 290], [300, 290], [760, 290], [900, 290], [1190, 250], [1415, 218], [1700, 250], [1900, 290], [3020, 290], [3160, 284], [3680, 284], [4040, 290], [4340, 290], [4740, 290], [5060, 290], [5340, 274], [5580, 258], [5840, 290], [6200, 290], [6500, 290], [6780, 290], [7030, 290], [7150, 290], [7400, 290], [7590, 274], [7680, 290], [7860, 290], [8050, 290], [8345, 290], [8420, 290], [8540, 290]]) b.lamp(x, y, '#ff6a6a');
  },
  gears: [], art() {}, folk: [],
  story: [
    { x: 120, lines: [['DEV', 'doors locked. all of them.']] },
    { x: 400, hint: 'Find the true wire.' },
    { x: 1000, lines: [['DEV', 'ok. then i turn off GRAVITY.']] },
    { x: 1900, lines: [['DEV 2', 'that only made it easier for him.']] },
    { x: 2070, lines: [['DEV', 'lights off. let us see him jump in the dark.']] },
    { x: 2990, lines: [['DEV 2', 'the robot is ready.'], ['DEV', 'send it.']] },
    { x: 4100, lines: [[ME, 'I only wanted to see the road.']] },
    { x: 4780, lines: [['DEV', 'i am deleting the whole room. RUN, little guy.']] },
    { x: 6690, lines: [['DEV', 'close the doors!'], ['DEV 2', 'with WHAT? it ate the mouse!']] },
    { x: 7130, lines: [['DEV', 'use the KEYBOARD!']] },
    { x: 7160, hint: 'The doors are closing. Run! Or cut through.' },
    { x: 7680, lines: [['DEV 2', 'which key is the door?'], ['DEV', 'press ALL of them!']] },
    { x: 8340, lines: [['DEV 2', 'he is at the exit. he is at the EXIT.']] },
  ],
  /** @param {any} sim */
  init(sim) { sim.v = { step: 'go', del: 0, bite: 0, light: 0, dark: 0, crack: 0, bug: { x: EDGE + 150, y: -80, vy: 0, on: false, look: 1 }, /** @type {any} */ hold: null }; sim.objective = ''; sim.uses = []; },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > LOCK) sim.open(0); if (x > EDGE + 20) { const s = sim.v; s.step = 'free'; s.bite = 9; s.bug.on = true; s.bug.y = 320; sim.cOn = true; sim.cx = EDGE - 96; sim.cy = 290; sim.objective = 'Get out!'; sim.music.mode('chase'); } },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, g = s.bug; if (A.x > LOW[0] - 10 && A.x < LOW[1] && !A.grounded && sim.moves.dash <= 0) sim.ctl.vy -= 400 * dt;      // a third of it is gone
    s.dark = Math.max(0, Math.min(1, s.dark + (A.x > DARK[0] && A.x < DARK[1] ? dt : -dt) * 2)); s.crack = Math.max(0, s.crack - dt);
    if (g.on && g.y < 320) { g.vy += 900 * dt; g.y = Math.min(320, g.y + g.vy * dt); if (g.y >= 320) { sim.cam.addTrauma(.9); sim.sound('explosion'); } }
    if (s.step === 'del') { s.del = Math.min(.99, s.del + dt * (s.del < .7 ? .3 : .12)); if (sim.tick % 9 === 0) sim.sound('blip', { pitch: .5 + s.del, gain: .3 }); }
    if (s.step === 'bite' || s.step === 'free') { s.bite += dt; const k = Math.floor(sim.tick / 4); const u = Math.min(1, s.bite / 2.4), hop = Math.sin(u * Math.PI) * 110, calm = s.step === 'free' ? .35 : 1; sim.point(EDGE + 26 - u * 122 + (hash(k, 1) - .5) * 26 * calm, 288 - hop + (hash(k, 2) - .5) * 20 * calm); g.y = 320 - hop; g.x = sim.cx + 24; g.look = -1; if (sim.tick % (s.step === 'free' ? 24 : 14) === 0 && Math.abs(A.x - g.x) < 420) { sim.sound('hit', { gain: .5, pitch: .8 + hash(k, 3) * .4 }); if (s.step === 'bite') sim.cam.addTrauma(.25); s.crack = .12; } }
    if (s.step === 'free' && A.x > OUT && A.grounded && !sim.cine) { s.step = 'out'; sim.objective = ''; sim.music.hush(); sim.scene([{ walk: OUT + 14 }, { wait: .5 }, { do: () => sim.sound('hit', { pitch: .5 }) }, { say: [['THE BUG', '...burp.']] }, { wait: .4 }, { do: () => { s.light = .01; sim.sound('whoosh'); } }, { wait: 1.6 }], () => sim.leave('testroom', { out: 12, hold: 8, in: 40, color: 0xffffff })); }
    if (s.light > 0) s.light = Math.min(1, s.light + dt * .8);
    if (s.step === 'go' && A.x > EDGE - 10 && A.grounded) {
      s.step = 'caught'; sim.chasing = false; sim.music.hush(); sim.sound('hit'); sim.cam.addTrauma(.7); for (const m of sim.fight.mobs) m.dead = true; const at = { x: EDGE, y: 306 };
      sim.scene([{ do: () => { sim.cOn = true; sim.cx = EDGE + 200; sim.cy = -60; sim.point(EDGE + 26, 296); } }, { walk: EDGE }, { wait: .7 }, { do: () => { s.hold = at; sim.sound('ui_select'); } }, { cam: EDGE + 60, t: .8 }, { say: [['DEV', 'got you.'], [ME, '...'], ['DEV 2', 'are you sure?'], ['DEV', 'he broke the whole game. yes. i am sure.']] }, { do: () => { s.step = 'del'; sim.sound('growl'); } }, { until: () => s.del >= .99 }, { say: [['DEV', 'goodbye, npc_07.']] },
        { do: () => { g.on = true; g.vy = 260; g.x = EDGE + 150; sim.sound('growl'); sim.cam.addTrauma(.6); } }, { until: () => g.y >= 320 }, { wait: .7 }, { say: [['DEV 2', 'wait. what is THAT?'], ['THE BUG', 'ooooh...']] }, { wait: .5 }, { say: [['THE BUG', 'sweet... little... CURSOR.']] }, { do: () => { s.step = 'bite'; s.bite = 0; s.hold = null; s.del = 0; sim.sound('explosion'); sim.cam.addTrauma(1); sim.music.mode('boss'); } }, { wait: 1.8 }, { say: [['DEV', 'my cursor! it is EATING my cursor!'], [ME, 'You came back to save me!'], ['THE BUG', '...who are you?']] }, { wait: .9 }, { say: [['THE BUG', 'yum.']] }, { wait: .5 }, { say: [['DEV 2', 'he is getting away!'], ['DEV', 'i cannot CLICK on anything!']] }], () => { s.step = 'free'; sim.look.on = false; sim.objective = 'Get out!'; sim.music.mode('chase'); sim.hint('It is busy eating. RUN!'); });
    }
  },
  /** @param {any} sim */ goal(sim) { return sim.gates[0] && sim.ctl.anim.x < LOCK ? 582 : ['free', 'out'].includes(sim.v.step) ? OUT + 4 : EDGE + 4; },
  /** @param {any} h */
  route(h) {
    const run = (/** @type {number} */ to) => ({ run: (/** @type {any} */ p, /** @type {any} */ q) => {      // light jumps: go at the very edge, hold it all the way up
      const A = q.anim, g = h.sim.def.ground.find((/** @type {any[]} */ o) => A.x >= o[0] - 4 && A.x <= o[1] + 4), edge = g && g[1] - A.x < 9; p.input.set('right', true); p.input.set('left', false); p.input.set('jump', A.grounded ? !!edge : A.vy < 0); return A.x >= to && A.grounded; } });
    return [[990, { to: 985 }], [1960, run(1850)], [3830, { to: 3822 }], [3860, h.under(0)], [3950, h.under(1)], [4070, { to: 4068 }], [4110, h.blink()], [4620, { to: 4620 }], [4660, h.under(2)], [EDGE + 4, { to: EDGE + 4 }], [7950, { to: 7958 }], [8000, h.under(3)], [8052, { to: 8050 }], [8090, h.blink()], [OUT + 4, { to: OUT + 4 }]];
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, s = sim.v, X = sim.cam.x, f = Math.floor(sim.tick / 5); wireSign(sim, r, 420, 150, ['It is a gold one.', 'But it does not hang', 'at the end.'], !sim.gates[0]);
    b.style(ST.back); for (let i = 0; i < 46; i++) { const x = 30 + i * 150, y = 96 + (i % 3) * 22; if (x < X - 20 || x > X + 660) continue; for (let k = 0; k < 6; k++) b.rect(x + k * 7, y, 4, 4, hash(f >> 2, i * 7 + k) > .6 ? (k % 2 ? CYAN : MAG) : R_DARK[3]); }      // the machines blink
    if (X > LOW[0] - 700 && X < LOW[1]) { b.style(ST.back); for (let i = 0; i < 30; i++) { const x = LOW[0] + hash(i, 1) * (LOW[1] - LOW[0]), y = 350 - ((sim.t * (14 + hash(i, 2) * 26) + hash(i, 3) * 340) % 340); b.rect(Math.round(x), Math.round(y), 3, 3, STEEL[2]); } }      // dust, going up
    if (Math.abs(OUT - X - 320) < 460) {                               // the way out: white light in a steel frame
      b.style(ST.solid); b.rect(OUT - 24, 236, 76, 84, STEEL[1]); b.rect(OUT - 21, 239, 70, 81, INK); b.style(ST.glow); b.rect(OUT - 16, 244, 60, 76, WHITE); b.rect(OUT - 14, 216, 56, 17, INK); sim.marks.push(['EXIT', OUT - 8 - X, 219, NOTE, f % 8 < 6 ? 0x8ff0c8 : WHITE]);
      r.addLight({ x: OUT + 14, y: 280, color: [1, .95, .85], intensity: .8, radius: 170, kind: 'point', soft: true }); }
    if (s.step === 'free' && Math.abs(s.bug.x - X - 320) < 400) { const w = ['munch', 'crunch', 'yum', 'nom nom'][Math.floor(sim.t / .7) % 4], u = (sim.t / .7) % 1; sim.marks.push([w, s.bug.x - 10 - X, 248 - u * 16, NOTE, GOLD]); }
    const g = s.bug; if (g.on) { drawBug(b, Math.round(g.x), Math.round(g.y), f, { look: g.look * (g.x > sim.ctl.anim.x ? -1 : 1), torn: true }); r.addLight({ x: g.x, y: g.y - 20, color: [1, .05, .4], intensity: .6, radius: 130, kind: 'point', soft: true }); }
  },
  /** @param {any} sim @param {any} r @param {any} A */
  fx(sim, r, A) {
    const s = sim.v, fx = r.fx, X = sim.cam.x; if (s.hold) sim.marquee(fx, s.hold.x, s.hold.y, false);
    if (s.dark > 0) {                                                  // only what is close to him can be seen
      const cx = Math.round(A.x), cy = Math.round(A.y - 14), R = 92, a = .95 * s.dark; for (let y = 0; y < 360; y += 4) { const d = Math.abs(y + 2 - cy), w = d < R ? Math.round(Math.sqrt(R * R - d * d) / 4) * 4 : 0; if (!w) { fx.rect(X, y, 640, 4, INK, a); continue; } fx.rect(X, y, Math.max(0, cx - w - X), 4, INK, a); fx.rect(cx + w, y, Math.max(0, X + 640 - cx - w), 4, INK, a); }
      for (const m of sim.fight.mobs) if (m.f >= 1 && Math.abs(m.x - A.x) > 80) for (const q of [-4, 3]) fx.rect(Math.round(m.x + q), Math.round(m.y - 11), 3, 3, MAG, s.dark);
    }
    if (s.light > 0) fx.rect(X, 0, 640, 360, WHITE, s.light);
    if (s.crack > 0) for (let i = 0; i < 10; i++) { const a = hash(i, sim.tick >> 2) * 6.28, d = 10 + hash(i, 2) * 34; fx.rect(Math.round(sim.cx + 12 + Math.cos(a) * d), Math.round(sim.cy + 20 + Math.sin(a) * d), 5, 3, i % 2 ? WHITE : CYAN, 1); }
    if (s.step === 'bite') { const f = Math.floor(sim.tick / 3); for (let y = 0; y < 360; y += 12) if (hash(y, f) > .9) fx.rect(X + hash(f, y) * 500, y, 60 + hash(y, f + 1) * 160, 4, hash(y, 3) > .5 ? MAG : CYAN, .8); }
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) { const s = sim.v; if (s.step !== 'del' && !(s.del > 0)) return; ui.rect(150, 150, 340, 62, INK, 1); ui.rect(152, 152, 336, 58, 0x46548c, 1); ui.rect(154, 154, 332, 54, INK, 1); u.text(`deleting npc_07   ${Math.floor(s.del * 100)}%`, 320, 162, WHITE); ui.rect(170, 186, 300, 12, R_DARK[2], 1); ui.rect(170, 186, Math.round(300 * s.del), 12, MAG, 1); void GOLD; },
};

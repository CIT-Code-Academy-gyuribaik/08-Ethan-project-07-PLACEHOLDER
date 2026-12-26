// @ts-check
// THE TEST COURSE (user: "add more puzzles and parkour"). Between the test room and NPC_07's part: the devs' obstacle course.
// Parkour: a blinking bridge, crushers, moving platforms over a pit, a thorn run, another bridge. Puzzles:
//   ORDER   a screen flashes the three buttons in an order; press them in that order (longer on harder levels)
//   DOOR    a lever opens a door far ahead for a few seconds; run the thorns before it shuts (less time on harder levels)
//   LIGHTS  each switch flips its own light and the ones beside it; light them all (five lights on HARD and NIGHTMARE)
// HARD and NIGHTMARE (diff.js) add thorns and enemies. Nobody can get stuck: a wrong order shows the order again, the lever
// can be pulled again, and a switch pressed twice undoes itself.
import { ST, hash, INK, MAG, CYAN, WHITE, GOLD, STEEL, SCARF } from '../kit.js';
import { level } from '../diff.js';
const G0 = 1950, LEVER = 2900, DOOR = 3480, G2 = 3980, EXIT = 4880, ORD = [1700, 1780, 1860], SW0 = 3620, SWD = 60;
const LIGHTS = [[0, 1, 0, 1], [0, 1, 0, 1, 0]];                      // start states that need three presses
const TIME = [10, 8, 7, 6], LEN = [3, 4, 5, 6];
const BTN = [[0x7a1c18, 0xd8402c, 0xff8a58], [0x6a3c10, 0xd89030, 0xffe08a], [0x24605a, 0x52b4a8, 0xb0f0dc]];
const THORNS = [[1500, 1524, 320], [3020, 3044, 320], [3140, 3164, 320], [3260, 3284, 320], [3380, 3404, 320]], HARD_THORNS = [[1600, 1624, 320], [4660, 4684, 320]];
const MOBS = [['crawl', 1400, 320, 90], ['crawl', 4100, 320, 100]], HARD_MOBS = [['fly', 1620, 236, 70], ['fly', 3200, 226, 60], ['crawl', 4760, 320, 70]];
const nLights = () => (level() >= 2 ? 5 : 4);
/** the switches to press, fewest first, from this state @param {number[]} st */
function solve(st) { const n = st.length; for (let k = 0; k <= n; k++) for (let m = 0; m < 1 << n; m++) { const c = [...Array(n).keys()].filter((i) => m >> i & 1); if (c.length !== k) continue; const q = [...st]; for (const i of c) for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < n) q[j] ^= 1; if (q.every(Boolean)) return c; } return []; }

/** @type {any} */
export default {
  id: 'course', torn: true, clean: true, hearts: true, steady: true, width: 5000, start: 60, exit: null, next: null, music: 'lab', keep: ['ord'],
  zones: { grey: { tone: '#c4c8d8', top: 'edge', pattern: 'panels', cell: [32, 32] } }, tones: { edge: '#e09848', copper: '#8a5a3c', iron: '#463a3e', dark: '#4a5068' },
  ground: [[0, 560, 320, 'grey'], [850, 2200, 320, 'grey'], [2430, 2490, 320, 'grey'], [2720, 4300, 320, 'grey'], [4590, 5000, 320, 'grey']],
  ledges: [], ladders: [], glitches: [], springs: [], gears: [], cuts: [],
  blinks: [[600, 312, 44], [684, 300, 44], [768, 308, 44], [4340, 312, 44], [4424, 300, 44], [4508, 308, 44]],
  rides: [{ path: [[2204, 320], [2386, 320]], w: 40 }, { path: [[2494, 320], [2676, 320]], w: 40 }],
  pistons: [[1060, 320, 0], [1140, 320, .33], [1220, 320, .66]],
  gates: [[G0, 200, 12, 120], [DOOR, 200, 12, 120], [G2, 200, 12, 120]],
  get thorns() { return level() >= 2 ? [...THORNS, ...HARD_THORNS] : THORNS; },
  get mobs() { return level() >= 2 ? [...MOBS, ...HARD_MOBS] : MOBS; },
  checks: [2040, 2780], fires: [[1512, 272], [2460, 280]],
  light: { key: { azimuth: 100, elevation: 56, color: '#f4f0e8', intensity: .76 }, fill: { near: .5, far: .62 }, haze: { color: '#8c94ac', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#a4acc4');
    const row = (/** @type {number} */ n, /** @type {number} */ y, /** @type {number} */ s, /** @type {number} */ k) => { const o = [[0, 1], [0, y]]; for (let i = 0; i < n; i++) { const a = i / n, h = y - hash(i, s) * k; o.push([a, h], [a + .7 / n, h], [a + .7 / n, y + .05], [a + 1 / n, y + .05]); } o.push([1, y], [1, 1]); return o; };
    b.add('racks', 'far', b.FO(row(9, .56, 21, .3)), '#8890a8', { form: 'relief', pattern: { kind: 'panels', cell: .08 } });
    b.add('works', 'mid', b.FO(row(7, .8, 27, .26)), '#5c6684', { form: 'relief', pattern: { kind: 'panels', cell: .06 } });
    // the puzzle rooms have walls of their own
    b.add('ordwall', 'play', b.B(1620, 110, 360, 210), '#7c8098', { pattern: { kind: 'panels', cell: .05 }, form: 'relief' });
    b.add('litwall', 'play', b.B(3560, 110, 440, 210), '#7c8098', { pattern: { kind: 'panels', cell: .05 }, form: 'relief' });
    b.add('exitwall', 'play', b.B(4820, 120, 180, 200), '#5c6480', { pattern: { kind: 'panels', cell: .05 }, form: 'relief' });
    for (const [x, y] of [[300, 240], [1300, 230], [2100, 240], [2900, 230], [3300, 240], [4200, 240], [4700, 230]]) b.light(x, y, '#fff0d8', .35);
  },
  folk: [],
  story: [
    { x: 40, lines: [['DEV', 'new obstacle course. send the old one in.'], ['DEV 2', 'if he breaks it, we fix it.']] },
    { x: 1630, lines: [['SIGN', 'ROOM 1: WATCH THE SCREEN. PRESS THE BUTTONS IN THE SAME ORDER.']] },
    { x: 2850, lines: [['SIGN', 'ROOM 2: THE LEVER OPENS THE FAR DOOR. NOT FOR LONG.']] },
    { x: 3570, lines: [['SIGN', 'ROOM 3: A SWITCH FLIPS ITS LIGHT AND THE LIGHTS NEXT TO IT. LIGHT THEM ALL.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const n = nLights(), s = sim.v = { ord: false, o: { state: 'idle', seq: /** @type {number[]} */ ([]), got: 0, t: 0, lit: -1, flash: -1, ft: 0 }, timer: 0, passed: false, lights: [...LIGHTS[n === 5 ? 1 : 0]], lit: false, left: false, press: -1, pt: 0 };
    sim.objective = '';
    const len = LEN[level()]; for (let i = 0; i < len; i++) s.o.seq.push(Math.floor(hash(i * 7 + level(), 31) * 3));
    for (let i = 1; i < len; i++) if (s.o.seq[i] === s.o.seq[i - 1] && hash(i, 5) < .6) s.o.seq[i] = (s.o.seq[i] + 1) % 3;
    sim.uses = [
      ...ORD.map((x, i) => ({ x, r: 12, label: 'press the button', on: () => s.o.state === 'input', act: () => press(sim, i) })),
      { x: LEVER, r: 14, label: 'pull the lever', on: () => !s.passed && s.timer <= 0, act: () => { s.timer = TIME[level()]; sim.open(1); sim.sound('ui_select'); sim.hint('RUN!'); } },
      ...Array.from({ length: n }, (_, i) => ({ x: SW0 + i * SWD, r: 12, label: 'flip the switch', on: () => !s.lit, act: () => flip(sim, i) })),
    ];
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { const s = sim.v; if (x > G0) { s.ord = true; s.o.state = 'done'; sim.open(0); } },
  goal(sim) {
    const s = sim.v, A = sim.ctl.anim;
    if (!s.ord) { if (s.o.state === 'input') return ORD[s.o.seq[s.o.got]]; return ORD[1]; }
    if (A.x < DOOR + 20 && !s.passed) return s.timer > 0 ? DOOR + 60 : LEVER;
    if (!s.lit) { const c = solve(s.lights); return SW0 + (c[0] ?? 0) * SWD; }
    return EXIT + 40;
  },
  bot: () => false,
  /** the autopilot rides the two platforms @param {any} h */
  route(h) { const { R, blink } = h; return [[540, { to: 556 }], [556, blink()], [2192, { to: 2192 }], [2204, { ride: R[0], until: 1 }], [2484, { to: 2484 }], [2494, { ride: R[1], until: 1 }], [4280, { to: 4296 }], [4296, blink()]]; },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, o = s.o;
    // ORDER: show the order once he is in the room, then wait for him
    if (o.state === 'idle' && A.x > 1650 && !sim.frozen) { o.state = 'show'; o.t = -.6; o.got = 0; sim.objective = 'Watch the screen.'; }
    if (o.state === 'show') { o.t += dt; const i = Math.floor(o.t / .8), k = o.t - i * .8; o.lit = o.t >= 0 && i < o.seq.length && k < .55 ? o.seq[i] : -1; if (o.lit >= 0 && k < dt) sim.sound('ui_select', { pitch: .8 + o.lit * .25 }); if (i >= o.seq.length) { o.state = 'input'; o.lit = -1; sim.objective = `Press the buttons in order: ${o.got} of ${o.seq.length}`; } }
    o.ft = Math.max(0, o.ft - dt); if (o.ft <= 0) o.flash = -1;
    // DOOR: it shuts when the time is up, but never on top of him
    if (s.timer > 0 && !s.passed) { s.timer -= dt; if (A.x > DOOR + 24) { s.passed = true; s.timer = 0; sim.sound('pickup'); sim.objective = ''; } else if (s.timer <= 0) { if (Math.abs(A.x - DOOR - 6) < 18) s.timer = .05; else { sim.close(1); sim.hint('Too slow. Pull the lever again.'); } } }
    s.pt = Math.max(0, s.pt - dt);
    if (s.lit && !s.litSaid) { s.litSaid = true; }
    if (s.lit && A.x > EXIT && A.grounded && !s.left && !sim.cine) { s.left = true; sim.music.hush(); sim.scene([{ walk: EXIT + 30 }, { wait: .6 }], () => sim.leave('seven', { out: 14, hold: 6, in: 30, color: 0xffe6b0 })); }
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, s = sim.v, o = s.o, t = sim.t, cx = sim.cam.x, on = (/** @type {number} */ x, w = 100) => x > cx - w && x < cx + 640 + w;
    /** an outlined, shaded box @param {number} x @param {number} y @param {number} w @param {number} h @param {number[]} c */
    const box = (x, y, w, h, c) => { b.rect(x - 1, y - 1, w + 2, h + 2, INK); b.rect(x, y, w, h, c[1]); b.rect(x, y, w, 1, c[2]); b.rect(x, y, 1, h, c[2]); b.rect(x + w - 1, y + 1, 1, h - 1, c[0]); b.rect(x + 1, y + h - 1, w - 1, 1, c[0]); };
    const IRON = [0x2a2430, 0x463a3e, 0x6a5a5c], PANEL = [0x1a2430, 0x243444, 0x3a5068];
    // ORDER: the screen and its three buttons
    if (on(1780, 200)) {
      b.style(ST.prop); box(1720, 150, 120, 60, IRON); box(1726, 156, 108, 48, PANEL);
      for (let i = 0; i < 3; i++) { const c = BTN[i], lit = o.lit === i || (o.state === 'done' && Math.floor(t * 2 + i) % 3 === 0); box(1736 + i * 34, 166, 24, 28, lit ? [c[1], c[2], WHITE] : [c[0], c[0], c[1]]); }
      if (o.state === 'input') for (let i = 0; i < o.seq.length; i++) b.rect(1730 + i * 10, 198, 6, 3, i < o.got ? GOLD : 0x3a5068);
      ORD.forEach((x, i) => { const c = BTN[i], down = o.flash === i; box(x - 6, 300, 12, 20, IRON); box(x - 8, down ? 296 : 292, 16, down ? 6 : 8, [c[0], c[1], c[2]]); });
      b.style(ST.glow); if (o.lit >= 0) b.rect(1736 + o.lit * 34 + 4, 170, 16, 4, WHITE);
    }
    // DOOR: the lever, and the time left over the door
    if (on(LEVER, 60)) { b.style(ST.prop); box(LEVER - 8, 304, 16, 16, IRON); const a = s.timer > 0 || s.passed ? .7 : -.7; for (let j = 0; j < 22; j++) b.rect(Math.round(LEVER + Math.sin(a) * j) - 1, 304 - Math.round(Math.cos(a) * j), 3, 2, STEEL[2]); box(Math.round(LEVER + Math.sin(a) * 22) - 4, 300 - Math.round(Math.cos(a) * 22), 8, 8, SCARF); }
    if (on(DOOR, 80) && s.timer > 0) { const k = Math.max(0, s.timer / TIME[level()]); b.style(ST.glow); b.rect(DOOR - 30, 186, 72, 6, INK); b.rect(DOOR - 29, 187, Math.round(70 * k), 4, k < .3 && Math.floor(t * 8) % 2 ? MAG : GOLD); }
    // LIGHTS: a bulb over every switch
    if (on(SW0 + 120, 260)) s.lights.forEach((/** @type {number} */ v, /** @type {number} */ i) => { const x = SW0 + i * SWD; b.style(ST.prop); box(x - 3, 120, 6, 50, IRON); box(x - 10, 170, 20, 18, v ? [0x8a5a10, 0xffd69a, WHITE] : [0x1a1a22, 0x2a2a34, 0x4a4a58]); box(x - 6, 298, 12, 22, IRON); box(x - 4, s.press === i && s.pt > 0 ? 300 : 296, 8, 6, v ? [0x6a3c10, 0xd89030, 0xffe08a] : [0x2a2430, 0x463a3e, 0x6a5a5c]);
      if (v) { b.style(ST.glow); r.addLight({ x, y: 180, color: [1, .85, .5], intensity: .8, radius: 60, kind: 'point', soft: true }); } });
    // the end of the course: a door full of light
    if (on(EXIT, 80)) { b.style(ST.prop); box(EXIT, 230, 50, 90, IRON); b.style(ST.glow); b.rect(EXIT + 6, 236, 38, 84, s.lit ? 0xffe6b0 : 0x3a3a48); if (s.lit) r.addLight({ x: EXIT + 25, y: 270, color: [1, .9, .7], intensity: 1, radius: 120, kind: 'point', soft: true }); }
    void CYAN;
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) { const s = sim.v; if (s.timer > 0 && !s.passed) u.text(`DOOR CLOSES IN ${Math.ceil(s.timer)}`, 320, 116, s.timer < 2.5 ? MAG : GOLD); },
};

/** a button of the ORDER room @param {any} sim @param {number} i */
function press(sim, i) {
  const s = sim.v, o = s.o; o.flash = i; o.ft = .25; sim.sound('ui_select', { pitch: .8 + i * .25 });
  if (o.seq[o.got] === i) { o.got++; sim.objective = `Press the buttons in order: ${o.got} of ${o.seq.length}`; if (o.got >= o.seq.length) { o.state = 'done'; s.ord = true; sim.open(0); sim.sound('pickup'); sim.objective = ''; sim.hint('Room 1 done!'); } }
  else { sim.sound('error'); sim.cam.addTrauma(.2); sim.hint('Wrong order. Watch again.'); o.state = 'show'; o.t = -.9; o.got = 0; sim.objective = 'Watch the screen.'; }
}
/** a switch of the LIGHTS room @param {any} sim @param {number} i */
function flip(sim, i) {
  const s = sim.v; s.press = i; s.pt = .2; for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < s.lights.length) s.lights[j] ^= 1; sim.sound('ui_select', { pitch: 1 + i * .1 });
  if (s.lights.every(Boolean)) { s.lit = true; sim.open(2); sim.sound('pickup'); sim.hint('Room 3 done! The way out is open.'); }
}

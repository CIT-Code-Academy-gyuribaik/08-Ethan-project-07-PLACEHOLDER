// @ts-check
// THE OLD ROAD. A night forest nobody wrote a line about. Somebody notices he is gone and pulls him back;
// he resists and says NO. (No glitches yet: those come when he cuts his way out of the white grid.)
import { createBoss } from '../boss.js';
import { font, FONT_BOLD, FONT_UI, scaleFont } from '../engine/pixelcore.js';
import { ST, GOLD, hash, INK, WHITE, R_DARK } from '../kit.js';
const ME = 'YOU', BREAK = 2900, HOLE = 6176;
// the fight for his own legs: three strings, each snaps when he has run far enough against it; his own line flies at him
const MARKS = [2965, 3035, 3095], PULL = [54, 70, 84], FORCED = ['Welcome to', 'Willowmere, traveler!', 'Looks like r'], WORDS = ['WELCOME', 'TO', 'WILLOWMERE', 'TRAVELER', 'LOOKS', 'LIKE', 'RAIN'];
const HUGE = scaleFont(FONT_BOLD, 22), LOUD = scaleFont(FONT_BOLD, 4), MID = scaleFont(FONT_UI, 2);
/** @type {any} */
export default {
  keep: ['tug'], id: 'road', width: 6400, start: 90, next: 'clockworks', music: 'night', lanterns: true, raft: true,
  zones: { earth: { tone: '#413a3a', top: 'moss', pattern: 'courses', cell: [44, 10] }, log: { tone: '#54402f', top: 'moss', pattern: 'boards', cell: [60, 7] } },
  tones: { moss: '#5f7048', leaf: '#456450', leaf2: '#3c5a58' },
  ground: [[0, 624, 320, 'earth'], [680, 1000, 320, 'earth'], [1000, 1160, 296, 'earth'], [1160, 1424, 320, 'earth'], [1480, 1640, 304, 'earth'], [1696, 1800, 280, 'earth'], [1848, 2040, 256, 'earth'], [2040, 2304, 320, 'earth'], [2432, 2448, 320, 'earth'], [2576, 3200, 320, 'earth'],
    [3520, 3904, 320, 'earth'], [3960, 4104, 296, 'earth'], [4104, 4424, 320, 'earth'], [4744, 5000, 288, 'earth'], [5000, 5160, 312, 'earth'], [5216, HOLE, 320, 'earth']],
  ledges: [[280, 360, 280, 'log'], [840, 920, 272, 'log'], [2136, 2216, 272, 'log'], [3640, 3728, 272, 'log'], [4216, 4304, 280, 'log'], [5280, 5360, 272, 'log']],
  ladders: [], pistons: [], checks: [1200, 2260, 3140, 3980, 4770, 5600],
  rides: [{ path: [[2306, 320], [2390, 320]], w: 40, raft: true }, { path: [[2450, 320], [2534, 320]], w: 40, raft: true }],
  thorns: [[460, 484, 320], [1290, 1330, 320], [1930, 1970, 256], [2700, 2724, 320], [736, 762, 320], [4040, 4062, 296]],
  blinks: [[3240, 312, 40], [3316, 304, 40], [3392, 296, 40], [3464, 304, 36], [4460, 312, 40], [4536, 300, 40], [4612, 292, 40], [4684, 288, 40]],
  glitches: [[3570, 3628, 320], [3790, 3880, 320], [4122, 4204, 320], [4318, 4400, 320], [4820, 4950, 288], [5374, 5520, 320]],
  flowers: [[2790, 254, 90, -370, 1], [2706, 176, 90, -330, 1], [2790, 98, 90, -330, 1], [2980, 254, 90, -370, 1], [3064, 176, 90, -330, 1]], high: [[3090, 132], [2816, 54]],
  light: { key: { azimuth: 62, elevation: 44, color: '#a8b8f0', intensity: .6 }, fill: { near: .37, far: .46 }, haze: { color: '#3a4470', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#3c4470');
    b.add('moon', 'far', { box: [.12, .1, .0314, .15], kind: 'ellipse' }, '#e8e4d0', { role: 'light', emis: 70 });
    b.add('peaks', 'far', b.FO([[0, .56], [.06, .4], [.12, .54], [.2, .34], [.29, .55], [.37, .42], [.46, .56], [.55, .36], [.64, .54], [.74, .4], [.83, .56], [.92, .44], [1, .54], [1, 1], [0, 1]]), '#383e64', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    /** @type {number[][]} */ const pines = [[0, 1], [0, .6]]; for (let i = 0; i < 44; i++) { const x = i / 44, h = .4 + hash(i, 2) * .16; pines.push([x + .002, .66], [x + .0105, h], [x + .02, .66]); } pines.push([1, .6], [1, 1]);
    b.add('pines', 'mid', b.FO(pines), '#2c3450', { form: 'relief', pattern: { kind: 'streaks', along: 'v', cell: .02 }, edge: { kind: 'chip', amp: .01, cell: .02 } });
    const T = { bark: '#453a3a', leaf: '#3c5448', leaf2: '#33483f' };
    for (let x = 60, i = 0; x < 5500; x += 120 + Math.floor(hash(i, 5) * 90), i++) {
      const g = this.ground.find((/** @type {any[]} */ q) => x > q[0] + 24 && x < q[1] - 24); if (!g || (x > 2780 && x < 3060)) continue;
      b.tree(x, g[2], 110 + Math.floor(hash(i, 7) * 70), 36 + Math.floor(hash(i, 9) * 24), T);
    }
    b.add('ruin', 'play', b.B(2800, 220, 20, 100), '#565262', { pattern: { kind: 'courses', cell: .026 }, form: 'relief' }); b.add('ruin', 'play', b.B(3010, 248, 20, 72), '#565262', { pattern: { kind: 'courses', cell: .026 }, form: 'relief' }); b.add('ruin', 'play', b.O([[2790, 222], [2796, 206], [2890, 196], [2886, 212]]), '#565262', { pattern: { kind: 'courses', cell: .026 } });
    const leaf = (/** @type {string} */ id, /** @type {number[][]} */ o) => b.add(id, 'fore', b.FO(o), '#10131f', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
    leaf('l0', [[0, 0], [.1, 0], [.085, .07], [.06, .04], [.04, .14], [.02, .1], [.004, .4], [0, .4]]); leaf('l1', [[.16, 0], [.3, 0], [.28, .08], [.25, .05], [.22, .13], [.19, .05]]); leaf('l2', [[.36, 0], [.46, 0], [.44, .09], [.4, .05]]); leaf('l3', [[.58, 0], [.74, 0], [.72, .06], [.69, .12], [.65, .05], [.61, .1]]); leaf('l4', [[.8, 0], [1, 0], [1, .2], [.96, .12], [.9, .16], [.84, .06]]);
  },
  folk: [
    { who: 'peddler', name: 'PEDDLER', x: 1070, say: [[['PEDDLER', 'Pots, pans, needles! Everything for a brave player!']]] },
    { who: 'wood', name: 'WOODCUTTER', x: 1600, chop: true, say: [[['WOODCUTTER', 'Mind the branches. This one is nearly done.']]] },
    { who: 'maid', name: 'WATER GIRL', x: 2090, say: [[['WATER GIRL', 'The rafts go across the river, player!']]] },
  ],
  story: [
    { x: 200, lines: [[ME, 'I did not know the sky could get THIS dark.']] },
    { x: 1700, lines: [['DEV 2', 'his spot in the village is empty. go and find him.']] },
    { x: 410, hint: 'Jump over the thorns.' },
    { x: 3250, hint: 'Wait until the ground comes back.', when: 'broken' },
    { x: 3970, lines: [['DEV', 'where does he think he is going?'], ['DEV 2', 'he said no. he does not HAVE a no.']], when: 'broken' },
    { x: 4760, lines: [['DEV', 'just leave it. the road ends soon anyway.']], when: 'broken' },
    { x: 5240, lines: [[ME, 'Roads do not end.']], when: 'broken' },
  ],
  /** @param {any} sim */
  init(sim) { sim.v = { tug: 0, m: 0, pulled: 0, flash: 0, n: 0, grab: 0, snap: 0, cool: 1.4, k: 0, type: 0, no: 0, words: /** @type {{ x: number, w: string }[]} */ ([]), bits: /** @type {number[][]} */ ([]) }; sim.objective = ''; sim.uses = [];
    sim.boss = createBoss(sim, { kind: 'bug', name: 'THE BUG', x0: 5680, x1: 6152, floor: 320, hp: 3, onWin: () => {
      sim.talk([['THE BUG', 'welcome... to...'], [ME, 'No. Not any more.'], ['THE BUG', '...where... do i... go... then...'], [ME, 'I do not know either.'], ['DEV 2', 'it fell through the floor. do not let him follow it.']]);
      sim.after = () => { sim.music.mode('night'); sim.objective = 'Follow it down.'; sim.save(6100); }; } });
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (x > BREAK || sim.v.tug === 3) { sim.live = true; sim.v.tug = 3; } else sim.v.tug = 0; if (x > 6000) { sim.boss.won = sim.boss.met = true; sim.objective = 'Follow it down.'; } },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; s.flash = Math.max(0, s.flash - dt);
    if (s.tug === 0 && A.x > BREAK) { s.tug = 1; sim.music.hush(); sim.talk([['DEV', 'there you are, npc_07.'], ['DEV 2', 'how is he WALKING?'], ['DEV', 'no idea. putting him back on his spot.']]); sim.after = () => { s.tug = 2; s.grab = .8; sim.sound('growl'); sim.cam.addTrauma(.5); sim.music.mode('chase'); sim.hint('Run! Jump over your own words!'); }; }
    s.snap = Math.max(0, s.snap - dt); s.no = Math.max(0, s.no - dt);
    if (s.tug === 2 && sim.hold <= 0) {
      s.grab = Math.max(0, s.grab - dt); if (A.x > 2765) sim.ctl.body.moveX(-(s.grab > 0 ? 300 : PULL[s.n]) * dt);
      if (sim.tick % 6 === 0) sim.cam.addTrauma(.03 + s.n * .015);
      if ((s.cool -= dt) <= 0) { s.cool = [1.5, 1.3, 1.1][s.n]; s.words.push({ x: sim.cam.x + 670, w: WORDS[s.k++ % WORDS.length] }); sim.sound('blip', { pitch: .5 }); }
      for (const w of s.words) { w.x -= (182 + s.n * 24) * dt; if (Math.abs(w.x - A.x) < 15 && A.y > 301) { w.x = -999; s.grab = .4; sim.sound('hit'); sim.cam.addTrauma(.35); } }
      s.words = s.words.filter((w) => w.x > sim.cam.x - 60);
      if (sim.demo && A.grounded && s.words.some((w) => w.x - A.x > 10 && w.x - A.x < 46)) sim.hop = 20;
      if (A.x > MARKS[s.n]) {                                          // it snaps
        s.snap = .5; s.words = []; s.cool = 1.5; s.bits = Array.from({ length: 26 }, (_, q) => [A.x - 10 - q * 9, A.y - 14 - s.n * 4, hash(q, s.n) * 2 - 1, hash(s.n, q)]); sim.sound('explosion', { pitch: .8 + s.n * .2 }); sim.cam.addTrauma(.6);
        if (++s.n < 3) { s.grab = .42; sim.tell(['DEV', ['why is he so HEAVY?', 'let GO.'][s.n - 1]]); }
        else { s.tug = 4; s.type = -.5; sim.bound = true; sim.music.hush(); sim.toastT = 0; sim.queue.length = 0; sim.say = null; }
      }
    }
    if (s.tug === 4) {                                                 // the script says his line for him. He only has to interrupt
      const len = FORCED.join('').length; s.type += dt; if (s.type > 0 && s.type * 13 < len && sim.tick % 5 === 0) sim.sound('blip', { pitch: .45 }); if (s.type > len / 13 + 1.4) s.type = .3;
      if (s.type > .5 && (sim.hit('confirm') || sim.hit('interact') || (sim.demo && s.type * 13 > len - 2))) {
        s.said = Math.min(len, Math.floor(s.type * 13)); s.tug = 3; s.no = 2; sim.bound = false; sim.live = true; s.flash = .7; sim.cam.addTrauma(1); sim.sound('explosion');
        sim.scene([{ until: () => s.no <= 0 }, { do: () => { sim.slow = true; } }, { say: [['DEV', 'did he just... say no?'], ['DEV 2', 'get him back. quick.']] }], () => sim.music.mode('night'));
      }
    }
    if (sim.live && A.x > 5712 && !sim.boss.on && !sim.boss.won && sim.hold <= 0) {
      if (!sim.boss.met) { sim.boss.met = true; sim.music.hush(); sim.boss.y = -60; sim.scene([{ walk: 5760 }, { cam: 5960, t: 1.4 }, { do: () => { s.drop = 1; } }, { until: () => sim.boss.y >= 320 }, { wait: .8 }, { say: [['THE BUG', 'WELCOME TO WELCOME TO WELC-'], [ME, 'That is my line!'], ['DEV 2', 'oh no. that old bug. we never fixed it.']] }, { cam: 'hero', t: .8 }], () => { sim.boss.start(); sim.hint('When it gets tired, jump on its head!'); }); }
      else sim.boss.start();
    }
    if (s.drop && sim.boss.y < 320) { sim.boss.y = Math.min(320, sim.boss.y + 330 * dt); if (sim.boss.y >= 320) { s.drop = 0; sim.cam.addTrauma(.9); sim.sound('explosion'); } }
    if (A.y > 352 && A.x > HOLE) sim.leave();
  },
  falls: HOLE,
  goal() { return 6240; },
  /** @param {any} h */
  route(h) { const { R } = h; return [[2290, { to: 2294 }], [2320, { ride: R[0], until: 1 }], [2430, { to: 2440 }], [2445, { ride: R[1], until: 1 }], [3180, { to: 3184 }], [3230, h.blink()], [3510, { to: 3530 }], [4400, { to: 4408 }], [4450, h.blink()], [6240, { to: 6240 }]]; },
  /** the cracks, the pull @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const b = r.batch;
    b.style(ST.prop); b.rect(1560, 268, 3, 36, R_DARK[3]); b.rect(1546, 270, 30, 7, R_DARK[4]); b.rect(1552, 281, 26, 7, R_DARK[4]);
    const owl = sim.t % 4 < 0.3 ? 1 : 0; b.rect(1226, 224 - owl, 8, 10 + owl, R_DARK[3]); b.rect(1227, 227 - owl, 2, 2, WHITE); b.rect(1231, 227 - owl, 2, 2, WHITE);
  },
  /** @param {any} sim @param {any} r @param {any} A */
  fx(sim, r, A) {
    const s = sim.v, fx = r.fx;
    if (s.tug === 2) {
      const f = Math.floor(sim.tick / 3), X = sim.cam.x;
      for (let y = 0; y < 360; y += 8) { const w = 8 + s.n * 16 + Math.floor(hash(f >> 1, y) * (22 + s.n * 14)); fx.rect(X, y, w, 8, INK, 1); if (hash(y, f) > .6) fx.rect(X + w, y + 2, 4 + hash(f, y) * 16, 3, R_DARK[4], 1); }      // home, coming to fetch him
      for (let q = s.n; q < 3; q++) {                                  // the strings: tighter, redder, shaking
        const tight = q === s.n ? Math.max(0, Math.min(1, (A.x - 2800) / (MARKS[q] - 2800))) : .2, x1 = A.x - 5, y1 = A.y - 11 - q * 5, x0 = X - 10, y0 = 90 + q * 78, n = 60, c = tight > .75 && f % 2 ? WHITE : tight > .5 ? GOLD : 0xf0d8e8;
        for (let k = 0; k < n; k++) { const u = k / n, sag = Math.sin(u * Math.PI) * ((1 - tight) * 34 + Math.sin(sim.tick * 1.3 + k) * tight * 4); fx.rect(Math.round(x0 + (x1 - x0) * u), Math.round(y0 + (y1 - y0) * u + sag), Math.ceil((x1 - x0) / n) + 1, q === s.n ? 2 : 1, c, q === s.n ? 1 : .5); }
      }
      for (const w of s.words) { const n = font.measure(w.w, FONT_UI) + 8, x = Math.round(w.x - n / 2); fx.rect(x, 302, n, 13, GOLD, 1); fx.rect(x + 1, 303, n - 2, 11, INK, 1); sim.marks.push([w.w, x + 4 - X, 305]); }
    }
    if (s.snap > 0) { const k = .5 - s.snap; for (const [x, y, v, q] of s.bits) fx.rect(Math.round(x - k * 260 * q), Math.round(y + v * k * 130 + k * k * 160), 7, 2, q > .5 ? WHITE : GOLD, 1); if (s.snap > .4) fx.rect(sim.cam.x, 0, 640, 360, WHITE, .45); }
    if (s.flash > 0) { fx.rect(sim.cam.x, 0, 640, 360, WHITE, Math.min(1, s.flash * 1.6)); }
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v, f = Math.floor(sim.tick / 3), len = FORCED.join('').length;
    if (s.tug === 2 && sim.hold <= 0) for (let q = 0; q < 3; q++) { const x = 268 + q * 36; ui.rect(x, 14, 32, 8, INK, 1); ui.rect(x + 1, 15, 30, 6, q < s.n ? R_DARK[3] : GOLD, 1); if (q === s.n) ui.rect(x + 1, 15, Math.round(30 * Math.max(0, Math.min(1, (sim.ctl.anim.x - 2800) / (MARKS[q] - 2800)))), 6, WHITE, 1); }
    const burst = s.no > 0 ? 2 - s.no : -1; if (s.tug !== 4 && burst < 0) return;
    if (s.tug === 4) ui.rect(0, 0, 640, 360, INK, Math.min(.86, (s.type + .5) * 2)); else ui.rect(0, 0, 640, 360, burst < .12 ? WHITE : INK, Math.min(.86, s.no * 2));
    let left = s.tug === 4 ? Math.floor(s.type * 13) : s.said;
    FORCED.forEach((line, i) => {                                      // his line, letter by letter, and what is left of it
      let x = Math.round(320 - font.measure(line, LOUD) / 2);
      for (let k = 0; k < line.length; k++) { const c = line[k], w = font.measure(line.slice(0, k + 1), LOUD) - font.measure(line.slice(0, k), LOUD); if (left-- > 0 && c !== ' ') { const a = hash(k, i) * 6.28, d = burst > 0 ? burst * (180 + hash(i, k) * 520) : 0, j = s.tug === 4 && hash(f, k + i * 30) > .93 ? 3 : 0; if (d < 420) font.draw(ui, c, Math.round(x + Math.cos(a) * d + j), Math.round(92 + i * 52 + Math.sin(a) * d), { font: LOUD, color: burst > 0 ? (k % 2 ? GOLD : WHITE) : WHITE }); } x += w; }
    });
    if (s.tug === 4 && s.type > .5 && Math.floor(sim.t * 3) % 3) { u.plate(262, 286, 116, 30, GOLD); font.draw(ui, 'SPACE', 320, 294, { font: MID, color: GOLD, align: 'center' }); }
    if (burst >= 0) { const q = burst < .5 ? Math.round((.5 - burst) * 26) : 0, dx = Math.round((hash(f, 1) - .5) * q), dy = Math.round((hash(1, f) - .5) * q), h = FONT_BOLD.lineHeight ?? 8, y = Math.round(180 - h * 11); for (const [o, c] of /** @type {[number, number][]} */ ([[6 + q, 0x8f6446], [0, WHITE]])) font.draw(ui, 'NO.', 320 + dx + o, y + dy, { font: HUGE, color: c, align: 'center' }); }
  },
};

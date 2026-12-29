// @ts-check
// THE TIDE TRIAL. An obby by the sea, built for real players, with a player's avatar at the end of it (PLAYER_1, the user's idea).
// He wins, and believes that he is free.
import { createBoss } from '../boss.js';
import { ST, STEEL, PALE, R_DARK, SEA, CYAN, GOLD, SCARF } from '../kit.js';
const ME = 'YOU', A0 = 4672, A1 = 5200, UP = 232;
/** @type {any} */
export default {
  keep: ['free'], id: 'sea', width: 5632, start: 60, exit: 5560, next: 'mountain', music: 'sea', steady: true, lanterns: true, tides: true, quick: 62,
  zones: { rock: { tone: '#43536c', top: 'foam', pattern: 'courses', cell: [34, 12] }, wire: { tone: '#5a4a48', top: 'foam', pattern: 'boards', cell: [40, 8] } },
  tones: { foam: '#86a8bc' },
  ground: [[0, 424, 264, 'rock'], [424, 704, 320, 'rock'], [704, 760, 296, 'rock'], [760, 880, 264, 'rock'], [880, 1240, 320, 'rock'], [1240, 1288, 296, 'rock'], [1288, 1424, 264, 'rock'], [1568, 1608, 264, 'wire'], [1752, 1840, 264, 'rock'],
    [1840, 2200, 320, 'rock'], [2200, 2320, UP, 'rock'], [2320, 2760, 320, 'rock'], [2760, 2824, 296, 'rock'], [2824, 2960, 264, 'rock'], [3312, 3440, 264, 'rock'], [3440, 3840, 320, 'wire'], [3840, 3904, 296, 'wire'], [3904, 4040, 264, 'wire'], [4040, 4440, 320, 'wire'], [4440, 5632, UP, 'rock']],
  ledges: [[1000, 1072, 272, 'wire'], [3600, 3680, 272, 'wire']], ladders: [], pistons: [],
  rides: [{ path: [[1426, 264], [1526, 264]], w: 36, speed: 78 }, { path: [[1610, 264], [1710, 264]], w: 36, speed: 88 }],
  springs: [[2160, 320, 470], [4400, 320, 470]],
  thorns: [[560, 584, 320], [1120, 1160, 320], [2060, 2100, 320], [3540, 3580, 320], [3740, 3780, 320], [270, 300, 264], [2876, 2906, 264], [3962, 3986, 264]],
  blinks: [[3004, 264, 40], [3080, 256, 40], [3156, 248, 40], [3232, 256, 40]],
  glitches: [[900, 984, 320], [1880, 2030, 320], [2350, 2500, 320], [2540, 2720, 320], [4080, 4320, 320]],
  high: [[5220, 66]], flowers: [[5330, 166, 90, -330, 1], [5246, 114, 90, -300, 1]], checks: [380, 1392, 2260, 3360, 4600],
  light: { key: { azimuth: 70, elevation: 46, color: '#a8d0f0', intensity: .62 }, fill: { near: .38, far: .48 }, haze: { color: '#2e5070', from: .14, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#3c5a80');
    b.add('moon', 'far', { box: [.62, .12, .0411, .18], kind: 'ellipse' }, '#e0ecf0', { role: 'light', emis: 70 });
    b.add('isles', 'far', b.FO([[0, .62], [.06, .62], [.1, .46], [.15, .4], [.2, .62], [.34, .62], [.38, .5], [.44, .62], [.58, .62], [.63, .42], [.68, .36], [.74, .62], [.88, .62], [.93, .5], [1, .56], [1, 1], [0, 1]]), '#38507a', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('water', 'mid', b.FO([[0, .7], [1, .7], [1, 1], [0, 1]]), '#2c4468', { form: 'relief', pattern: { kind: 'streaks', cell: .04 } });
    for (const [x, y, h] of [[120, 264, 50], [300, 264, 70], [820, 264, 60], [1340, 264, 54], [2250, UP, 48], [2880, 264, 64], [3380, 264, 52], [3970, 264, 60]]) { b.add('mast', 'play', b.B(x, y - h, 4, h), '#4e4a58'); b.lamp(x + 2, y - h - 4, '#9fe0ff', .26); }
    for (const [x, y, w] of [[180, 264, 70], [3400, 264, 34], [1850, 320, 60]]) { b.add('hull', 'play', b.O([[x - 10, y - 24], [x + w + 14, y - 24], [x + w, y], [x, y]]), '#5a4a48', { pattern: { kind: 'boards', cell: .02 } }); for (let i = 1; i < 4; i++) b.add('rib', 'play', b.B(x + i * w / 4, y - 40, 3, 18), '#4a3c3c'); }
    // the lighthouse
    b.add('light', 'play', b.O([[5300, 76], [5352, 76], [5370, UP], [5282, UP]]), '#8a98a8', { pattern: { kind: 'courses', cell: .03 }, form: { kind: 'round', of: 'cylinder' } }); b.add('band', 'play', b.O([[5294, 120], [5358, 120], [5362, 148], [5290, 148]]), '#8a3c40', { pattern: { kind: 'courses', cell: .03 } });
    b.add('lantern', 'play', b.B(5304, 46, 44, 30), '#ffe0a0', { role: 'light', emis: 115 }); b.add('lcap', 'play', b.O([[5296, 46], [5326, 20], [5356, 46]]), '#4a4658'); b.light(5326, 60, '#ffcf80', .5); b.add('ldoor', 'play', b.B(5314, UP - 36, 24, 36), '#2a2c3c');
    for (const x of [4480, 4640, 5230]) { b.add('mast', 'play', b.B(x, UP - 50, 4, 50), '#4e4a58'); b.lamp(x + 2, UP - 54, '#ffcf90', .26); }
  },
  folk: [
    { who: 'sailor', name: 'SAILOR', x: 170, say: [[['SAILOR', 'Ahoy, player! Welcome to the Tide Trial!'], ['SAILOR', 'When the edge turns white, get up high!']]] },
    { who: 'sailor', name: 'OLD SAILOR', x: 2280, say: [[['OLD SAILOR', 'Halfway there, player! Nobody ever gets this far!']]] },
    { who: 'keeper', name: 'KEEPER', x: 5270, say: [[['KEEPER', 'Congratulations, player! The mountain begins behind my lighthouse.']]] },
  ],
  story: [
    { x: 70, lines: [['SIGN', 'THE TIDE TRIAL. For real players only!']] },
    { x: 416, hint: 'Wait for the water to drop, then run.' },
    { x: 2940, hint: 'These blocks come and go. Jump when they are back.' },
    { x: 3460, lines: [[ME, 'I am good at this.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    sim.v = { q: 0, tide: false, won: 0 }; sim.objective = ''; sim.uses = [];
    sim.boss = createBoss(sim, { kind: 'replacement', name: 'PLAYER_1', x0: A0, x1: A1, floor: UP, hp: 3,   /* 3 lives */ onWin: () => {
      sim.talk([['PLAYER_1', 'gg. trial complete.'], ['PLAYER_1', 'go anywhere u like i guess.'], ['SYSTEM', 'PLAYER_1 left the game.']]);
      sim.after = () => { sim.music.mode('sea'); sim.v.won = 1; sim.save(A1 + 30); sim.objective = 'Go anywhere you want.'; }; } });
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { sim.v.tide = x > 360; if (x > A1) { sim.boss.won = sim.boss.met = true; sim.v.won = 1; sim.objective = 'Go anywhere you want.'; } },
  /** @param {any} sim @param {number} _dt @param {any} A */
  update(sim, _dt, A) {
    const s = sim.v, B = sim.boss; if (A.x > 5430 && !s.free && sim.hold <= 0) { s.free = true; sim.objective = ''; sim.scene([{ cam: 5060, t: 3.4 }, { say: [[ME, 'No spot. No line.'], [ME, 'I am free.']] }, { wait: .8 }, { cam: 'hero', t: 1.6 }, { wait: .4 }, { say: [['DEV 2', 'hey. who just beat the tide trial?'], ['DEV', 'npc_07. ...wait. that is not a player.']] }]); }
    if (!s.tide && A.x > 410) { s.tide = true; sim.sea = 250; }
    if (s.tide && A.x < 4440 && sim.sea % 600 === 362 && !sim.frozen) sim.sound('growl', { gain: .5 });
    if (A.x > A0 + 34 && !B.on && !B.won && sim.hold <= 0) {
      if (!B.met) { B.met = true; sim.music.hush(); sim.scene([{ walk: A0 + 90 }, { cam: A1 - 110, t: 2 }, { wait: .8 }, { say: [['PLAYER_1', 'lol. an npc in the trial?'], ['PLAYER_1', 'beat me and u can go anywhere. ez.'], [ME, 'Anywhere?']] }, { cam: 'hero', t: 1 }], () => { B.start(); sim.hint('When he hits a wall and gets dizzy, jump on his head!'); }); }
      else B.start();
    }
  },
  goal() { return 5628; },
  /** @param {any} h */
  route(h) { const { R, hold, ebb, blink } = h; return [[400, { to: 404 }], [410, ebb()], [850, { to: 864 }], [870, ebb()], [1410, { to: 1414 }], [1420, { ride: R[0], until: 1 }], [1580, { to: 1594 }], [1600, { ride: R[1], until: 1 }], [1810, { to: 1824 }], [1830, ebb()], [2130, { to: 2130 }], [2150, hold(2230)], [2300, { to: 2304 }], [2310, ebb()], [2930, { to: 2944 }], [2960, blink()], [3400, { to: 3424 }], [3430, ebb()], [4010, { to: 4024 }], [4030, ebb()], [4370, { to: 4370 }], [4390, hold(4470)]]; },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, t = sim.t; b.style(ST.back);
    for (let i = 0; i < 9; i++) { const x = Math.round(((i * 173 + t * 9) % 760) + sim.cam.x - 60), y = 262 + (i * 37) % 60; b.rect(x, y, 26 + (i * 11) % 20, 1, i % 2 ? SEA : CYAN); }
    const u = (t % 14) / 14, wx = Math.round(sim.cam.x + 720 - u * 840), wy = 250 - Math.round(Math.sin(u * Math.PI) * 26); for (let i = 0; i < 12; i++) b.rect(wx + i * 4, wy + Math.abs(i - 5), 3, 1, CYAN); for (let i = 0; i < 12; i += 2) b.rect(wx + i * 4, wy + 12 - Math.abs(i - 5), 3, 1, SEA);      // a whale, the outline of one
    void STEEL; void PALE; void R_DARK; void GOLD; void SCARF;
  },
};

// @ts-check
// THE FIELDS. The first steps outside the gate: gold, wind, kind people. The bridge is up, and the mill needs three
// sacks of grain. Everything here is lovely, and everything here stops in a perfectly straight line.
import { SHEEP, OCHRE, PALE, R_DARK, STEEL, ROSE, SEA, WHITE } from '../kit.js';
import { ST } from '../kit.js';
const ME = 'YOU', MARTA = 1936;
/** @type {any} */
export default {
  keep: ['q', 'n', 'seen'], power: ['flute', 300, 320], flowers: [[3952, 272, 130, -400]], id: 'fields', width: 4608, start: 60, exit: 4550, next: 'twin', music: 'fields', safe: true, lanterns: true, raft: true, hedge: 'hills',
  zones: { soil: { tone: '#5e4a34', top: 'wheat', pattern: 'courses', cell: [40, 10] }, wood: { tone: '#6a4a30', top: 'wheat', pattern: 'boards', cell: [44, 7] } },
  tones: { wheat: '#c89a48', leaf: '#8a8040', leaf2: '#b0803c' },
  ground: [[0, 560, 320, 'soil'], [560, 760, 304, 'soil'], [760, 904, 288, 'soil'], [904, 1176, 320, 'soil'], [1240, 1560, 320, 'soil'], [1560, 1640, 296, 'soil'], [1640, 1760, 272, 'soil'], [1760, 2104, 320, 'soil'], [2424, 2704, 320, 'soil'],
    [2848, 2888, 272, 'soil'], [3032, 3400, 304, 'soil'], [3400, 3560, 280, 'soil'], [3616, 3800, 264, 'soil'], [3856, 4000, 320, 'soil'], [4000, 4608, 224, 'soil']],
  ledges: [[1304, 1376, 232, 'wood'], [1664, 1752, 232, 'wood'], [1976, 2080, 232, 'wood'], [4128, 4208, 184, 'wood']],
  ladders: [[2008, 232, 320]], pistons: [], glitches: [], blinks: [],
  rides: [{ path: [[2706, 320], [2806, 272]], w: 40 }, { path: [[2890, 272], [2990, 304]], w: 40 }],
  fires: [[1080, 272], [1988, 218], [2630, 272]], springs: [[1272, 320, 450], [1604, 296, 440], [1814, 320, 450]],
  thorns: [[470, 494, 320], [1060, 1100, 320], [2500, 2540, 320], [2610, 2650, 320], [3140, 3180, 304], [3230, 3254, 304], [3330, 3370, 304], [3470, 3510, 280], [3690, 3730, 264], [636, 664, 304], [700, 724, 304], [4300, 4336, 224], [4460, 4490, 224]],
  checks: [1250, 2576, 3050],
  items: [{ id: 'a', x: 1340, y: 220 }, { id: 'b', x: 1702, y: 220 }, { id: 'c', x: 2056, y: 220 }],
  gears: [[1904, 150, 78, 1, 4, 'beam', .46, 1.6, 'sail'], [4330, 96, 46, 1, 4, 'beam', .46, -2.2, 'sail']],
  light: { key: { azimuth: 140, elevation: 38, color: '#ffc890', intensity: .72 }, fill: { near: .42, far: .52 }, haze: { color: '#a07858', from: .12, to: .42 } },
  /** @param {any} b */
  build(b) {
    this.tones.beam = '#3e2a28';
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#c49470');
    b.add('sun', 'far', { box: [.42, .3, .065, .25], kind: 'ellipse' }, '#ffd098', { role: 'light', emis: 44 });
    b.add('ridge', 'far', b.FO([[0, .52], [.1, .42], [.2, .52], [.32, .38], [.44, .53], [.56, .43], [.7, .54], [.82, .4], [.92, .5], [1, .44], [1, 1], [0, 1]]), '#8a6458', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('hills', 'mid', b.FO([[0, .66], [.1, .6], [.22, .66], [.35, .58], [.5, .65], [.62, .57], [.76, .66], [.9, .58], [1, .63], [1, 1], [0, 1]]), '#6c6c3e', { form: 'relief', pattern: { kind: 'streaks', along: 'v', cell: .02 } });
    const T = { bark: '#4e3a34' };
    for (const [x, y, h, r] of [[240, 320, 110, 42], [840, 288, 96, 36], [1120, 320, 104, 38], [1480, 320, 120, 44], [2470, 320, 110, 40], [2660, 320, 96, 34], [3290, 304, 120, 46], [3520, 280, 90, 32], [3760, 264, 100, 36], [4260, 224, 96, 36], [4480, 224, 110, 42]]) b.tree(x, y, h, r, T);
    // the mill
    b.add('mill', 'play', b.O([[1868, 150], [1940, 150], [1962, 320], [1846, 320]]), '#8a7868', { pattern: { kind: 'courses', cell: .03 }, form: { kind: 'round', of: 'cylinder' } });
    b.add('cap', 'play', b.O([[1860, 152], [1876, 118], [1904, 106], [1932, 118], [1948, 152]]), '#6a3a3c', { pattern: { kind: 'scales', cell: .026 }, form: { kind: 'plane', pitch: 42 } });
    b.add('mdoor', 'play', b.B(1890, 280, 28, 40), '#4a3428', { pattern: { kind: 'boards', cell: .016 } });
    for (const [x, y] of [[1888, 214], [1912, 252]]) { b.add('mwin', 'play', b.B(x, y, 14, 16), '#ffc878', { role: 'light', emis: 96 }); b.light(x + 7, y + 8, '#ffb468', .22); }
    b.add('barnp', 'play', b.B(1984, 232, 6, 88), '#3e2a28'); b.add('barnp', 'play', b.B(2070, 232, 6, 88), '#3e2a28');
    b.add('mill2', 'play', b.O([[4308, 96], [4352, 96], [4366, 224], [4294, 224]]), '#8a7868', { pattern: { kind: 'courses', cell: .03 }, form: { kind: 'round', of: 'cylinder' } });
    b.house('cot', 2540, 96, { h: 76, roofH: 36, wall: '#7a5c48', roof: '#6a3a3c', door: 70, chimney: true, windows: [[14, 52, 20, 20]] });
    for (const [x0, x1, y] of [[300, 460, 320], [920, 1050, 320], [2430, 2490, 320], [3040, 3130, 304], [3400, 3460, 280]]) { b.add('rail', 'play', b.B(x0, y - 20, x1 - x0, 3), '#5a4032'); b.add('rail', 'play', b.B(x0, y - 11, x1 - x0, 3), '#5a4032'); for (let x = x0; x < x1; x += 18) b.add('pale', 'play', b.B(x, y - 24, 4, 24), '#5a4032'); }
    const leaf = (/** @type {string} */ id, /** @type {number[][]} */ o) => b.add(id, 'fore', b.FO(o), '#241a18', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
    leaf('l0', [[0, 0], [.09, 0], [.075, .08], [.05, .04], [.03, .13], [.004, .34], [0, .34]]); leaf('l1', [[.3, 0], [.44, 0], [.42, .07], [.37, .04], [.33, .1]]); leaf('l2', [[.8, 0], [1, 0], [1, .22], [.95, .1], [.88, .13], [.84, .05]]);
  },
  // the rows of wheat end where nobody expected anyone to look
  /** @param {any} P @param {any} h */
  art() {},
  folk: [
    { who: 'juno', name: 'JUNO', x: 390, kite: true, say: [[['JUNO', 'Look how high it goes! The wind never stops here!'], ['JUNO', 'Never ever! Not even at night! ...What is night?']]] },
    { who: 'shepherd', name: 'SHEPHERD', x: 980, say: [[['SHEPHERD', 'Forty sheep, I have. I count them every evening.'], ['SHEPHERD', 'One, two, three... and then I nod off, and it is evening again.'], ['SHEPHERD', 'One day I will get to four.']]] },
    { who: 'leo', name: 'OLD LEO', x: 1160, rod: true, say: [[['OLD LEO', 'Shhh. They are about to bite.'], ['OLD LEO', 'I have fished here since the river. Before the river it was mostly sitting.']]] },
    { who: 'marta', name: 'MARTA', x: MARTA, act: (/** @type {any} */ sim) => sim.v.ask() },
    { who: 'hanne', name: 'HANNE', x: 2580, say: [[['HANNE', 'Welcome, player! The jumping course is straight ahead!']]] },
    { who: 'otto', name: 'FARMER', x: 3090, say: [[['FARMER', 'Turnips as big as your head!'], [ME, 'Otto?'], ['FARMER', 'Turnips as big as your head!']]] },
  ],
  story: [
    { x: 560, lines: [['SIGN', 'JUMPING COURSE. For real players only!'], [ME, 'I can try.']] },
    { x: 1250, hint: 'Jump on the hay to bounce.' },
    { x: 1790, hint: 'The bridge is up. Talk to Marta at the mill.' },
    { x: 3830, hint: 'A giant flower! Press Q to play your flute.' },
    { x: 3640, lines: [[ME, 'The wheat just... stops.']] },
    { x: 4400, lines: [['SIGN', 'Course complete! Well done, player!']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { q: 0, n: 0, /** @type {any} */ bridge: null, ask() {
      if (s.q === 2) sim.talk([['MARTA', 'Quest complete, player! Cross the bridge!']]);
      else if (s.n === 3) { sim.talk([['MARTA', 'Three sacks! Quest complete, player!'], ['MARTA', 'Here comes the bridge!']]); sim.after = () => sim.scene([{ cam: 2260, t: 1.8 }, { wait: .4 }, { do: () => s.drop() }, { wait: 1.2 }, { say: [[ME, 'She thinks I am a player.']] }, { cam: 'hero', t: 1.6 }]); }
      else { s.q = 1; sim.talk([['MARTA', 'Quest! Bring me three sacks of grain, and I let the bridge down.'], ['MARTA', 'One is on my barn. Two are on the high shelves. Bounce on the hay!']]); sim.objective = `Grain for the mill: ${s.n} of 3`; }
    }, goal() { if (s.q !== 2 && (s.q || s.n)) sim.objective = s.n < 3 ? `Grain for the mill: ${s.n} of 3` : 'Bring the grain to Marta at the mill.'; }, span() { s.bridge ??= sim.world.addSolid(2104, 320, 320, 8); }, drop() { s.q = 2; s.span(); sim.sound('land_hard'); sim.cam.addTrauma(.4); sim.objective = ''; } };
    sim.objective = ''; sim.uses = [{ x: 3444, r: 14, label: 'talk to the scarecrow', on: () => true, act: () => sim.talk([['SCARECROW', '...'], [ME, 'You can just leave, you know.'], ['SCARECROW', '...']]) }];
  },
  /** @param {any} sim @param {any} q */
  got(sim) { const s = sim.v; s.n++; sim.objective = s.n < 3 ? `Grain for the mill: ${s.n} of 3` : 'Bring the grain to Marta at the mill.'; },
  /** @param {any} b @param {any} _q @param {number} y */
  item(b, q, y) { b.rect(q.x - 6, y - 4, 13, 12, PALE[1]); b.rect(q.x - 4, y - 7, 9, 3, PALE[2]); b.rect(q.x - 5, y - 4, 11, 1, R_DARK[4]); b.rect(q.x - 2, y, 5, 4, OCHRE[3]); },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (sim.v.q === 2) sim.v.span(); if (x > 2200) { sim.v.n = 3; sim.v.drop(); for (const q of sim.items) q.got = true; } },
  /** @param {any} sim */
  goal(sim) { const s = sim.v; return s.q === 2 ? 4604 : s.n < 3 ? 2056 : MARTA; },
  /** @param {any} h */
  route(h) { const { R, hold } = h; return [[1250, { to: 1250 }], [1300, hold(1330)], [1570, { to: 1570 }], [1620, hold(1680)], [1990, { climb: 'up', x: 2012 }], [2690, { to: 2694 }], [2720, { ride: R[0], until: 1 }], [2860, { to: 2874 }], [2880, { ride: R[1], until: 1 }], [3930, { to: 3930 }], [3960, hold(4030)]]; },
  /** @param {any} sim */
  update(sim) {
    const s = sim.v; if (!s.seen && s.q === 0 && s.n === 0 && sim.t > .7 && sim.ctl.anim.x < 200) { s.seen = true; sim.scene([{ cam: 900, t: 3 }, { say: [[ME, 'I am outside.']] }, { cam: 1904, t: 3 }, { wait: .8 }, { cam: 'hero', t: 2.6 }]); }
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, t = sim.t, cam = sim.cam.x, up = sim.v.q !== 2;
    // wheat, leaning in one wind
    for (const [a, z, y] of this.ground) for (let x = Math.max(a + 2, Math.floor((cam - 8) / 5) * 5); x < Math.min(z, 3640, cam + 648); x += 5) { const k = (x * 7919) % 13; if (k < 4 || (x > 1840 && x < 2104)) continue; const h = 8 + k % 7, w = Math.sin(t * 2 - x * .03) > .2 ? 1 : 0; b.style(k % 2 ? ST.solid : ST.back); b.rect(x, y - h, 1, h, OCHRE[1]); b.rect(x + w, y - h - 3, 2, 4, OCHRE[k % 3 ? 2 : 3]); }
    [[930, 0], [1010, 1], [1040, 2]].forEach(([x, i]) => { const p = SHEEP.pose; p.mode = t % 8 > 5 && i === 1 ? 'lie' : 'stand'; p.turn = i % 2 ? -1 : 1; p.breath = Math.sin(t * 1.5 + i) > .4 ? 1 : 0; SHEEP.build(); SHEEP.draw(r, x, 320); });
    b.style(ST.solid); if (up) { b.rect(2104, 196, 8, 124, R_DARK[4]); for (let y = 200; y < 318; y += 8) b.rect(2106, y, 6, 6, PALE[0]); b.rect(2090, 196, 16, 2, R_DARK[2]); } else { for (let x = 2104; x < 2424; x += 10) { b.rect(x, 320, 9, 7, PALE[0]); b.rect(x, 320, 9, 1, PALE[1]); } for (let x = 2110; x < 2424; x += 52) b.rect(x, 300, 3, 20, R_DARK[4]); b.rect(2110, 300, 314, 2, R_DARK[4]); }
    b.rect(3443, 240, 3, 40, R_DARK[3]); b.rect(3430, 252, 29, 3, R_DARK[3]); b.rect(3438, 250, 13, 16, ROSE[1]); b.rect(3440, 240, 9, 9, PALE[1]); b.rect(3436, 238, 17, 2, R_DARK[4]); b.rect(3440, 233, 9, 5, R_DARK[4]); b.rect(3442, 244, 2, 2, R_DARK[0]); b.rect(3446, 244, 2, 2, R_DARK[0]);
    const kx = 452 + Math.round(Math.sin(t) * 10), ky = 160 + Math.round(Math.cos(t * 1.3) * 8); for (let i = 0; i < 22; i++) b.rect(Math.round(398 + (kx - 398) * i / 22), Math.round(300 + (ky - 300) * i / 22), 1, 2, WHITE); for (let i = 0; i < 8; i++) { const w = i < 4 ? i * 3 + 1 : 22 - i * 3; b.rect(kx - (w >> 1), ky - 8 + i * 2, w, 2, i % 2 ? ROSE[2] : SEA); }
    b.rect(1168, 298, 26, 1, PALE[0]); b.rect(1194, 298, 1, 34, STEEL[2]); b.rect(1193, 331 + Math.floor(t * 2) % 2, 3, 3, ROSE[3]);
  },
};

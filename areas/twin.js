// @ts-check
// ASHBROOK. The other village. Same houses, same well, same jobs, other names. And on his spot, somebody else.
import { ST, PALE, R_DARK, STEEL, GOLD, OCHRE, WHITE, ASH } from '../kit.js';
import { createBells, drawBird } from '../puzzle.js';
const ME = 'YOU', SPOT = 720, BRAHM = 1344, JONAS = 2470;
/** @type {any} */
export default {
  keep: ['q', 'greet', 'ticket', 'hammer', 'oil', 'bells'], id: 'twin', width: 2880, start: 60, next: 'fair', music: 'twin', safe: true, lanterns: true, hedge: 'hills',
  zones: { cobble: { tone: '#4c4c5e', top: 'top', pattern: 'courses', cell: [26, 9] }, wood: { tone: '#4e4450', top: 'top', pattern: 'boards', cell: [40, 8] } },
  tones: { top: '#8898b8', leaf: '#5a6a74', leaf2: '#70708a' },
  ground: [[0, 2560, 320, 'cobble']],
  ledges: [[552, 680, 232, 'wood'], [720, 792, 208, 'wood'], [832, 912, 192, 'wood'], [1096, 1200, 248, 'wood'], [1120, 1240, 176, 'wood'], [1800, 1864, 288, 'wood'], [1904, 1968, 256, 'wood']],
  ladders: [[568, 232, 320], [1112, 248, 320], [1176, 176, 248]], rides: [], pistons: [], glitches: [], blinks: [], thorns: [],
  flowers: [[1330, 254, 90, -370, 1], [1414, 176, 90, -330, 1], [1330, 98, 90, -330, 1], [2200, 254, 90, -370, 1], [2284, 176, 90, -330, 1]], high: [[2310, 132], [1304, 54]], checks: [1700],
  items: [{ id: 'ticket', x: 884, y: 178, on: (/** @type {any} */ sim) => sim.v.greet > 0 }, { id: 'hammer', x: 1210, y: 162, on: (/** @type {any} */ sim) => sim.v.bells }],
  light: { key: { azimuth: 60, elevation: 42, color: '#c8d4ff', intensity: .62 }, fill: { near: .42, far: .5 }, haze: { color: '#6a78a0', from: .14, to: .46 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#7484ac');
    b.add('sun', 'far', { box: [.3, .36, .0747, .22], kind: 'ellipse' }, '#e0e4f4', { role: 'light', emis: 40 });
    b.add('ridge', 'far', b.FO([[0, .5], [.08, .4], [.16, .5], [.26, .34], [.36, .5], [.48, .42], [.6, .54], [.72, .38], [.84, .5], [1, .42], [1, 1], [0, 1]]), '#5c6a90', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('keep', 'far', b.FO([[.6, .54], [.6, .26], [.614, .26], [.614, .17], [.63, .1], [.646, .17], [.646, .32], [.68, .32], [.68, .22], [.692, .15], [.704, .22], [.704, .54]]), '#566288', { pattern: { kind: 'courses', cell: .02 } });
    b.add('hills', 'mid', b.FO([[0, .66], [.09, .58], [.2, .66], [.31, .56], [.42, .64], [.55, .55], [.66, .65], [.8, .57], [.9, .64], [1, .58], [1, 1], [0, 1]]), '#465070', { form: 'relief', pattern: { kind: 'grain', cell: .03 } });
    const W1 = '#5c6078', W2 = '#54566a', R1 = '#3c5a7a', R2 = '#5a4a6a';
    b.house('home', 226, 150, { h: 96, wall: W1, roof: R1, door: 74, chimney: true, windows: [[20, 60, 20, 22], [112, 60, 20, 22]] });
    b.house('tavern', 470, 176, { h: 124, roofH: 52, wall: W2, roof: R2, door: 44, chimney: true, windows: [[100, 64, 24, 24], [140, 64, 24, 24], [24, 112, 16, 18], [142, 112, 18, 18]] });
    b.house('bakery', 930, 150, { h: 98, wall: W1, roof: R1, door: 124, chimney: true, windows: [[24, 64, 28, 24], [66, 64, 28, 24]] });
    b.add('tower', 'play', b.B(1092, 120, 112, 200), '#5a6076', { pattern: { kind: 'courses', cell: .028 }, form: 'relief' });
    b.add('spire', 'play', b.O([[1082, 124], [1148, 60], [1214, 124]]), R1, { pattern: { kind: 'scales', cell: .03 }, form: { kind: 'plane', pitch: 42 } });
    b.add('belfry', 'play', b.B(1130, 130, 36, 34), '#2a2c3c'); b.house('smithy', 1262, 150, { h: 90, wall: W2, roof: R2, chimney: true, door: 120, windows: [[14, 58, 22, 20]] });
    b.house('tobb', 1560, 128, { h: 84, wall: W1, roof: R2, door: 100, windows: [[18, 58, 22, 22]] });
    b.house('boat', 2300, 130, { h: 80, wall: W2, roof: R1, door: 100, windows: [[18, 56, 24, 20]] });
    const T = { bark: '#42404c' }; for (const [x, h, r] of [[96, 120, 46], [432, 84, 28], [826, 96, 34], [1490, 92, 34], [1766, 130, 46], [2060, 140, 52], [2230, 110, 42]]) b.tree(x, 320, h, r, T);
    b.add('well', 'play', b.B(740, 298, 34, 22), '#646a7c', { pattern: { kind: 'courses', cell: .02 }, form: { kind: 'round', of: 'cylinder' } }); b.add('wellp', 'play', b.B(742, 262, 4, 36), '#3a3440'); b.add('wellp', 'play', b.B(768, 262, 4, 36), '#3a3440'); b.add('wellr', 'play', b.O([[732, 266], [757, 246], [782, 266]]), R1, { pattern: { kind: 'boards', cell: .014 } });
    b.add('awning', 'play', b.O([[944, 246], [1036, 246], [1046, 262], [934, 262]]), '#4a7c94', { pattern: { kind: 'boards', along: 'v', cell: .025 } });
    for (const x of [400, 880, 1450, 1740, 2160, 2500]) { b.add('lp', 'play', b.B(x - 1, 270, 3, 50), '#2a2834'); b.lamp(x, 264, '#ffc880', .26); }
    for (let x = 2400; x < 2560; x += 30) b.add('post', 'play', b.B(x, 304, 5, 16), '#4e4450');
    const leaf = (/** @type {string} */ id, /** @type {number[][]} */ o) => b.add(id, 'fore', b.FO(o), '#161a26', { form: 'relief', pattern: { kind: 'clumps', cell: .04 }, edge: { kind: 'scallop', amp: .03, cell: .05 } });
    leaf('leaf0', [[0, 0], [.15, 0], [.13, .05], [.1, .03], [.075, .1], [.05, .08], [.03, .22], [.012, .18], [.004, .4], [0, .4]]); leaf('leaf1', [[.32, 0], [.5, 0], [.48, .06], [.44, .04], [.41, .1], [.37, .05]]); leaf('leaf2', [[.7, 0], [1, 0], [1, .3], [.985, .12], [.95, .16], [.92, .06], [.86, .1], [.8, .04], [.76, .08]]);
  },
  folk: [
    { who: 'greeter', name: 'GREETER', x: SPOT, act: (/** @type {any} */ sim) => sim.v.hello() },
    { who: 'hanne', name: 'NELL', x: 604, say: [[['NELL', 'Evening, dear! Pie is on, if you are hungry!']]] },
    { who: 'mira', name: 'MIRRA', x: 1000, say: [[['MIRRA', 'Fresh fish! Two coppers!'], [ME, 'Mira?'], ['MIRRA', 'Fresh fish! Two coppers!']]] },
    { who: 'bram', name: 'BRAHM', x: BRAHM, act: (/** @type {any} */ sim) => sim.v.smith() },
    { who: 'tobb', name: 'TOBBE', x: 1640, say: [[['TOBBE', 'Lovely sunrise, lad.']]] },
    { who: 'walker', name: 'HENDRIK', x: 1480, to: 1720, v: 30, say: [[['HENDRIK', 'Nice morning for a walk, neighbour.']]] },
    { who: 'lila', name: 'LILLY', x: 830, to: 930, v: 58, say: [[['LILLY', 'You cannot catch me! Nobody can catch me!']]] },
    { who: 'jonas', name: 'JONAS', x: JONAS, act: (/** @type {any} */ sim) => sim.v.ferry() },
  ],
  story: [
    { x: 80, lines: [[ME, 'This looks like home.']] },
    { x: 640, lines: [[ME, 'That is my spot.']] },
    { x: 1262, hint: 'Flowers go up and up! Press Q, then Q again in the air.' },
    { x: 1080, hint: 'A bell puzzle is up there. For real players only!' },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { q: 0, greet: 0, bells: false, ticket: false, hammer: false, oil: false, goal() { sim.objective = s.ticket && s.oil ? 'Take the ferry.' : s.q ? `For the ferry: ${[s.ticket ? '' : 'a ticket', s.oil ? '' : 'lamp oil'].filter(Boolean).join(' and ')}.` : ''; },
      hello() {
        const L = [['GREETER', 'Welcome to Ashbrook, traveler! Looks like snow!'], ['GREETER', 'Quest! A ferry ticket blew onto our roofs!']];
        if (!s.greet) { s.greet = 1; sim.scene([{ walk: SPOT + 30 }, { wait: .5 }, { say: [...L, [ME, 'I do that too! I have a spot too!'], ...L, [ME, '...']] }, ...(s.ticket ? [] : [{ cam: 880, t: 1.6 }, { wait: 1 }, { cam: 'hero', t: 1.2 }])], () => { s.q = Math.max(1, s.q); s.goal(); sim.hint('There is a ladder on the tavern.'); }); }
        else sim.talk(L);
      },
      smith() {
        if (s.oil) sim.talk([['BRAHM', 'Need a blade sharpened? Come back at level 6!']]);
        else if (s.hammer) { s.hammer = false; s.oil = true; sim.talk([['BRAHM', 'My hammer! Quest complete, player! Take the lamp oil.']]); sim.after = () => { s.goal(); sim.save(sim.saveX); }; }
        else { s.q = Math.max(1, s.q); sim.talk([['BRAHM', 'Quest! The white crow took my hammer. Top of the bell tower.'], ['BRAHM', 'Bring it back, and you get lamp oil.']]); sim.after = () => s.goal(); }
      },
      ferry() {
        if (s.ticket && s.oil) { sim.talk([['JONAS', 'Ticket. Lamp oil. All aboard, player!'], [ME, 'I am not a...'], [ME, 'Yes. Player. All aboard.']]); sim.after = () => { sim.objective = ''; sim.scene([{ cam: SPOT, t: 3.4 }, { wait: .6 }, { say: [['GREETER', 'Welcome to Ashbrook, traveler! Looks like snow!']] }, { wait: 1 }, { cam: 'hero', t: 2.4 }], () => { s.q = 9; s.sail = sim.t; }); }; }
        else { s.q = Math.max(1, s.q); sim.talk(s.ticket ? [['JONAS', 'No lamp oil, no ferry. The smith has oil.']] : s.oil ? [['JONAS', 'No ticket, no ferry. Ask the greeter by the well.']] : [['JONAS', 'No ticket, no ferry. No lamp oil, no ferry.'], ['JONAS', 'The smith has oil. The greeter by the well knows about tickets.']]); sim.after = () => s.goal(); }
      } };
    sim.puz = createBells(sim, { xs: [1136, 1164, 1192, 1220], y: 176, tunes: [[0, 1, 3], [0, 1, 3, 2, 1], [0, 1, 3, 2, 1, 0, 2]], near: (A) => A.y < 190 && A.x > 1110 && A.x < 1250, done: () => { s.bells = true; s.off = sim.t; sim.sound('explosion', { pitch: 2 }); sim.tell(['WHITE CROW', 'CAW. Pretty.']); } });
    sim.objective = ''; sim.uses = [...sim.puz.uses];
  },
  /** @param {any} sim @param {any} q */
  resume(sim) { const s = sim.v; if (s.q === 9) s.q = 1; s.goal(); },
  got(sim, q) { const s = sim.v; if (q.id === 'ticket') { s.ticket = true; } else { s.hammer = true; s.q = Math.max(1, s.q); } s.goal(); },
  /** @param {any} b @param {any} q @param {number} y */
  item(b, q, y) { if (q.id === 'ticket') { b.rect(q.x - 7, y - 3, 14, 8, PALE[3]); b.rect(q.x - 5, y - 1, 7, 1, R_DARK[2]); b.rect(q.x - 5, y + 1, 5, 1, R_DARK[2]); b.rect(q.x + 3, y - 3, 1, 8, R_DARK[2]); } else { b.rect(q.x - 1, y - 3, 3, 13, PALE[1]); b.rect(q.x - 6, y - 8, 13, 6, STEEL[2]); b.rect(q.x - 6, y - 8, 13, 1, STEEL[3]); } },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) { const s = sim.v; if (s.bells) sim.puz.won = true; if (A.x > 2552 && s.q !== 9) sim.place(2550, A.y, true); if (s.q === 9) { sim.bound = true; if (sim.t - s.sail > 2.6) sim.leave(); else sim.place(2610 + Math.round((sim.t - s.sail) * 46), 322, true); } },
  /** @param {any} sim */
  goal(sim) { const s = sim.v; return !s.greet ? SPOT : !s.ticket ? 884 : s.oil ? JONAS : s.hammer ? BRAHM : sim.ctl.anim.y < 200 && sim.ctl.anim.x > 1100 && !s.bells ? sim.puz.goal() : !s.asked && sim.objective.includes('ticket') ? BRAHM : 1216; },
  /** @param {any} h */
  route(h) { const { sim } = h, s = sim.v; if (s.greet && !s.ticket) return [[Infinity, { to: 576 }], [Infinity, { climb: 'up', x: 572 }]]; if (s.ticket && !s.oil && !s.hammer && (sim.ctl.anim.y > 200 || sim.ctl.anim.x < 1100)) return [[Infinity, { to: 1090 }], [Infinity, { climb: 'up', x: 1116 }], [Infinity, { climb: 'up', x: 1180 }]]; return []; },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    { const s = sim.v, k = s.bells ? (sim.t - (s.off ?? -9)) : 0; if (k < 4) drawBird(r.batch, 1150 + k * 150, 120 - k * 90, s.bells || sim.ctl.anim.x > 1150 ? 1 : -1, s.bells, sim.t, WHITE, STEEL[2]); }
    const b = r.batch, t = sim.t, s = sim.v, bx = s.q === 9 ? 2590 + Math.round((t - s.sail) * 46) : 2576; b.style(ST.solid);
    for (let i = 0; i < 7; i++) b.rect(bx - 6 + i * 2, 322 + i * 2, 76 - i * 4, 2, i ? PALE[0] : PALE[1]); b.rect(bx + 62, 284, 3, 38, R_DARK[4]); b.style(ST.bulb); if (s.oil || s.q === 9) { b.rect(bx + 60, 278, 7, 8, GOLD); r.addLight({ x: bx + 63, y: 282, color: [1, .55, .2], intensity: .7, radius: 120, kind: 'point', soft: true }); }
    b.style(ST.back); for (let x = 2560; x < 2880; x += 8) b.rect(x, 334 + Math.round(Math.sin(x * .07 + Math.floor(t * 4) * .4) * 1.5), 7, 2, STEEL[x % 24 ? 1 : 2]);
    b.style(ST.solid); b.rect(BRAHM - 22, 308, 16, 5, STEEL[0]); b.rect(BRAHM - 18, 313, 8, 7, R_DARK[2]); b.rect(960, 304, 30, 4, PALE[1]); b.rect(962, 308, 3, 12, R_DARK[3]); b.rect(986, 308, 3, 12, R_DARK[3]); for (let i = 0; i < 3; i++) { b.rect(963 + i * 9, 301, 7, 3, STEEL[2]); b.rect(969 + i * 9, 300, 2, 5, STEEL[1]); }
    b.rect(1144, 140, 10, 10, OCHRE[2]); b.rect(1141, 148, 16, 3, OCHRE[3]); b.rect(1148, 151, 3, 3, OCHRE[1]);
    const u = (t % 9) / 9, x = Math.round(sim.cam.x + 700 - u * 780), y = 96 + Math.round(Math.sin(u * 9) * 6), w = Math.floor(t * 5) % 2; b.style(ST.back); b.rect(x - 4, y - w * 2, 4, 1, R_DARK[0]); b.rect(x, y, 2, 1, R_DARK[0]); b.rect(x + 2, y - w * 2, 4, 1, R_DARK[0]); void ASH; void WHITE;
  },
};

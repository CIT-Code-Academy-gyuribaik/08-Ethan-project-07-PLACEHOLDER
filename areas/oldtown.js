// @ts-check
// VERSION 1. The first Willowmere, deleted but never quite gone. Faded people, half-drawn houses, a dog.
// The developer searches it with a light: stay under the roofs.
import { ST, DOG, PALE, R_DARK, ASH, OCHRE } from '../kit.js';
import { createDials } from '../puzzle.js';
const ME = 'YOU', PIX = 560, PLATES = [940, 2640, 5000], BYE = 5240, SECRET = 5420;   // SECRET: the hidden way to the server room (world.js, server.js)
/** @type {any} */
export default {
  keep: ['met', 'bye'], id: 'oldtown', width: 5632, start: 60, exit: 5570, next: 'unfinished', music: 'old', broken: true, hedge: 'hills', quick: 58,
  zones: { old: { tone: '#675c54', top: 'dust', pattern: 'courses', cell: [26, 9] }, wood: { tone: '#5e4c40', top: 'dust', pattern: 'boards', cell: [40, 8] } },
  tones: { dust: '#a8947c', leaf: '#8a7c68', leaf2: '#9c8468' },
  ground: [[0, 2200, 320, 'old'], [2264, 2704, 320, 'old'], [3048, 3400, 320, 'old'], [3400, 3560, 288, 'old'], [3616, 3760, 264, 'old'], [3816, 3960, 288, 'old'], [3960, 5632, 320, 'old']],
  ledges: [[640, 720, 272, 'wood'], [2360, 2440, 272, 'wood'], [3200, 3272, 272, 'wood'], [5080, 5152, 272, 'wood']], ladders: [], rides: [], pistons: [], thorns: [[3660, 3700, 264], [3870, 3910, 288], [1390, 1420, 320], [1700, 1730, 320], [2000, 2030, 320], [4830, 4860, 320], [5400, 5436, 320], [5500, 5526, 320]],
  blinks: [[2744, 312, 40], [2820, 304, 40], [2896, 296, 40], [2972, 304, 40]],
  glitches: [[2454, 2590, 320], [3080, 3184, 320], [3290, 3390, 320], [3420, 3540, 288], [4400, 4530, 320]],
  gates: [[976, 216, 12, 104], [2672, 216, 12, 104], [5032, 216, 12, 104], [436, 216, 12, 104]],
  beams: [[1110, 2060, 215], [4090, 4960, 265]], covers: [[1230, 1316], [1480, 1566], [1740, 1826], [1990, 2200], [4220, 4296], [4440, 4516], [4690, 4766]],
  flowers: [[1240, 254, 90, -370, 1], [1324, 176, 90, -330, 1], [4760, 254, 90, -370, 1], [4676, 176, 90, -330, 1], [4760, 98, 90, -330, 1]], high: [[1350, 132], [4786, 54]], checks: [1012, 2280, 3060, 4020],
  light: { key: { azimuth: 130, elevation: 46, color: '#f0dcc0', intensity: .62 }, fill: { near: .42, far: .52 }, haze: { color: '#b0a088', from: .16, to: .55 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#a89c88');
    b.add('ridge', 'far', b.FO([[0, .5], [.08, .4], [.16, .5], [.26, .34], [.36, .5], [.48, .42], [.6, .54], [.72, .38], [.84, .5], [1, .42], [1, 1], [0, 1]]), '#8c8070', { form: 'relief', pattern: { kind: 'panels', cell: .05 } });
    b.add('hills', 'mid', b.FO([[0, .66], [.09, .58], [.2, .66], [.31, .56], [.42, .64], [.55, .55], [.66, .65], [.8, .57], [.9, .64], [1, .58], [1, 1], [0, 1]]), '#74695c', { form: 'relief', pattern: { kind: 'grain', cell: .03 } });
    const W1 = '#7c6c5c', W2 = '#6e645c', R1 = '#7a5a4c', R2 = '#64605c';
    b.house('home', 226, 150, { h: 96, wall: W1, roof: R1, door: 74, windows: [[20, 60, 20, 22]] });
    b.house('tavern', 1096 - 400, 150, { h: 104, roofH: 44, wall: W2, roof: R2, door: 110, windows: [] });
    b.house('a', 1320, 130, { h: 84, wall: W1, roof: R2, door: 30, windows: [[80, 56, 20, 20]] }); b.house('b', 1590, 120, { h: 92, wall: W2, roof: R1, door: 84, windows: [] }); b.house('c', 1850, 120, { h: 84, wall: W1, roof: R1, door: 60, windows: [[14, 56, 18, 18]] });
    b.house('d', 3060, 130, { h: 84, wall: W2, roof: R2, door: 96, windows: [] }); b.house('e', 4320, 110, { h: 88, wall: W1, roof: R1, door: 76, windows: [] }); b.house('f', 4550, 120, { h: 84, wall: W2, roof: R2, door: 30, windows: [[80, 56, 18, 18]] }); b.house('g', 4800, 130, { h: 96, wall: W1, roof: R1, door: 96, windows: [] });
    // open frames: houses somebody stopped drawing
    for (const [x, w, h] of [[2460, 120, 90], [3440, 90, 80], [5140, 120, 100], [5380, 110, 80]]) { const y = this.ground.find((/** @type {any[]} */ g) => x >= g[0] && x < g[1])[2]; for (const t of [0, .5, 1]) b.add('fr', 'play', b.B(x + t * (w - 6), y - h, 6, h), '#4e4038', { pattern: { kind: 'boards', cell: .014 } }); b.add('fr', 'play', b.B(x, y - h, w, 6), '#4e4038'); b.add('fr', 'play', b.O([[x - 6, y - h], [x + w / 2 - 3, y - h - 34], [x + w / 2 + 3, y - h - 34], [x + 2, y - h]]), '#4e4038'); }
    for (const [a, z] of this.covers) { const w = Math.min(z, a + 90) - a; b.add('cv', 'play', b.O([[a - 8, 262], [a + 6, 246], [a + w - 6, 246], [a + w + 8, 262]]), '#8a5a48', { pattern: { kind: 'boards', along: 'v', cell: .025 } }); b.add('cp', 'play', b.B(a - 2, 262, 4, 58), '#4e4038'); b.add('cp', 'play', b.B(a + w - 2, 262, 4, 58), '#4e4038'); b.lamp(a + w / 2, 270, '#ffc890', .2); }
    const T = { bark: '#5c5046' }; for (const [x, y, h, r] of [[96, 320, 120, 46], [470, 320, 96, 34], [1060, 320, 100, 36], [2150, 320, 96, 34], [2330, 320, 110, 40], [3340, 320, 100, 36], [4040, 320, 120, 44], [5320, 320, 120, 46]]) b.tree(x, y, h, r, T);
    b.add('well', 'play', b.B(400, 298, 34, 22), '#7a7268', { pattern: { kind: 'courses', cell: .02 }, form: { kind: 'round', of: 'cylinder' } });
  },
  folk: [
    { who: 'lute', name: 'FELIX', x: 1890, play: true, say: [[['FELIX', 'I am writing a song. It has one verse so far.'], [ME, 'Felix! You are here!'], ['FELIX', 'I am writing a song. It has one verse so far.']]] },
    { who: 'old', name: 'OLD MIRA', x: 830, say: [[['OLD MIRA', 'Fresh bread! ONE copper!']]] },
    { who: 'sketch', name: 'SOMEONE', x: 2130, say: [[['???', 'Welcome to... Welcome to... Welcome to...'], [ME, 'You look like me.'], ['???', 'Looks like... me.']]] },
    { who: 'old', name: 'OLD TOBB', x: 3160, say: [[['OLD TOBB', 'Lovely morning, lad.']]] },
  ],
  story: [
    { x: 70, lines: [[ME, 'This is Willowmere. An old one.']] },
    { x: 200, lines: [['SIGN', 'What she sells. What he hits. What it looks like.']] },
    { x: 1120, hint: 'Stay under the roofs when the light comes.' },
    { x: 1060, lines: [['DEV', 'he is in the deleted files. get the big light.']] },
    { x: 1620, lines: [['DEV 2', 'nothing here. he must be under a roof.']] },
    { x: 3060, lines: [['DEV 2', 'why do we even keep all this old stuff?'], ['DEV', 'just find him.']] },
    { x: 4030, lines: [['DEV', 'wait. is that... is that PIXEL?']] },
    { x: 4560, lines: [['DEV', 'i forgot i made him. he was named after mine.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { q: 0, met: false, send: -1, t: 0, bye: 0 }; sim.objective = ''; sim.dog = { x: PIX, y: 320, vx: 0, dir: -1, to: PIX };
    sim.puz = createDials(sim, { xs: [290, 340, 390], y: 320, want: [1, 2, 3], start: [0, 4, 0], done: () => { sim.open(3); sim.sound('pickup'); } });
    sim.uses = [{ x: 214, r: 14, label: 'read the sign', on: () => !sim.puz.won, act: () => sim.talk([['SIGN', 'What she sells. What he hits. What it looks like.']]) }, ...sim.puz.uses, ...PLATES.map((x, i) => ({ x, r: 20, label: 'send Pixel through', on: () => s.met && s.send < 0 && !!sim.gates[i], act: () => { s.send = i; s.t = 0; sim.dog.to = x + 80; sim.dog.y = 320; sim.sound('blip', { pitch: 2 }); sim.tell(['PIXEL', 'Woof!']); } }))];
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { const s = sim.v; if (x > 440) { sim.puz.won = true; sim.puz.now = [1, 2, 3]; sim.open(3); } if (x > PIX) { s.met = true; sim.dog.x = x - 20; sim.dog.y = sim.floorAt(x); sim.dog.to = undefined; } PLATES.forEach((p, i) => { if (x > p + 40) sim.open(i); }); },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, d = sim.dog;
    if (s.bye && !s.free && !sim.hasPixel() && !sim.cine) d.to = BYE - 30;      // he waits where he had to stay
    if (!s.met && A.x > PIX - 110) { s.met = true; sim.music.hush(); sim.scene([{ cam: PIX - 20, t: 1.2 }, { say: [['???', 'Woof!']] }, { walk: PIX - 26 }, { wait: .6 }, { say: [ [ME, 'A dog?'], ['COLLAR', 'PIXEL. deleted to save space.'], ['PIXEL', 'Woof.'], [ME, 'Want to come with me?'], ['PIXEL', 'WOOF!']] }, { cam: 'hero', t: .5 }], () => { d.to = undefined; sim.music.hush(false); sim.hint('At a gate, press E to send Pixel through.'); }); }
    if (s.send >= 0) { s.t += dt; if (s.t > 1.1 && sim.gates[s.send]) { sim.open(s.send); if (s.send === 0) sim.tell([ME, 'Good boy!']); } if (s.t > 1.5) { s.send = -1; d.to = undefined; } }
    if (!s.bye && A.x > BYE) { s.bye = 1; d.to = BYE - 30; sim.music.hush(); sim.scene([{ walk: BYE + 40 }, { wait: .5 }, { say: [[ME, 'Come on, boy.'], ['PIXEL', '...'], ['COLLAR', 'PIXEL. v0.1 only.'], ['PIXEL', 'Woof.'], [ME, 'I will come back for you.']] }, { do: () => { d.dir = 1; sim.look.x = BYE; sim.look.on = true; } }, { walk: BYE + 270 }, { wait: 1.6 }, { say: [['PIXEL', 'Woof.'], ['DEV', '...'], ['DEV', 'why did that make me sad. it is four frames of dog.']] }, { cam: 'hero', t: 1.4 }], () => { sim.music.hush(false); }); }
  },
  /** @param {any} sim */
  goal(sim) { if (!sim.puz.won) return sim.puz.goal(); const i = sim.gates.slice(0, 3).findIndex((/** @type {any} */ g) => g); return i < 0 ? 5628 : !sim.v.met ? PIX - 20 : PLATES[i]; },
  /** @param {any} h */
  route(h) { const { sneak, blink } = h, c = (/** @type {number} */ i) => (this.covers[i][0] + this.covers[i][1]) / 2; return [[1050, { to: 1064 }], [1070, sneak(0, c(0))], [c(0), sneak(0, c(1))], [c(1), sneak(0, c(2))], [c(2), sneak(0, 2100)], [2700, { to: 2690 }], [2744, blink()], [3040, { to: 3056 }], [4020, { to: 4030 }], [4050, sneak(1, c(4))], [c(4), sneak(1, c(5))], [c(5), sneak(1, c(6))], [c(6), sneak(1, 5000)]].sort((a, z) => /** @type {number} */ (a[0]) - /** @type {number} */ (z[0])); },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    { const b = r.batch; b.style(ST.glow); if (Math.floor(sim.t * 1.3) % 4 === 0) b.rect(SECRET + 3, 296, 2, 2, 0x6cd8a0); }   // one green light blinks in the wall, now and then
    { const b = r.batch; b.style(ST.prop); b.rect(213, 286, 3, 34, R_DARK[3]); b.rect(198, 270, 33, 20, PALE[1]); for (let i = 0; i < 3; i++) b.rect(202, 274 + i * 5, [24, 20, 25][i], 2, R_DARK[2]); }
    const b = r.batch; b.style(ST.solid);
    PLATES.forEach((x, i) => { b.rect(x + 22, 304, 12, 16, R_DARK[0]); b.rect(x + 21, 302, 14, 2, R_DARK[4]); if (sim.gates[i]) { b.style(ST.back); b.rect(x - 1, 286, 3, 3, PALE[2]); for (const [dx, dy] of [[-4, -3], [-1, -5], [2, -5], [5, -3]]) b.rect(x + dx, 286 + dy, 2, 2, PALE[2]); b.style(ST.solid); } });
    b.rect(392, 276, 2, 44, R_DARK[4]); b.rect(378, 272, 30, 12, ASH[1]); b.rect(382, 276, 18, 1, R_DARK[1]); b.rect(382, 279, 12, 1, R_DARK[1]); void DOG; void OCHRE;
  },
};

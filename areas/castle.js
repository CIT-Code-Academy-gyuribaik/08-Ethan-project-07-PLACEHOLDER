// @ts-check
// THE CASTLE. Only players may go in. He flies over the wall on a flower, sneaks past the guards (they sleep when he plays the flute),
// meets a king who thinks he is a player, crosses the burning towers, fights the dragon, and leaves on its back.
import { createDragon, drawDragon } from '../boss2.js';
import { ST, hash, GOLD, OCHRE, STEEL, SCARF, R_DARK, WHITE, INK, PEOPLE, ASH } from '../kit.js';
const ME = 'YOU', KING = 3330, R0 = 3700, R1 = 4660, A0 = 4860, A1 = 5420, ROOF = 240, FLY = 5500, END = 9420, SEE = 112, SONG = 4;
/** [from, to, speed, his ground] */
const GUARDS = [[940, 1170, 50, 320], [1330, 1600, 58, 320], [1900, 2110, 56, 320], [2130, 2380, 66, 320], [2480, 2860, 74, 320]];
/** behind these nobody sees him while he stands still */ const HIDE = [900, 1230, 1290, 1630, 1850, 2120, 2420, 2890];
/** @type {any} */
export default {
  keep: ['king'], id: 'castle', width: 9600, start: 60, exit: 9540, next: 'road', music: 'castle', lanterns: true, free: [5480],
  zones: { road: { tone: '#54483c', top: 'grass', pattern: 'courses', cell: [30, 10] }, wall: { tone: '#6a6078', top: 'edge', pattern: 'courses', cell: [28, 12] }, hall: { tone: '#54485c', top: 'rug', pattern: 'courses', cell: [34, 14] } },
  tones: { grass: '#7c8048', edge: '#a89cb0', rug: '#a04048', leaf: '#6a7048', leaf2: '#8a7448' },
  ground: [[0, 708, 320, 'road'], [708, 790, 224, 'wall'], [790, 1440, 320, 'hall'], [1440, 1500, 296, 'hall'], [1500, 1700, 320, 'hall'], [1700, 1840, 288, 'hall'], [1840, 2880, 320, 'hall'], [2880, 3620, 320, 'hall'],
    [3620, 3720, 288, 'wall'], [3764, 3870, 256, 'wall'], [3920, 4030, 224, 'wall'], [4086, 4180, 248, 'wall'], [4228, 4330, 224, 'wall'], [4620, 5560, ROOF, 'wall']],
  ledges: [[1040, 1110, 280, 'wall'], [2560, 2640, 280, 'wall']], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], springs: [], thorns: [[1758, 1782, 288], [190, 216, 320], [430, 460, 320], [2760, 2786, 320], [3140, 3166, 320], [3540, 3566, 320]],
  flowers: [[656, 272, 130, -400], [1076, 236, 60, -390, 1], [4420, 170, 200, -270], [4560, 160, 110, -200]],
  high: [[1104, 146]], checks: [850, 1660, 2930, 3680, 4700, 5480], gears: [],
  fires: [[749, 180], [1470, 256], [2600, 252], [3500, 270], [4208, 180]],
  light: { key: { azimuth: 50, elevation: 34, color: '#ffc0a0', intensity: .72 }, fill: { near: .42, far: .52 }, haze: { color: '#a06878', from: .14, to: .46 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#b07880');
    b.add('sun', 'far', { box: [.5, .42, .0295, .19], kind: 'ellipse' }, '#ffc090', { role: 'light', emis: 54 });
    b.add('hills', 'far', b.FO([[0, .64], [.12, .5], [.24, .62], [.4, .46], [.55, .62], [.7, .5], [.85, .62], [1, .52], [1, 1], [0, 1]]), '#80587c', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('town', 'mid', b.FO([[0, .8], [.06, .8], [.06, .7], [.1, .7], [.1, .8], [.2, .78], [.2, .64], [.23, .58], [.26, .64], [.26, .8], [.42, .8], [.42, .68], [.5, .68], [.5, .78], [.66, .78], [.66, .62], [.69, .55], [.72, .62], [.72, .8], [.88, .8], [.88, .7], [1, .7], [1, 1], [0, 1]]), '#5c4468', { form: 'relief', pattern: { kind: 'courses', cell: .03 } });
    // the halls: a back wall with windows, red cloth between them
    b.add('back', 'play', b.B(790, 96, 2830, 224), '#4c4058', { pattern: { kind: 'courses', cell: .03 }, form: 'relief' }); b.add('eave', 'play', b.B(780, 84, 2850, 14), '#6a6078', { pattern: { kind: 'courses', cell: .02 } });
    for (let x = 830; x < 3600; x += 130) { if (Math.abs(x - KING) < 100) continue; b.add('pane', 'play', b.B(x, 136, 30, 62), '#ffb888', { role: 'light', emis: 60 }); b.add('bar', 'play', b.B(x + 14, 136, 3, 62), '#3a3048'); b.add('bar', 'play', b.B(x, 164, 30, 3), '#3a3048'); if (((x - 830) / 130) % 3 === 1) continue; b.add('cloth', 'play', b.O([[x + 60, 112], [x + 92, 112], [x + 92, 206], [x + 76, 222], [x + 60, 206]]), '#8a3440', { form: { kind: 'round', of: 'cylinder' } }); b.add('stripe', 'play', b.B(x + 73, 112, 6, 92), '#c89048'); }
    for (const x of HIDE) { b.add('cask', 'play', b.O([[x - 16, 286], [x + 16, 286], [x + 19, 303], [x + 16, 320], [x - 16, 320], [x - 19, 303]]), '#7a5434', { form: { kind: 'round', of: 'cylinder' }, pattern: { kind: 'boards', along: 'v', cell: .01 } }); b.add('hoop', 'play', b.B(x - 18, 293, 36, 3), '#4a4658'); b.add('hoop', 'play', b.B(x - 18, 311, 36, 3), '#4a4658'); }
    // the throne
    b.add('dais', 'play', b.B(KING - 60, 308, 120, 12), '#8a3440'); b.add('throne', 'play', b.O([[KING + 12, 308], [KING + 12, 236], [KING + 27, 222], [KING + 42, 236], [KING + 42, 308]]), '#c89048', { pattern: { kind: 'boards', cell: .014 } }); b.add('seat', 'play', b.B(KING + 17, 246, 20, 40), '#8a3440');
    for (const [x, y, w, t] of [[640 + 68, 224, 82, 1], [3620, 288, 100, 0], [3764, 256, 106, 1], [3920, 224, 110, 0], [4086, 248, 94, 1], [4228, 224, 102, 0], [4620, ROOF, 940, 0]]) { for (let q = x + 2; q < x + w - 8; q += 22) b.add('merlon', 'play', b.B(q, y - 9, 12, 9), '#6a6078', { pattern: { kind: 'courses', cell: .012 } }); if (t) { b.add('slit', 'play', b.B(x + w / 2 - 4, y + 30, 8, 26), '#ffb888', { role: 'light', emis: 60 }); } }
    for (const [x, w] of [[300, 60], [480, 50]]) b.tree(x, 320, 110, w * .7, { bark: '#4a3438' });
    for (const [x, y] of [[560, 320], [870, 320], [1500, 320], [2010, 320], [2460, 320], [2980, 320], [3560, 320], [3700, 288], [4640, ROOF], [5540, ROOF]]) { b.add('post', 'play', b.B(x, y - 60, 4, 60), '#3a3040'); b.lamp(x + 2, y - 64, '#ffb468', .28); }
  },
  folk: [{ who: 'guard', name: 'GATE GUARD', x: 600, say: [[['GATE GUARD', 'Halt! Only players may go in!'], [ME, 'I am... a player.'], ['GATE GUARD', 'Players have a sword. You have a scarf.']]] }],
  story: [
    { x: 80, lines: [['SIGN', 'THE CASTLE. Dragon on the roof. Players wanted!']] },
    { x: 330, lines: [[ME, 'A real castle.']] },
    { x: 620, hint: 'That flower is big enough to throw you over the wall. Q!' },
    { x: 800, hint: 'Guards! Stand still behind a barrel, or play your flute (Q) and they fall asleep!' },
    { x: 3640, hint: 'The dragon! Get away from the red marks!' },
    { x: 4250, hint: 'Flowers! Q, and Q again in the air!' },
  ],
  /** @param {any} sim */
  init(sim) {
    sim.v = { king: false, guards: GUARDS.map(([a, z, v], i) => ({ x: (a + z) / 2, d: i % 2 ? 1 : -1, v, nap: 0, see: 0, rest: 0 })), hid: false, sang: 0, next: 1.6, /** @type {any[]} */ rain: [], last: 0, fly: false, vy: 0, /** @type {any[]} */ foes: [], gap: 2, n: 0, bye: false, life: 3 };
    sim.v.ouch = (/** @type {string} */ why) => { const s = sim.v; if (sim.safe > 0) return; if (s.life > 1) { s.life--; sim.safe = 1.5; sim.sound('hurt'); sim.cam.addTrauma(.5); } else sim.die(why); };
    sim.v.calm = () => { const s = sim.v; for (const g of s.guards) { g.see = 0; g.nap = 0; } s.rain = []; s.foes = []; s.gap = 2.2; s.n = 0; s.fly = false; s.vy = 0; s.life = 3; s.next = 1.6; sim.look.on = false; };
    for (const x of [4930, 5270]) sim.world.addSolid(x, ROOF - 36, 80, 6, { oneWay: true });
    sim.objective = ''; sim.uses = [0, 1].map((i) => ({ x: [4970, 5310][i], y: ROOF - 36, r: 17, label: 'shoot!', on: () => sim.boss.on && sim.boss.load[i] <= 0, act: () => { sim.boss.shoot(i); } }));
    sim.boss = createDragon(sim, { x0: A0, x1: A1, floor: ROOF, hp: 5, towers: [4970, 5310], onWin: () => {
      sim.talk([['THE DRAGON', 'Wait! You are not a player!'], ['THE DRAGON', 'Players hit me every day. Nobody ever talks.'], [ME, 'What is your name?'], ['THE DRAGON', '...Nobody wrote one.'], [ME, 'Me too.'], ['THE DRAGON', 'Hm. Get on, little one.']]);
      sim.after = () => { sim.save(5480); sim.music.mode('sky'); sim.objective = 'Get on the dragon.'; }; } });
  },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > 5440) { sim.boss.won = sim.boss.met = true; sim.v.king = true; } if (x > KING + 40) sim.v.king = true; },
  goal: (/** @type {any} */ sim) => sim.boss.won ? FLY + 20 : 5540,
  /** @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    const s = sim.v, m = sim.moves, set = (/** @type {number} */ go, j = false, up = 0) => { p.set('right', go > 0); p.set('left', go < 0); p.set('jump', j); p.set('up', up < 0); p.set('down', up > 0); p.update(); return true; };
    if (s.fly) {                                                                        // looks a second and a half ahead on seven heights
      let best = 1e9, want = A.y; const v = s.fx > 6900 ? 158 : 138; for (let y = 64; y <= 294; y += 23) { let c = Math.abs(y - A.y) * .05 + Math.abs(y - 180) * .02; for (let T = .05; T < 1.6; T += .08) { const hy = A.y + Math.sign(y - A.y) * Math.min(Math.abs(y - A.y), T * 138), hx = A.x + v * T; for (const q of s.foes) { if (q.k === 'crow') { const qy = q.y + Math.sin((sim.t + T) * 2.4 + q.w) * 12; if (Math.abs(q.x - q.v * T - hx - 6) < 28 && qy > hy - 34 && qy < hy + 27) c += 100 * (1.8 - T); } else if (Math.abs(q.x - hx) < 54 && ((hy > q.y - 50 && hy - 20 < q.y + 24) || (Math.abs(q.x - hx) < 24 && hy > q.y && (q.t + T) % 2.2 > 1.35))) c += 100 * (1.8 - T); } } if (c < best) { best = c; want = y; } }
      const d = want - A.y; return set(0, false, Math.abs(d) > 6 ? Math.sign(d) : 0); }
    if (A.x > 4290 && A.x < 4618) { if (m.pull < 0 && m.near() >= 0 && (A.grounded ? A.x > 4312 : m.flung < 3)) m.play(); return set(1); }
    if (A.x > 800 && A.x < 2900 && A.grounded) for (const g of s.guards) { const d = g.x - A.x; if (d > -30 && d < 150 && g.nap < 1.2 && sim.tune <= 0) { m.play(); return set(0); } }
    return false;
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v, B = sim.boss; if (sim.tick - s.last > 2 && s.last) s.calm(); s.last = sim.tick;
    // the guards walk, look, and fall asleep to music
    if (sim.tune > .9 && s.sang <= 0) { s.sang = 1; for (const g of s.guards) if (Math.abs(g.x - A.x) < 170 && Math.abs(A.y - 320) < 60) { g.nap = SONG; g.see = 0; } } s.sang = Math.max(0, s.sang - dt);
    s.hid = A.grounded && Math.abs(A.vx) < 12 && HIDE.some((x) => Math.abs(x - A.x) < 18) && A.y > 300;
    if (!sim.frozen) s.guards.forEach((/** @type {any} */ g, /** @type {number} */ i) => {
      const [a, z, , y] = GUARDS[i]; g.w = false; if (g.nap > 0) { g.nap -= dt; return; } const d = (A.x - g.x) * g.d, sees = !s.hid && d > -6 && d < SEE && Math.abs(A.y - y) < 34 && sim.dead <= 0 && sim.safe <= 0;
      if (sees) { if (g.see === 0) sim.sound('error', { gain: .5 }); g.see += dt; if (g.see > .3) { g.see = 0; sim.tell(['GUARD', ['HEY! That is not a player!', 'Back to your spot, NPC!', 'STOP! Where is your sword?'][RUNS++ % 3]]); sim.die('found'); } return; } g.see = Math.max(0, g.see - dt);
      if (g.rest > 0) { g.rest -= dt; return; } g.w = true; g.x += g.d * g.v * dt; if (g.x > z || g.x < a) { g.x = Math.max(a, Math.min(z, g.x)); g.d = -g.d; g.rest = .7; } });
    // the king
    if (!s.king && A.x > KING - 80 && A.x < KING + 100 && A.grounded && !sim.frozen && sim.dead <= 0) { s.king = true; sim.scene([{ walk: KING - 46 }, { say: [['KING', 'Ah! Player number four thousand and twelve!'], [ME, 'I am not...'], ['KING', 'There is a dragon on my roof. Slay it!'], ['KING', 'The other players all did. It keeps coming back.'], [ME, 'And nobody asked why?'], ['KING', 'There is a dragon on my roof. Slay it!']] }], () => { sim.objective = 'Go up to the roof.'; }); }
    // fire on the towers
    if (A.x > R0 && A.x < R1 && !sim.frozen) { if ((s.next -= dt) <= 0) { s.next = .95; const x = A.x + A.vx * .7; s.rain.push({ x, y: sim.floorAt(x) === 320 ? A.y : sim.floorAt(x), t: .85, burn: 0 }); sim.sound('ignite', { pitch: 1.2 }); } }
    for (const q of s.rain) { if (q.t > 0) { if ((q.t -= dt) <= 0) { q.burn = .5; sim.sound('hit', { pitch: .7 }); sim.cam.addTrauma(.2); } } else q.burn -= dt; if (q.burn > .1 && Math.abs(q.x - A.x) < 13 && A.y > q.y - 50) sim.die('fire'); } s.rain = s.rain.filter((/** @type {any} */ q) => q.t > 0 || q.burn > 0);
    if (A.x > A0 + 30 && A.x < A1 && !B.on && !B.won && sim.hold <= 0 && sim.dead <= 0 && A.grounded) { sim.objective = '';
      if (!B.met) { B.met = true; B.x = A1 - 60; B.y = 60; sim.music.hush(); sim.scene([{ walk: A0 + 110 }, { cam: A1 - 200, t: 1.6 }, { wait: .4 }, { say: [['THE DRAGON', 'RAAAR. Come and fall, brave player.'], [ME, 'I really only want to pass.'], ['THE DRAGON', 'RAAAR. Come and fall, brave player.']] }, { cam: 'hero', t: 1 }], () => { B.start(); sim.hint('When it lands, run to the OTHER tower and press E to shoot!'); }); } else B.start(); }
    // on its back
    if (B.won && !s.fly && A.x > FLY - 20 && sim.dead <= 0 && sim.hold <= 0 && !sim.cine) { s.fly = true; sim.objective = ''; sim.music.mode('sky'); sim.sound('whoosh', { pitch: .5 }); s.fx = A.x; s.fy = A.y - 20; sim.hint('UP and DOWN to fly. Watch out for crows and storms!'); }
    if (s.fly && !sim.leaving && sim.dead <= 0) {
      const I = sim.demo ? sim.pilot.input : sim.app.input, frozen = sim.frozen, up = !frozen && (I.down('up') || I.down('jump')), dn = !frozen && I.down('down'); s.vy += (((dn ? 1 : 0) - (up ? 1 : 0)) * 150 - s.vy) * Math.min(1, dt * 8); s.fy = Math.max(56, Math.min(s.fx < 5640 ? ROOF - 20 : 300, s.fy + s.vy * dt)); if (!frozen) s.fx += (s.fx > 6900 ? 158 : 138) * dt; sim.place(s.fx, s.fy, true); sim.ctl.vy = 0; sim.look.on = true; sim.look.x = s.fx + 170; sim.look.y = 180;
      if (!frozen) {
        if (s.fx < END - 500 && (s.gap -= dt) <= 0) { const k = s.n++, far = s.fx + 560; s.gap = Math.max(.62, 1.25 - k * .02); if (k % 5 === 4) s.foes.push({ k: 'bolt', x: far - 60, y: 120 + hash(k, 3) * 60, t: 0 }); else { const y = k % 3 === 0 ? s.fy : 70 + hash(k, 5) * 220; s.foes.push({ k: 'crow', x: far, y, v: 90 + hash(k, 2) * 60, w: hash(k, 7) * 6 }); if (k > 9 && k % 2) s.foes.push({ k: 'crow', x: far + 40, y: y > 180 ? y - 90 : y + 90, v: 100, w: 2 }); } }
        for (const q of s.foes) { if (q.k === 'crow') { q.x -= q.v * dt; q.yy = q.y + Math.sin(sim.t * 2.4 + q.w) * 12; if (Math.abs(q.x - s.fx - 6) < 22 && q.yy > s.fy - 26 && q.yy < s.fy + 20) s.ouch('crow'); } else { q.t += dt; const z = q.t % 2.2; q.on = z > 1.5 && z < 2; if (z > 1.5 && z - dt <= 1.5 && Math.abs(q.x - s.fx) < 500) sim.sound('explosion', { pitch: 1.5, gain: .5 }); if (Math.abs(q.x - s.fx) < 46 && s.fy > q.y - 44 && s.fy - 20 < q.y + 18 || (q.on && Math.abs(q.x - s.fx) < 18 && s.fy > q.y)) s.ouch('storm'); } } s.foes = s.foes.filter((/** @type {any} */ q) => q.x > s.fx - 220); }
      if (s.fx > END && !s.bye) { s.bye = true; sim.scene([{ say: [['THE DRAGON', 'I must stop here. After this, nobody drew any sky for me.'], [ME, 'Will you be okay?'], ['THE DRAGON', 'Tomorrow a player comes. But today I flew.']] }], () => { sim.look.on = true; sim.leave(); }); }
    }
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r, /** @type {any} */ A) {
    const b = r.batch, t = sim.t, s = sim.v, X = sim.cam.x, f = Math.floor(sim.tick / 4), on = (/** @type {number} */ x, m = 60) => x > X - m && x < X + 640 + m;
    // the two wooden towers
    for (const x of [4930, 5270]) if (on(x, 100)) { b.style(ST.solid); for (const q of [6, 70]) { b.rect(x + q, ROOF - 30, 5, 30, R_DARK[3]); b.rect(x + q, ROOF - 30, 1, 30, R_DARK[4]); } for (let i = 0; i < 5; i++) { b.rect(x + 11 + i * 12, ROOF - 27 + i * 5, 12, 3, R_DARK[3]); b.rect(x + 59 - i * 12, ROOF - 27 + i * 5, 12, 3, R_DARK[3]); } b.rect(x, ROOF - 36, 80, 6, OCHRE[1]); b.rect(x, ROOF - 36, 80, 2, OCHRE[3]); for (let i = 10; i < 80; i += 12) b.rect(x + i, ROOF - 34, 1, 4, OCHRE[0]); }
    if (on(KING, 100)) { const R = PEOPLE.king, p = R.pose; p.legs = 'stand'; p.turn = -1; p.hands.fill(NaN); p.breath = Math.sin(t * 1.6) > .3 ? 1 : 0; R.build(); R.draw(r, KING, 308); b.style(ST.prop); b.rect(KING - 6, 278, 12, 3, GOLD); for (const q of [-6, -1, 4]) b.rect(KING + q, 274, 2, 4, GOLD); }
    s.guards.forEach((/** @type {any} */ g, /** @type {number} */ i) => { if (!on(g.x)) return; const R = PEOPLE.guard, p = R.pose, x = Math.round(g.x), y = GUARDS[i][3], nap = g.nap > 0; p.hands.fill(NaN); p.legs = g.w ? 'walk' : 'stand'; p.stride = (g.x / 30) % 1; p.turn = g.d; p.blink = nap ? 1 : 0; p.breath = Math.sin(t * 1.8 + i) > .4 ? 1 : 0; R.build(); R.draw(r, x, y); b.style(ST.prop); b.rect(x + g.d * 11, y - 40, 2, 40, OCHRE[1]); b.rect(x + g.d * 11 - 1, y - 46, 4, 7, STEEL[3]);
      if (nap) { const k = Math.floor(t * 2) % 3; for (let j = 0; j <= k; j++) sim.marks.push(['z', x + 6 + j * 7 - X, y - 46 - j * 8, undefined, WHITE]); } else if (g.see > 0) { b.style(ST.glow); b.rect(x - 1, y - 48, 4, 9, SCARF[2]); b.rect(x - 1, y - 37, 4, 3, SCARF[2]); } });
    for (const q of s.rain) { const x = Math.round(q.x), y = Math.round(q.y); b.style(ST.glow); if (q.t > 0) { const u = 1 - q.t / .95; if (f % 2) b.rect(x - 13, y - 2, 26, 2, SCARF[2]); b.circle(x + Math.round((1 - u) * 160), Math.round(-20 + (y + 20) * u), 6, SCARF[2]); b.circle(x + Math.round((1 - u) * 160), Math.round(-20 + (y + 20) * u), 3, GOLD); } else for (const k of [-9, 0, 9]) { const h = Math.round(44 * (.6 + hash(f, k + 20) * .4)); b.rect(x + k - 4, y - h, 9, h, SCARF[1]); b.rect(x + k - 2, y - Math.round(h * .7), 6, Math.round(h * .7), SCARF[2]); b.rect(x + k - 1, y - Math.round(h * .4), 4, Math.round(h * .4), GOLD); } r.addLight({ x, y: y - 20, color: [1, .45, .12], intensity: .4, radius: 80, kind: 'point', soft: true }); }
    if (A.x > R0 - 100 && A.x < R1 + 60 && !sim.boss.on) { const u = (t % 5) / 5, x = X + 760 - u * 900; drawDragon(b, x, 56 + Math.sin(t * 2) * 8, -1, t, { open: .6 }); }
    // the friend
    if (sim.boss.won) { if (s.fly) drawDragon(b, A.x - 6, A.y + 2, 1, t, {}); else if (A.x > A0 - 400) drawDragon(b, FLY + 18, ROOF - 30, 1, t, { sit: true }); }
    if (A.x > 5200) { b.style(ST.back); for (let i = 0; i < 16; i++) { const p = .5 + hash(i, 2) * .6, x = X + ((i * 157 - X * p) % 800 + 800) % 800 - 80, y = 30 + hash(i, 3) * 310, w = 40 + hash(i, 4) * 50; if (X + 640 < 5560 && x < 5560) continue; for (let j = 0; j < 4; j++) b.rect(Math.round(x + j * 6 + (j === 3 ? 8 : 0)), Math.round(y - j * 4), Math.round(w - j * 12), 4, j > 1 ? 0xffe6b0 : 0xf0a8b0); } }
    if (X + 640 > 5580) { b.style(ST.back); for (let k = 0; k < 3; k++) for (let i = 0; i < 22; i++) { const x = Math.max(5590, X - 40) + ((i * 34 - X * (.6 + k * .25)) % 748 + 748) % 748 - (X > 5630 ? 20 : 0); b.circle(Math.round(x), 352 + k * 9 + Math.round(Math.sin(i * 2.1 + k) * 5), 20 + (i * 7) % 9, [0xb85c78, 0xf0a8b0, 0xffe6b0][k]); } }
    for (const q of s.foes) { const x = Math.round(q.x); if (q.k === 'crow') { const y = Math.round(q.yy ?? q.y), w = Math.floor(t * 8 + q.w) % 2; b.style(ST.prop); b.rect(x - 7, y - 3, 15, 6, INK); b.rect(x - 11, y - 5, 6, 6, INK); b.rect(x - 16, y - 3, 5, 2, GOLD); b.rect(x - 9, y - 4, 2, 2, WHITE); for (let j = 0; j < 5; j++) b.rect(x - 2 + j * 2, w ? y - 4 - j * 2 : y + 2 + j * 2, 6, 3, R_DARK[2]); } else { const y = Math.round(q.y); b.style(ST.prop); for (const [dx, dy, R] of [[-24, 4, 14], [-8, -4, 19], [12, -2, 17], [28, 5, 12]]) { b.circle(x + dx, y + dy, R, R_DARK[3]); b.circle(x + dx - 2, y + dy - 4, R - 4, STEEL[0]); } b.style(ST.glow); const z = q.t % 2.2; if (q.on) { let lx = x; for (let j = y + 14; j < 360; j += 14) { const nx = x + Math.round((hash(j, f) - .5) * 22); b.rect(Math.min(lx, nx), j, Math.abs(nx - lx) + 4, 4, GOLD); b.rect(nx, j, 4, 14, WHITE); lx = nx; } r.addLight({ x, y: y + 60, color: [1, .9, .5], intensity: .8, radius: 160, kind: 'point', soft: true }); } else if (z > .9 && f % 2) for (let j = y + 20; j < 360; j += 20) b.rect(x, j, 3, 6, GOLD); } }
    void ASH;
  },
  /** @param {any} sim @param {any} ui */ ui(sim, ui) { if (!sim.v.fly || sim.cine) return; for (let i = 0; i < 3; i++) { const x = 12 + i * 24, c = i < sim.v.life ? 0xff5a6a : R_DARK[3]; ui.rect(x, 12, 20, 18, INK, 1); ui.rect(x + 2, 15, 7, 6, c, 1); ui.rect(x + 11, 15, 7, 6, c, 1); ui.rect(x + 3, 19, 14, 4, c, 1); ui.rect(x + 6, 23, 8, 3, c, 1); } },
  /** the guards' eyes @param {any} sim @param {any} r */
  fx(sim, r) { const X = sim.cam.x; sim.v.guards.forEach((/** @type {any} */ g, /** @type {number} */ i) => { if (g.nap > 0 || g.x < X - 120 || g.x > X + 760) return; const y = GUARDS[i][3]; r.fx.poly([g.x + g.d * 6, y - 24, g.x + g.d * SEE, y - 36, g.x + g.d * SEE, y - 1, g.x + g.d * 6, y - 16], g.see > 0 ? 0xff5a3c : 0xfff2a0, g.see > 0 ? .42 : .2, 4); }); if (sim.v.hid) sim.marks.push(['hidden', sim.ctl.anim.x - 18 - X, sim.ctl.anim.y - 44, undefined, 0xb0f0dc]); },
};
let RUNS = 0;

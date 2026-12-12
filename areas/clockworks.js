// @ts-check
// THE CLOCKWORKS. Under the road: the machine that turns the village. At its heart, an archive with his file.
// This is where he learns what he is, and where the developer gets a name and a cursor.
import { shapeEllipse, shapeFn, shapeRect, formBevel, formFlat, patternOf, paintSurface } from '../engine/pixelcore.js';
import { ST, PALE, R_DARK, TAU, hash, CYAN, WHITE, GOLD, MAG } from '../kit.js';
const C = (/** @type {number} */ u) => 1864 + u, AR = (/** @type {number} */ u) => 3784 + u, E = (/** @type {number} */ u) => 4744 + u;
const ME = 'YOU', FILE = AR(660);
/** @type {any} */
export default {
  id: 'clockworks', arrive: 'fall', width: 7040, start: 150, exit: E(2240), next: 'unfinished', music: 'clock', broken: true, specks: true,
  zones: { iron: { tone: '#463a3e', top: 'copper', pattern: 'courses', cell: [52, 10] } },
  tones: { copper: '#8a5a3c', beam: '#3e2a28', iron: '#463a3e' },
  ground: [[0, 1024, 320, 'iron'], [1080, 1480, 320, 'iron'], [1544, C(200), 320, 'iron'], [C(344), C(376), 320, 'iron'], [C(520), C(760), 320, 'iron'], [C(760), C(904), 224, 'iron'], [C(1040), C(1240), 224, 'iron'], [C(1240), C(1496), 320, 'iron'], [C(1560), AR(0), 320, 'iron'],
    [AR(0), E(304), 320, 'iron'], [E(360), E(608), 320, 'iron'], [E(608), E(848), 224, 'iron'], [E(992), E(1296), 224, 'iron'], [E(1296), E(1640), 320, 'iron'], [E(1696), E(2296), 320, 'iron']],
  ledges: [[688, 864, 232, 'iron'], [1240, 1360, 296, 'iron'], [C(640), C(760), 224, 'iron'], [C(1320), C(1400), 272, 'iron'], [E(112), E(192), 272, 'iron'], [E(512), E(608), 224, 'iron'], [E(1400), E(1480), 272, 'iron']],
  ladders: [[704, 232, 320], [C(696), 224, 320], [E(552), 224, 320]],
  rides: [{ path: [[C(202), 320], [C(302), 320]], w: 40 }, { path: [[C(378), 320], [C(478), 320]], w: 40 }, { path: [[C(906), 224], [C(998), 224]], w: 40 }, { path: [[E(850), 224], [E(950), 224]], w: 40 }],
  pistons: [[C(1096), 224, 0], [C(1176), 224, .5], [C(1700), 320, .2], [C(1780), 320, .65], [E(1080), 224, 0], [E(1150), 224, .33], [E(1220), 224, .66], [E(1860), 320, .1], [E(1940), 320, .6]],
  glitches: [[1180, 1232, 320], [1262, 1346, 296], [1640, 1740, 320], [C(570), C(650), 320], [C(1270), C(1400), 320], [E(400), E(500), 320], [E(1330), E(1440), 320], [E(1500), E(1600), 320]],
  blinks: [], thorns: [],
  memories: [[780, 206], [1052, 262], [1300, 258], [C(280), 272], [C(820), 190], [C(1360), 244], [E(152), 246], [E(720), 190], [E(1440), 246], [E(1668), 262]],
  checks: [900, 1100, 1560, C(40), C(540), C(780), C(1060), C(1570), AR(60), AR(760), E(380), E(640), E(1010), E(1320), E(1720), E(2020)],
  // where the developer's box hunts: never where the machine makes him wait
  boxes: { tele: 1.15, cool: 2.4, zones: [[E(20), E(520)], [E(1310), E(1780)], [E(2000), E(2240)]], from: FILE + 10 },
  light: { key: { azimuth: 125, elevation: 48, color: '#d89a88', intensity: .5 }, fill: { near: .35, far: .46 }, haze: { color: '#4a3a56', from: .15, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#4a4468');
    b.add('towers', 'far', b.FO([[0, .5], [.05, .5], [.05, .3], [.075, .2], [.1, .3], [.1, .55], [.17, .55], [.17, .38], [.2, .38], [.2, .6], [.27, .6], [.27, .26], [.3, .14], [.33, .26], [.33, .58], [.42, .58], [.42, .4], [.48, .4], [.48, .62], [.6, .62], [.6, .45], [.68, .45], [.68, .6], [.8, .6], [.8, .3], [.84, .3], [.84, .56], [1, .56], [1, 1], [0, 1]]), '#453f60', { form: 'relief', pattern: { kind: 'courses', cell: .03 } });
    b.add('works', 'mid', b.FO([[0, .74], [.1, .7], [.1, .78], [.22, .78], [.22, .68], [.34, .68], [.34, .76], [.5, .76], [.5, .7], [.64, .7], [.64, .78], [1, .78], [1, 1], [0, 1]]), '#3a3048', { form: 'relief', pattern: { kind: 'boards', cell: .05 } });
    b.hall(0, 7040, [[34, 214, 66], [640, 800, 60], [1180, 1390, 50], [1660, 1800, 80], [C(230), C(500), 44], [C(930), C(1030), 60], [C(1420), C(1600), 60], [E(60), E(260), 56], [E(640), E(800), 40], [E(1300), E(1520), 50], [E(2060), E(2180), 70]],
      { tone: '#56403e', pattern: { kind: 'courses', cell: .036 }, form: 'relief', sill: '#8a5a3c' });
    for (const [x, w] of [[0, 1060], [1080, 2700], [AR(0), 960], [E(0), 2290]]) b.add('beam', 'play', b.B(x, 28, w, 12), '#3e2a28', { pattern: { kind: 'boards', cell: .03 } });
    for (const x of [232, 596, 880, 1130, 1440, 1620, C(190), C(540), C(880), C(1240), C(1640), AR(20), AR(260), AR(500), AR(820), E(330), E(580), E(860), E(1270), E(1660), E(2020)]) b.add('post', 'play', b.B(x, 40, 14, 280), '#3e2a28', { pattern: { kind: 'boards', cell: .02 } });
    for (const [x, y] of [[272, 290], [566, 296], [92, 222], [830, 214], [1000, 296], [1160, 292], [1420, 220], [1600, 290], [1830, 296], [C(120), 292], [C(600), 290], [C(740), 196], [C(860), 196], [C(1136), 160], [C(1300), 290], [C(1460), 240], [C(1640), 292], [C(1870), 292],
      [AR(140), 286], [AR(380), 286], [AR(600), 262], [AR(730), 262], [AR(900), 286], [E(290), 290], [E(440), 290], [E(700), 190], [E(820), 190], [E(1040), 190], [E(1260), 190], [E(1360), 290], [E(1620), 290], [E(1800), 290], [E(2000), 290], [E(2200), 290]]) b.lamp(x, y);
    const near = (/** @type {string} */ id, /** @type {number[][]} */ o) => b.add(id, 'fore', b.FO(o), '#1a1216', { pattern: { kind: 'boards', cell: .03 } });
    near('n0', [[0, 0], [.1, 0], [.1, .045], [.066, .05], [.03, .075], [.014, .1], [.0035, .2], [.002, .3], [.002, 1], [0, 1]]); near('n1', [[.1, 0], [.28, 0], [.28, .04], [.214, .05], [.209, .13], [.2, .13], [.196, .05], [.1, .045]]);
    near('n2', [[.28, 0], [.58, 0], [.58, .03], [.47, .05], [.462, .15], [.452, .15], [.447, .05], [.36, .04], [.354, .1], [.346, .1], [.34, .04], [.28, .04]]); near('n3', [[.58, 0], [1, 0], [1, .05], [.9, .05], [.894, .14], [.884, .14], [.88, .05], [.76, .03], [.7, .05], [.694, .12], [.686, .12], [.682, .05], [.58, .03]]);
  },
  // x, y, radius, teeth, spokes, ramp, z, steps a minute
  gears: [[330, 150, 70, 40, 6, 'dark', .49, 1.5], [436, 186, 46, 26, 5, 'beam', .48, -2.31], [500, 136, 34, 20, 4, 'copper', .47, 3], [396, 262, 26, 16, 4, 'copper', .465, -4.5], [950, 170, 58, 34, 6, 'dark', .49, -1.8], [1016, 226, 28, 16, 4, 'copper', .47, 3.8],
    [1520, 160, 78, 44, 7, 'dark', .49, 1.2], [1508, 262, 30, 17, 4, 'copper', .47, -3.1], [1590, 92, 30, 17, 4, 'beam', .48, -3.1], [C(90), 150, 66, 38, 6, 'dark', .49, -1.5], [C(166), 206, 30, 17, 4, 'copper', .47, 3], [C(640), 130, 74, 42, 7, 'dark', .49, 1.5], [C(732), 92, 26, 15, 4, 'copper', .47, -4.5], [C(800), 130, 46, 26, 5, 'beam', .48, 2.5],
    [C(1136), 118, 62, 36, 6, 'dark', .49, -1.5], [C(1330), 150, 80, 46, 8, 'beam', .49, 1.2], [C(1380), 222, 28, 16, 4, 'copper', .47, -3.75], [C(1740), 150, 84, 48, 8, 'dark', .49, 1.2], [C(1650), 200, 32, 18, 4, 'copper', .47, -3], [C(1850), 110, 44, 25, 5, 'beam', .48, -2.5],
    [E(470), 140, 70, 40, 6, 'dark', .49, 1.5], [E(550), 100, 28, 16, 4, 'copper', .47, -3.75], [E(930), 130, 50, 28, 5, 'beam', .48, -2.5], [E(1150), 110, 60, 34, 6, 'dark', .49, 1.5], [E(1590), 150, 58, 34, 6, 'dark', .49, -1.5], [E(1900), 140, 84, 48, 8, 'dark', .49, 1.2], [E(1800), 210, 32, 18, 4, 'copper', .47, -3]],
  /** @param {any} P @param {any} h */
  art(P, h) {
    const beam = h.ramp('beam'), iron = h.ramp('iron'), copper = h.ramp('copper');
    const dial = (/** @type {number} */ cx, /** @type {number} */ cy, /** @type {number} */ R) => {      // the mark that floats over a villager's head, as a machine part
      const k = R / 74;
      paintSurface(P, shapeEllipse(cx, cy, R + 10, R + 10), formBevel(shapeEllipse(cx, cy, R + 10, R + 10), { width: 4 }), { ramp: beam, body: 2, occ: 0 }, { z: .53 });
      paintSurface(P, shapeEllipse(cx, cy, R, R), formFlat(), { ramp: PALE, body: 2, pattern: patternOf('streaks', { cell: 4, seed: 3 }), occ: 0 }, { z: .51 });
      paintSurface(P, shapeFn(cx - R, cy - R, 2 * R + 1, 2 * R + 1, (/** @type {number} */ x, /** @type {number} */ y) => {
        const dx = (x - cx) / k, dy = (y - cy) / k, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / TAU + 1) % 1;
        if ((d > 55 && d < 58) || (d > 70 && d < 74) || (d > 58 && d < 70 && Math.abs((a * 12) % 1 - .5) < .05)) return 1;
        return (dy > -44 && dy < 14 && Math.abs(dx) < 12 - (dy + 42) * .1) || (dy > 22 && dy < 40 && Math.hypot(dx, dy - 31) < 9) ? 1 : 0; }), formFlat(), { ramp: beam, body: 1, occ: 0 }, { z: .5 });
    };
    dial(436, 146, 74);
    // the archive: drawers from floor to beam, one for everybody
    for (let x = AR(48), c = 0; x < AR(940); x += 46, c++) {
      if ((x > AR(560) && x < AR(770))) continue;
      for (let y = 78, r = 0; y < 300; y += 24, r++) {
        const q = hash(c, r); paintSurface(P, shapeRect(x, y, 42, 22), formBevel(shapeRect(x, y, 42, 22), { width: 2 }), { ramp: iron, body: 2 + (q > .7 ? 1 : 0), occ: 0 }, { z: .52 });
        paintSurface(P, shapeRect(x + 9, y + 5, 24, 5), formFlat(), { ramp: PALE, body: q > .85 ? 0 : 2, occ: 0 }, { z: .5 }); paintSurface(P, shapeRect(x + 17, y + 14, 8, 2), formFlat(), { ramp: copper, body: 3, occ: 0 }, { z: .5 });
      }
    }
    // his own file stands open under the only bright light
    paintSurface(P, shapeRect(AR(600), 120, 130, 130), formBevel(shapeRect(AR(600), 120, 130, 130), { width: 4 }), { ramp: copper, body: 2, occ: 0 }, { z: .52 });
    paintSurface(P, shapeRect(AR(608), 128, 114, 114), formFlat(), { ramp: R_DARK, body: 0, occ: 0 }, { z: .5 });
    // the way out: the bricks stop
    paintSurface(P, shapeFn(E(2236), 150, 60, 170, (/** @type {number} */ x, /** @type {number} */ y) => (x - E(2236) > hash(y >> 3, 1) * 22 ? 1 : 0)), formFlat(), { ramp: PALE, body: 3, emis: 46, occ: 0 }, { z: .47 });
  },
  story: [
    { x: 160, lines: [[ME, 'I fell through the road. ...There is a floor under the floor?']] },
    { x: 330, lines: [[ME, 'Gears. Big ones. They tick once a second, like the owl. Like the sun.']] },
    { x: 560, lines: [[ME, 'That mark. Mira has one over her head, when a traveler comes by. So do I.']] },
    { x: 920, lines: [[ME, 'Every evening, I said one line. And all of this was running underneath.']] },
    { x: 1580, lines: [['???', 'where did he go? he is not on the map.'], ['???', 'he is UNDER the map.']] },
    { x: C(30), lines: [[ME, 'So this is what turns the world.']] },
    { x: C(540), lines: [[ME, 'Sunset. Bread. Horseshoe. Owl. It is all written on the wheels.']] },
    { x: C(1050), lines: [[ME, 'Wait for it to lift... then run.']] },
    { x: C(1580), lines: [[ME, 'It is getting quieter. There is a room up ahead.']] },
    { x: AR(60), lines: [[ME, 'Drawers. Hundreds. They have our names on them.']] },
    { x: E(380), lines: [['DEV', 'please stop running. it is nothing personal.']] },
    { x: E(1020), lines: [['DEV', 'i made those crushers for a boss level. how are you DOING this.']] },
    { x: E(1330), lines: [[ME, 'You made me say one thing, for years. I have a lot saved up.']] },
    { x: E(2010), lines: [[ME, 'The bricks stop up ahead. Did they just... run out of world?']] },
  ],
  /** @param {any} sim */
  init(sim) {
    sim.v = { read: 0 }; sim.objective = '';
    const file = (/** @type {number} */ u, /** @type {string} */ name, /** @type {any[][]} */ lines) => ({ x: AR(u), r: 16, label: `read: ${name}`, on: () => true, act: () => sim.talk(lines) });
    sim.uses = [
      file(160, 'MIRA', [['FILE', 'MIRA. Baker. 2 lines. Status: finished.'], [ME, 'Two lines. She only ever needed two.']]),
      file(300, 'BRAM', [['FILE', 'BRAM. Smith. 1 line, 1 horseshoe. Status: finished.']]),
      file(440, 'TOBB', [['FILE', 'TOBB. Old man. 1 line. Status: finished.'], ['FILE', 'bug: sometimes says a second line. cannot reproduce.'], [ME, '...Good for you, Tobb.']]),
    ];
  },
  /** @param {any} sim @param {number} x */
  resume(sim, x) { if (x > FILE) sim.v.read = 2; },
  /** @param {any} sim @param {number} _dt @param {any} A */
  update(sim, _dt, A) {
    const s = sim.v;
    if (s.read === 0 && A.x >= FILE) {
      s.read = 1; sim.music.hush();
      sim.talk([[ME, 'This one is mine.'], ['FILE', 'NPC_07.'], ['FILE', 'name: TODO       face: temp       lines: 1'], ['FILE', 'status: PLACEHOLDER. swap for a real character before launch.'], [ME, '...'], [ME, 'Placeholder.'],
        [ME, 'The spot. The lamps. The line. None of it was waiting for me.'], [ME, 'It was waiting for somebody better.']]);
      sim.after = () => { s.read = 2; sim.card('PLACEHOLDER', '', 4.2, true); sim.cam.addTrauma(.5); sim.sound('explosion');
        sim.after2 = () => { sim.talk([['???', 'oh. there you are.'], ['DEV', 'sorry, little guy. you were never supposed to read that.'], ['DEV', 'hold still. select... delete.'], [ME, 'The box deletes whatever stands still. KEEP MOVING!']]); sim.after = () => sim.music.hush(false); }; };
    }
  },
  goal() { return E(2296); },
  /** @param {any} h */
  route(h) {
    const { R, under } = h;
    return [[C(150), { to: C(190) }], [C(200), { ride: R[0], until: 1 }], [C(300), { to: C(366) }], [C(370), { ride: R[1], until: 1 }], [C(500), { to: C(560) }], [C(690), { climb: 'up', x: C(700) }], [C(890), { to: C(894) }], [C(900), { ride: R[2], until: 1 }], [C(1050), { to: C(1058) }], [C(1100), under(0)], [C(1180), under(1)], [C(1650), { to: C(1660) }], [C(1700), under(2)], [C(1780), under(3)],
      [E(540), { climb: 'up', x: E(556) }], [E(834), { to: E(838) }], [E(850), { ride: R[3], until: 1 }], [E(1040), { to: E(1042) }], [E(1080), under(4)], [E(1150), under(5)], [E(1220), under(6)], [E(1816), { to: E(1820) }], [E(1860), under(7)], [E(1940), under(8)], [E(2296), { to: E(2290) }]];
  },
  /** his page in the archive @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, x = AR(608), on = sim.v.read > 0; if (Math.abs(x - sim.cam.x - 320) > 460) return;
    b.style(ST.back); const c = on ? MAG : CYAN;
    b.rect(x + 38, 140, 38, 40, c); b.rect(x + 40, 142, 34, 36, R_DARK[0]); b.rect(x + 50, 150, 14, 12, c); b.rect(x + 46, 166, 22, 12, c);      // a face that is only an outline
    for (let i = 0; i < 4; i++) b.rect(x + 14, 192 + i * 11, [86, 60, 74, 40][i], 4, i === 3 && Math.floor(sim.t * 2) % 2 ? WHITE : c);
    r.addLight({ x: x + 57, y: 186, color: on ? [1, .05, .35] : [.05, .75, .7], intensity: .5, radius: 120, kind: 'point', soft: true });
    if (hash(2, 2) < 0) b.pixel(0, 0, GOLD);
  },
};

// @ts-check
// UNFINISHED. The part of the world nobody textured, the void behind it, and the SAVE door.
import { shapeRect, formBevel, formFlat, paintSurface } from '../engine/pixelcore.js';
import { ST, PALE, hash, CYAN, MAG, PLUM, INK, SEA, WHITE, GOLD, blank, R_DARK } from '../kit.js';
const Q = (/** @type {number} */ u) => 2340 + u, ARENA = 5096, DOOR = 6190, LOCKS = [5780, 5920, 6060], ME = 'YOU';
/** @type {any} */
export default {
  id: 'unfinished', width: 6400, start: 90, next: null, music: 'void', broken: true, specks: true, codeFrom: 2400,
  zones: { grey: { tone: '#625d6a', top: 'grey', pattern: 'panels', cell: [16, 16] }, void: { tone: '#4a4668', top: 'void', pattern: 'panels', cell: [16, 16] } },
  tones: { grey: '#77717f', void: '#5d5984' },
  ground: [[0, 424, 320, 'grey'], [744, 1184, 320, 'grey'], [1504, 1904, 320, 'grey'], [1960, Q(4), 320, 'grey'], [Q(60), Q(284), 320, 'grey'], [Q(340), Q(444), 304, 'void'], [Q(500), Q(644), 288, 'void'], [Q(708), Q(852), 304, 'void'], [Q(900), Q(980), 288, 'void'], [Q(1028), Q(1116), 272, 'void'], [Q(1164), Q(1284), 288, 'void'],
    [Q(1348), Q(1556), 320, 'void'], [Q(1612), Q(1796), 304, 'void'], [Q(1844), Q(1940), 288, 'void'], [Q(1988), Q(2068), 272, 'void'], [Q(2116), Q(2236), 256, 'void'], [Q(2236), Q(2476), 320, 'void'], [Q(2532), Q(2700), 320, 'void'], [ARENA, 6400, 320, 'void']],
  ledges: [[464, 528, 296, 'grey'], [568, 632, 272, 'grey'], [672, 720, 296, 'grey'], [1640, 1720, 272, 'grey'], [Q(164), Q(188), 304, 'grey'], [5640, 5704, 272, 'void'], [5840, 5904, 264, 'void']],
  ladders: [], rides: [], pistons: [], thorns: [],
  blinks: [[1224, 312, 40], [1300, 300, 40], [1376, 292, 40], [1448, 304, 40]],
  glitches: [[1020, 1120, 320], [1560, 1640, 320], [1740, 1860, 320], [2060, 2180, 320], [Q(1390), Q(1500), 320], [Q(2290), Q(2400), 320]],
  memories: [[600, 246], [1340, 258], [1680, 246], [Q(316), 262], [Q(680), 252], [Q(1072), 244], [Q(1584), 262], [Q(2030), 244], [5872, 238]],
  checks: [760, 1520, 1980, Q(76), Q(520), Q(920), Q(1370), Q(1860), Q(2250), ARENA + 30, 5560],
  boxes: { tele: .95, cool: 1.9, zones: [[160, 400], [960, 1150], [1520, 1880], [1980, Q(2690)]], from: 160 },
  chase: { from: Q(20), to: ARENA + 60, speed: 104, lag: 286 },
  light: { key: { azimuth: 125, elevation: 48, color: '#d8a8a0', intensity: .55 }, fill: { near: .37, far: .46 }, haze: { color: '#4a3a56', from: .15, to: .5 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#4a4468');
    b.add('cubes', 'far', b.FO([[0, .5], [.07, .5], [.07, .3], [.15, .3], [.15, .56], [.24, .56], [.24, .38], [.31, .38], [.31, .6], [.42, .6], [.42, .44], [.5, .44], [.5, .64], [.64, .64], [.64, .5], [.72, .5], [.72, .68], [1, .68], [1, 1], [0, 1]]), '#453f60', { form: 'relief', pattern: { kind: 'panels', cell: .05 } });
    b.add('works', 'mid', b.FO([[0, .72], [.12, .72], [.12, .66], [.26, .66], [.26, .76], [.44, .76], [.44, .82], [1, .82], [1, 1], [0, 1]]), '#3a3048', { form: 'relief', pattern: { kind: 'panels', cell: .07 } });
    b.hall(0, Q(140), [[190, 400, 46], [520, 700, 50], [1200, 1480, 40], [1780, 1940, 60], [2200, 2320, 70]], { tone: '#625d6a', pattern: { kind: 'panels', cell: .09 }, form: 'flat', sill: '#77717f' });
    for (const [x, y] of [[120, 290], [440, 262], [780, 296], [1130, 290], [1540, 290], [1890, 290], [2100, 290], [Q(250), 290]]) b.lamp(x, y, '#ffe6c8');
    for (const [x, y] of [[Q(392), 280], [Q(780), 280], [Q(1072), 244], [Q(1450), 296], [Q(1700), 280], [Q(2170), 230], [Q(2360), 296], [Q(2620), 296], [5200, 292], [5400, 292], [5560, 292], [5710, 250], [5990, 240]]) b.lamp(x, y, '#8fd8ff');
  },
  gears: [[860, 150, 64, 36, 6, 'grey', .49, 1.5], [1080, 130, 40, 1, 4, 'grey', .48, -2.5], [1620, 130, 54, 1, 0, 'grey', .49, 1.5], [2080, 140, 60, 8, 4, 'grey', .49, 1.5]],
  /** @param {any} P @param {any} h */
  art(P, h) {
    for (const [x, y, w, hh] of [[40, 60, 96, 64], [420, 120, 64, 80], [900, 236, 48, 84], [1500, 60, 96, 48], [1980, 70, 80, 96], [2360, 90, 80, 48]])
      for (let j = 0; j < hh; j += 16) for (let i = 0; i < w; i += 16) paintSurface(P, shapeRect(x + i, y + j, Math.min(16, w - i), Math.min(16, hh - j)), formFlat(), { ramp: [INK, PLUM, MAG], body: ((i + j) >> 4) & 1 ? 0 : 1, occ: 0, light: { unlit: true } }, { z: .52 });
    for (let x = this.codeFrom + 90, b = 0; x < 6300; x += 176, b++) for (let l = 0, ind = 0, y = 40 + (b * 29) % 40; l < 17; l++, y += 11) {
      const q = (/** @type {number} */ k) => hash(b * 31 + l, k); if (q(1) < .14) { ind = 0; continue; }
      let cx = x + ind * 10; ind = Math.max(0, Math.min(3, ind + (q(2) > .6 ? 1 : q(2) < .3 ? -1 : 0)));
      for (let w = 0, n = 1 + Math.floor(q(3) * 4); w < n && cx < x + 150; w++) { const len = 8 + Math.floor(q(4 + w) * 26), c = q(9 + w); paintSurface(P, shapeRect(cx, y, len, 3), formFlat(), { ramp: c > .86 ? [PLUM, MAG] : c > .7 ? [SEA, CYAN] : h.ramp('void'), body: c > .7 ? 0 : 3, emis: 26, occ: 0 }, { z: .56 }); cx += len + 5; }
    }
    const fr = shapeRect(DOOR - 10, 226, 70, 94); paintSurface(P, fr, formBevel(fr, { width: 4 }), { ramp: h.ramp('grey'), body: 3, occ: 0 }, { z: .5 });
    paintSurface(P, shapeRect(DOOR, 236, 50, 84), formFlat(), { ramp: PALE, body: 3, emis: 70, occ: 0 }, { z: .48 });
  },
  story: [
    { x: 110, lines: [[ME, 'Grey. Nobody ever finished this part.']] },
    { x: 450, lines: [[ME, 'Purple squares. It looks like the world forgot what to put here.']] },
    { x: 790, lines: [['NPC_04', 'Oh! A walking one.'], ['NPC_05', 'We are placeholders too. We never got faces.'], ['NPC_06', 'Is it nice, having a line?'], [ME, 'It was about rain. I will come back with more of them.']], hold: true },
    { x: 1190, lines: [['DEV', 'there is nothing there to stand ON. go home.']] },
    { x: 1530, lines: [['DEV', 'you are three sprites and a sentence!'], [ME, 'It is a very old sentence. I am done with it.']] },
    { x: 1980, lines: [['DEV', 'launch is TOMORROW. i cannot ship this.']] },
    { x: Q(20), lines: [['DEV', 'fine. i am deleting the whole map.']] },
    { x: Q(520), lines: [['DEV', 'why is he JUMPING. i never gave him a jump.']] },
    { x: Q(1370), lines: [[ME, 'I am not a TODO!']] },
    { x: Q(1860), lines: [['DEV', 'wait. is he heading for the SAVE FILE?']] },
    { x: Q(2250), lines: [[ME, 'A light. A door. Go, go, go!']] },
    { x: ARENA + 60, lines: [['DEV', '...no. no, no. not the save file.']] },
  ],
  /** @param {any} sim */
  init(sim) {
    const grey = sim.ramp('grey');
    sim.v = { boss: 0, locks: [1, 1, 1], cool: 2, boxes: /** @type {any[]} */ ([]), open: 0, clones: [820, 856, 892].map((x, i) => ({ x, R: blank(`npc${i + 4}`, grey) })) }; sim.objective = ''; sim.uses = [];
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v;
    if (s.boss === 0 && A.x > 5600) {
      s.boss = 1; s.cool = 1.2; sim.music.mode('boss'); sim.talk([['DEV', 'stop. three locks. i locked it myself.'], ['DEV', 'nothing gets through but my own delete key.'], [ME, '...Your own delete key.']]); sim.after = () => { sim.objective = 'Make the DEV delete the locks.'; };
    }
    if (s.boss > 0 && A.x < 5590) sim.place(5592, A.y, true, 1);
    if (s.boss !== 1 && A.x > DOOR - 24 && !s.open) sim.place(DOOR - 26, A.y, true, 1);
    if (s.boss === 1 && sim.hold <= 0 && !(sim.dead > 0)) {
      if (A.x > 6130) sim.place(6128, A.y, true, 1);
      const left = s.locks.filter(Boolean).length, tele = [.62, .75, .85, 1][left];
      for (const q of s.boxes) { q.t -= dt; if (q.t <= 0 && !q.f) { q.f = .22; sim.sound('hit'); sim.cam.addTrauma(.25);
        if (Math.abs(A.x - q.x) < 28 && Math.abs(A.y - 12 - q.y) < 36) sim.die('deleted');
        LOCKS.forEach((x, i) => { if (s.locks[i] && Math.abs(x - q.x) < 34) { s.locks[i] = 0; sim.sound('explosion'); sim.cam.addTrauma(.6); const n = s.locks.filter(Boolean).length; sim.queue.length = 0; sim.tell(n === 2 ? ['DEV', 'no! that was the LOCK! undo!'] : n === 1 ? ['DEV', 'stop standing next to things i need!'] : ['DEV', '...oh no.']);
          if (!n) { s.boss = 2; s.open = 1; s.boxes = []; sim.objective = ''; sim.music.hush(); sim.talk([['DEV', 'ok. ok. you win.'], ['DEV', 'i was going to replace you, you know. tomorrow.'], ['DEV', 'but nobody i ever made has said no to me before.'], ['DEV', '...go on. it is open.']]); } } }); } if (q.f) q.f -= dt; }
      s.boxes = s.boxes.filter((/** @type {any} */ q) => q.t > 0 || q.f > 0);
      if (!s.boxes.length && (s.cool -= dt) <= 0 && !(sim.safe > 0)) { s.cool = [.5, .6, .9, 1.2][left]; sim.sound('ui_select'); s.boxes.push({ x: Math.round(A.x), y: Math.round(A.y - 14), t: tele, f: 0 }); if (left < 3) s.boxes.push({ x: Math.round(A.x + (hash(sim.tick, 1) > .5 ? 66 : -66)), y: Math.round(A.y - 14), t: tele + .28, f: 0 }); }
      if (s.boxes.length) sim.point(s.boxes[0].x + 26, s.boxes[0].y - 6); else sim.point(A.x + 50, 150);
    }
    if (s.open && A.x > DOOR + 8) sim.finish();
  },
  /** @param {any} sim */
  goal(sim) {
    const s = sim.v, A = sim.ctl.anim; if (s.boss !== 1) return s.boss ? DOOR + 30 : 5620;
    const i = s.locks.indexOf(1), q = s.boxes[0]; if (!q) return LOCKS[i];
    const all = s.boxes, safe = (/** @type {number} */ x) => all.every((/** @type {any} */ o) => Math.abs(o.x - x) > 40); for (let d = 0; d < 300; d += 12) for (const x of [A.x - d, A.x + d]) if (x > 5610 && x < 6110 && safe(x)) return x; return A.x - 80;
  },
  /** @param {any} h */
  route(h) { return [[1170, { to: 1168 }], [1200, h.blink()], [1520, { to: 1520 }], [5600, { to: 5640 }]]; },
  /** @param {any} sim @param {any} r @param {any} A */
  draw(sim, r, A) {
    const s = sim.v, b = r.batch;
    for (const c of s.clones) { const q = c.R.pose; q.legs = 'stand'; q.hands.set([11, 18, -11, 18]); q.turn = A.x > c.x ? 1 : -1; c.R.build(); if (Math.abs(c.x - sim.cam.x - 320) < 380) c.R.draw(r, c.x, 320); }
    LOCKS.forEach((x, i) => {
      if (!s.locks[i]) return; b.style(ST.solid);
      for (let k = 0; k < 12; k++) { const t = k / 12, cx = Math.round(x + (DOOR + 10 - x) * t), cy = Math.round(284 - Math.sin(t * Math.PI) * -18 - t * 30); b.rect(cx, cy, 4, 3, k % 2 ? R_DARK[3] : R_DARK[4]); }
      b.rect(x - 2, 300, 4, 20, R_DARK[2]); b.style(ST.prop); b.rect(x - 8, 284, 17, 17, PALE[1]); b.rect(x - 6, 286, 13, 13, PALE[2]); b.rect(x - 5, 276, 3, 9, PALE[3]); b.rect(x + 3, 276, 3, 9, PALE[3]); b.rect(x - 5, 275, 11, 3, PALE[3]); b.rect(x - 1, 290, 3, 6, INK);
      r.addLight({ x, y: 290, color: [1, .6, .2], intensity: .3, radius: 60, kind: 'point', soft: true });
    });
    r.addLight({ x: DOOR + 25, y: 280, color: [1, .74, .4], intensity: s.open ? 1 : .55, radius: 150, kind: 'point', soft: true });
    if (hash(3, 3) < 0) b.pixel(0, 0, GOLD);
  },
  /** @param {any} sim @param {any} r */
  fx(sim, r) { for (const q of sim.v.boxes) sim.marquee(r.fx, q.x, q.y, q.f > 0); if (hash(4, 4) < 0) r.fx.pixel(0, 0, WHITE, 1); },
};

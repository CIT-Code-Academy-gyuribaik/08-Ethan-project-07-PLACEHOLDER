// @ts-check
// THE FAIR. The ferry stops here first. Three games, three tickets, and the night train to the sea leaves when he has them all.
//   balloons: pop them, and bounce from one to the next · moles: jump on the moles, not on the hedgehogs · the race: there is a chicken, and it has never lost
import { ST, hash, ROSE, GOLD, OCHRE, PALE, R_DARK, STEEL, WHITE, INK, CYAN, SEA, ASH, TAU } from '../kit.js';
const ME = 'YOU', POP = [430, 860], HOLES = [1090, 1160, 1230, 1300, 1370, 1440], LINE = 1720, FLAG = 2500, GATE = 2760, NEED = { pop: 20, mole: 13 };
const HEN = 106;
/** @type {any} */
export default {
  keep: ['pop', 'mole', 'race'], id: 'fair', width: 3000, start: 70, exit: 2950, next: 'train', music: 'fair', safe: true, lanterns: true, hedge: 'hills',
  zones: { lawn: { tone: '#4a4458', top: 'top', pattern: 'courses', cell: [30, 10] }, wood: { tone: '#5a4248', top: 'top', pattern: 'boards', cell: [40, 8] }, hay: { tone: '#a07a38', top: 'straw', pattern: 'boards', cell: [12, 4] } },
  tones: { top: '#7a8a68', leaf: '#4e6a5c', leaf2: '#7a5a78', straw: '#d0a850', beam: '#6a4a5c' },
  ground: [[0, 1830, 320, 'lawn'], [1830, 1862, 296, 'hay'], [1862, 1990, 320, 'lawn'], [1990, 2014, 296, 'hay'], [2014, 2046, 280, 'hay'], [2046, 2180, 320, 'lawn'], [2180, 2212, 288, 'hay'], [2212, 2330, 320, 'lawn'], [2330, 2362, 296, 'hay'], [2362, 3000, 320, 'lawn']],
  ledges: [[920, 1010, 272, 'wood'], [930, 1000, 224, 'wood'], [1530, 1620, 272, 'wood'], [2080, 2150, 256, 'wood']], ladders: [], rides: [], pistons: [], glitches: [], blinks: [], thorns: [], springs: [[2596, 320, 470]],
  flowers: [[420, 254, 90, -370, 1], [504, 176, 90, -330, 1], [2720, 254, 90, -370, 1], [2636, 176, 90, -330, 1]], high: [[530, 132], [2610, 132]], checks: [1560], fires: [[966, 250]],
  gates: [[GATE, 216, 12, 104]],
  gears: [[1290, 128, 96, 1, 8, 'beam', .56, 1.1]],
  light: { key: { azimuth: 120, elevation: 40, color: '#b8a8f0', intensity: .55 }, fill: { near: .4, far: .5 }, haze: { color: '#5a4878', from: .14, to: .46 } },
  /** @param {any} b */
  build(b) {
    b.add('sky', 'sky', b.F(0, 0, 1, 1), '#4c4480');
    b.add('moon', 'far', { box: [.62, .12, .0565, .17], kind: 'ellipse' }, '#e0e0f0', { role: 'light', emis: 60 });
    b.add('ridge', 'far', b.FO([[0, .56], [.1, .44], [.2, .55], [.33, .4], [.46, .56], [.58, .46], [.7, .56], [.84, .42], [1, .52], [1, 1], [0, 1]]), '#463e70', { form: 'relief', pattern: { kind: 'streaks', cell: .03 } });
    b.add('hills', 'mid', b.FO([[0, .68], [.14, .6], [.3, .67], [.46, .59], [.62, .67], [.8, .6], [1, .66], [1, 1], [0, 1]]), '#3c3a5c', { form: 'relief', pattern: { kind: 'grain', cell: .03 } });
    const tent = (/** @type {string} */ id, /** @type {number} */ x, /** @type {number} */ w, /** @type {number} */ h, /** @type {string} */ c, /** @type {string} */ d) => {      // a striped tent: walls, then a pointed roof in eight cloths
      const n = 8, y = 320 - h, m = x + w / 2; for (let i = 0; i < n; i++) { const a = x + i * w / n, z = a + w / n; b.add(id + 'w', 'play', b.O([[a, y], [z, y], [z, 320], [a, 320]]), i % 2 ? c : d, { form: { kind: 'round', of: 'cylinder' } }); b.add(id + 'r', 'play', b.O([[a - 8 + i * 2, y + 6], [z - 6 + i * 2, y + 6], [m + (i - n / 2 + 1) * 2, y - h * .62], [m + (i - n / 2) * 2, y - h * .62]]), i % 2 ? d : c, { form: { kind: 'plane', pitch: 42 } }); }
      b.add(id + 'd', 'play', b.O([[m - 15, 320], [m - 10, 284], [m, 272], [m + 10, 284], [m + 15, 320]]), '#1c1420'); b.add(id + 'p', 'play', b.B(m - 1, y - h * .62 - 18, 3, 18), '#8a6a4a'); };
    tent('ta', 250, 130, 64, '#a83c4c', '#e8d8c0'); tent('tb', 900, 120, 60, '#3c6a8a', '#e8d8c0'); tent('tc', 1510, 130, 66, '#b07c34', '#e8d8c0'); tent('td', 2380, 110, 56, '#5a3c7a', '#e8d8c0');
    for (const [x, h, r] of [[40, 110, 38], [2650, 120, 40], [2080, 130, 36]]) b.tree(x, 320, h, r, { bark: '#4a3a48' });
    b.add('leg', 'play', b.O([[1286, 128], [1294, 128], [1346, 320], [1334, 320]]), '#5a4a6a'); b.add('leg', 'play', b.O([[1286, 128], [1294, 128], [1246, 320], [1234, 320]]), '#5a4a6a');      // the big wheel
    b.house('st', 2790, 130, { h: 76, roofH: 40, wall: '#7a5260', roof: '#3c5a70', door: 96, windows: [[16, 54, 20, 20], [50, 54, 20, 20]] });
    for (const x of [410, 880, 1060, 1480, 1690, 2540, 2730]) { b.add('post', 'play', b.B(x, 252, 4, 68), '#3e2a38'); b.lamp(x + 2, 248, '#ffc890', .3); }
  },
  folk: [
    { who: 'rosa', name: 'ROSALIND', x: 400, act: (/** @type {any} */ sim) => sim.v.ask('pop') },
    { who: 'otto', name: 'GUS', x: 1040, act: (/** @type {any} */ sim) => sim.v.ask('mole') },
    { who: 'shepherd', name: 'FARMER JO', x: 1680, act: (/** @type {any} */ sim) => sim.v.ask('race') },
    { who: 'guard', name: 'TICKET MAN', x: GATE - 40, act: (/** @type {any} */ sim) => sim.v.gate() },
    { who: 'lute', name: 'WILL', x: 640 - 320, play: true, say: [[['WILL', 'This one is called: The Chicken Always Wins.']]] },
    { who: 'lila', name: 'LOTTE', x: 1500, to: 1600, v: 58, say: [[['LOTTE', 'I ate nine apples on sticks! I feel GREAT!']]] },
    { who: 'pip', name: 'TOM', x: 1890 - 290, say: [[['TOM', 'Nobody beats that chicken. Nobody.']]] },
  ],
  story: [
    { x: 80, lines: [['JONAS', 'The fair! Everybody off! The sea is by train from here.']] },
    { x: 180, lines: [[ME, 'It smells like sugar.']] },
    { x: 260, hint: 'Win three tickets to ride the train!' },
  ],
  /** @param {any} sim */
  init(sim) {
    const s = sim.v = { pop: false, mole: false, race: false, game: '', t: 0, n: 0, count: 0, chain: 0, /** @type {any[]} */ up: [], /** @type {any[]} */ bang: [], stun: 0, hen: LINE, way: 1, hd: 1, mine: 0, boom: -9,
      got: () => +s.pop + +s.mole + +s.race, goal() { sim.objective = s.got() < 3 ? `Tickets for the train: ${s.got()} of 3` : 'Show the tickets to the ticket man.'; if (!sim.gates[0]) sim.objective = ''; },
      /** @param {string} k */ ask(k) {
        const L = { pop: ['ROSALIND', 'Pop 20 points of balloons! Bounce from one to the next for MORE points!'], mole: ['GUS', 'Jump on thirteen moles! But not on the hedgehogs. They are hedgehogs.'], race: ['FARMER JO', 'Beat my chicken to the flag and back. She has never lost.'] }[k];
        if (s.game) return; sim.talk(s[k] ? [[L?.[0], k === 'race' ? 'She will not talk to me now. Again?' : 'Again? For fun?']] : [L]); sim.after = () => s.begin(k); },
      /** @param {string} k */ begin(k) { s.game = k; s.n = 0; s.up = []; s.count = 2.6; s.t = k === 'race' ? 0 : 25; s.chain = 0; s.stun = 0; s.hen = LINE; s.way = 1; s.mine = 0; sim.objective = ''; sim.sound('ui_select'); if (k === 'race') sim.place(LINE, 320, true); },
      /** @param {boolean} won */ end(won) {
        const k = s.game; s.game = ''; s.up = []; s.stun = 0; if (!won) { sim.sound('error'); sim.hint(k === 'race' ? 'The chicken won. Again. Talk to the farmer to try again!' : 'So close! Talk to them to try again.'); s.goal(); return; }
        const first = !s[k]; s[k] = true; s.boom = sim.t; sim.sound('power_up'); sim.cam.addTrauma(.2); s.goal(); if (first) sim.card('A TICKET!', `${s.got()} of 3`, 2.2); if (k === 'race' && first) sim.tell(['FARMER JO', 'She... lost? Henrietta LOST?']); sim.save(sim.saveX); },
      gate() { if (!sim.gates[0]) sim.talk([['TICKET MAN', 'The night train! All aboard, player!']]); else if (s.got() < 3) sim.talk([['TICKET MAN', `Three tickets, please. You have ${s.got()}.`]]); else { sim.talk([['TICKET MAN', 'One, two, three. All aboard, player!'], [ME, 'Player. Yes. That is me.']]); sim.after = () => { sim.open(0); sim.objective = ''; sim.music.mode('train'); }; } } };
    sim.uses = []; s.goal();
  },
  /** @param {any} sim @param {number} x */ resume(sim, x) { if (x > GATE) sim.open(0); sim.v.goal(); },
  /** @param {any} sim */
  goal(sim) { const s = sim.v; if (s.game === 'race') return s.way > 0 && s.mine < 1 ? FLAG + 6 : LINE - 6; return !s.pop ? 400 : !s.mole ? 1040 : !s.race ? 1680 : sim.gates[0] ? GATE - 40 : 2990; },
  /** @param {any} sim @param {any} p @param {any} A */
  bot(sim, p, A) {
    const s = sim.v, set = (/** @type {number} */ go, /** @type {boolean} */ j) => { p.set('right', go > 0); p.set('left', go < 0); p.set('jump', j); p.update(); return true; }; if (!s.game || s.game === 'race') return false; if (s.count > 0) return set(0, false);
    if (s.game === 'pop') { const q = s.up.filter((/** @type {any} */ o) => o.y > 216 && o.y < 312).sort((/** @type {any} */ a, /** @type {any} */ b) => Math.abs(a.x - A.x) - Math.abs(b.x - A.x))[0]; if (!q) return set(0, false); const d = q.x - A.x; return set(Math.abs(d) > 4 ? d : 0, Math.abs(d) < 26 && (A.grounded || A.vy < 0)); }
    const q = s.up.filter((/** @type {any} */ o) => !o.bad && o.life > .3).sort((/** @type {any} */ a, /** @type {any} */ b) => Math.abs(HOLES[a.i] - A.x) - Math.abs(HOLES[b.i] - A.x))[0]; if (!q) return set(0, A.vy < 0); const d = HOLES[q.i] - A.x; return set(Math.abs(d) > 3 ? d : 0, Math.abs(d) < 56 && (A.grounded || A.vy < -40));
  },
  /** @param {any} sim @param {number} dt @param {any} A */
  update(sim, dt, A) {
    const s = sim.v; for (const q of s.bang) q.t += dt; s.bang = s.bang.filter((/** @type {any} */ q) => q.t < .5); if (!s.game) return;
    if (s.count > 0) { const b = Math.ceil(s.count / .86); s.count -= dt; if (s.game === 'race' && Math.abs(A.x - LINE) > 4) sim.place(LINE, 320, true); if (Math.ceil(s.count / .86) !== b) sim.sound(s.count > 0 ? 'ui_move' : 'power_up'); return; }
    if (s.stun > 0) { s.stun -= dt; sim.ctl.vx = 0; }
    if (s.game === 'race') {
      s.t += dt; if (A.x >= FLAG) s.mine = 1; s.hen += s.way * HEN * dt * (s.way < 0 && Math.abs(s.hen - A.x) < 80 ? 1.04 : 1); if (s.hen > FLAG) { s.way = -1; } s.hd = s.way;
      if (s.mine && A.x <= LINE) s.end(true); else if (s.way < 0 && s.hen <= LINE) s.end(false); else if (A.x < LINE - 60 || A.x > FLAG + 90) s.end(false); return; }
    s.t -= dt; const [x0, x1] = s.game === 'pop' ? POP : [HOLES[0] - 80, HOLES[5] + 80]; if (A.x < x0 - 60 || A.x > x1 + 60 || s.t <= 0) { s.end(false); return; }
    if (s.game === 'pop') {
      if (A.grounded) s.chain = 0; s.next = (s.next ?? 0) - dt; if (s.next <= 0 && s.up.length < 8) { s.next = .55 + hash(sim.tick, 2) * .35; const g = hash(sim.tick, 5); s.up.push({ x: POP[0] + 20 + hash(sim.tick, 3) * (POP[1] - POP[0] - 40), y: 318, v: 34 + hash(sim.tick, 4) * 26, w: hash(sim.tick, 6) * 6, c: Math.floor(g * 4), gold: g > .86 }); }
      for (const q of s.up) { q.y -= q.v * dt; q.sx = q.x + Math.sin(sim.t * 2 + q.w) * 5; if (Math.abs(q.sx - A.x) < 15 && q.y > A.y - 34 && q.y < A.y + 9) { q.y = -99; s.bang.push({ x: q.sx, y: A.y - 8, t: 0, c: q.c, n: 0 }); s.chain++; const n = Math.min(4, s.chain) + (q.gold ? 2 : 0); s.n += n; s.bang[s.bang.length - 1].n = n; sim.sound('pickup', { pitch: .9 + s.chain * .12 }); if (!A.grounded) sim.ctl.vy = -290; } }
      s.up = s.up.filter((/** @type {any} */ q) => q.y > 130); if (s.n >= NEED.pop) s.end(true);
    } else {
      s.next = (s.next ?? 0) - dt; if (s.next <= 0) { s.next = .5 + hash(sim.tick, 7) * .4; const i = Math.floor(hash(sim.tick, 8) * 6); if (!s.up.some((/** @type {any} */ q) => q.i === i)) s.up.push({ i, life: 1.5, bad: hash(sim.tick, 9) > .7 }); }
      for (const q of s.up) { q.life -= dt; const h = Math.min(1, q.life * 5, (1.5 - q.life) * 5); q.h = h * 18; if (h > .6 && Math.abs(HOLES[q.i] - A.x) < 16 && A.vy > 0 && A.y > 320 - q.h - 8 && !A.grounded) { const x = HOLES[q.i]; q.life = 0; sim.ctl.vy = -260; if (q.bad) { s.n = Math.max(0, s.n - 2); s.stun = .6; sim.sound('hurt'); sim.cam.addTrauma(.25); s.bang.push({ x, y: 296, t: 0, c: 4, n: -2 }); } else { s.n++; sim.sound('hit', { pitch: 1.3 }); s.bang.push({ x, y: 296, t: 0, c: 1, n: 1 }); } } }
      s.up = s.up.filter((/** @type {any} */ q) => q.life > 0); if (s.n >= NEED.mole) s.end(true);
    }
  },
  /** @param {any} sim @param {any} r */
  draw(sim, r) {
    const b = r.batch, t = sim.t, s = sim.v, X = sim.cam.x, on = (/** @type {number} */ x, m = 60) => x > X - m && x < X + 640 + m, COL = [ROSE[2], CYAN, OCHRE[3], ROSE[1], STEEL[2]];
    // the wheel's cabins hang straight down whatever it does
    if (on(1290, 160)) for (let i = 0; i < 8; i++) { const a = t * .115 + i / 8 * TAU, x = Math.round(1290 + Math.cos(a) * 94), y = Math.round(128 + Math.sin(a) * 94); b.style(ST.back); b.rect(x - 8, y + 4, 16, 10, COL[i % 4]); b.rect(x - 8, y + 10, 16, 4, R_DARK[2]); b.rect(x - 9, y - 3, 18, 3, COL[i % 4]); b.rect(x - 7, y, 1, 5, R_DARK[4]); b.rect(x + 6, y, 1, 5, R_DARK[4]); b.style(ST.glow); if (Math.floor(t * 3 + i) % 2) b.rect(x - 1, y - 5, 2, 2, GOLD); }
    for (let k = 0; k < 8; k++) { const L = [410, 880, 1060, 1480, 1690, 2540, 2730, 2960], x0 = L[k] + 2, x1 = (L[k + 1] ?? 3000) + 2; if (x1 - x0 < 60 || !on((x0 + x1) / 2, (x1 - x0) / 2 + 40)) continue; const n = Math.floor((x1 - x0) / 16); for (let i = 1; i < n; i++) { const u = i / n, x = Math.round(x0 + (x1 - x0) * u), y = Math.round(250 - 60 * 0 + Math.sin(u * Math.PI) * Math.min(26, (x1 - x0) * .06) - 4 - (x1 - x0 > 600 ? 40 * Math.sin(u * Math.PI) : 0)); b.style(ST.back); b.rect(x - 6, y - 2, 12, 1, R_DARK[3]); b.style((i + Math.floor(t * 4)) % 3 ? ST.prop : ST.glow); b.rect(x, y, 3, 3, [GOLD, ROSE[2], CYAN][i % 3]); } }
    b.style(ST.solid); for (const [x, w] of [[POP[0] + 10, 60], [POP[1] - 70, 60]]) if (on(x)) { b.rect(x, 300, w, 20, R_DARK[3]); b.rect(x, 300, w, 3, OCHRE[2]); for (let i = 0; i < w; i += 12) b.rect(x + i, 303, 6, 6, i % 24 ? WHITE : ROSE[1]); }
    for (const [a, z, y, k] of this.ground) if (k === 'hay' && on(a)) { b.style(ST.floor); for (let j = y; j < 320; j += 12) { b.rect(a, j, z - a, 12, OCHRE[1]); b.rect(a, j, z - a, 2, OCHRE[3]); b.rect(a, j + 11, z - a, 1, OCHRE[0]); for (let i = 0; i < z - a - 3; i += 5) b.rect(a + i + (j >> 2) % 3, j + 3 + (i * 7) % 6, 4, 1, (i + j) % 3 ? OCHRE[2] : OCHRE[0]); for (const q of [6, z - a - 8]) b.rect(a + q, j, 2, 12, 0xd8402c); } }
    for (const x of HOLES) if (on(x)) { b.style(ST.solid); b.rect(x - 15, 317, 30, 5, INK); b.rect(x - 18, 316, 5, 4, OCHRE[0]); b.rect(x + 13, 316, 5, 4, OCHRE[0]); }
    if (s.game === 'mole') for (const q of s.up) { const x = HOLES[q.i], h = Math.round(q.h ?? 0), y = 320 - h; if (h < 2) continue; b.style(ST.solid); const c = q.bad ? STEEL : OCHRE; b.rect(x - 9, y + 3, 18, h - 3, c[0]); b.rect(x - 7, y, 14, Math.min(h, 12), c[1]); if (q.bad) for (let i = 0; i < 7; i++) b.rect(x - 10 + i * 3, y - 4 + Math.abs(i - 3), 2, 6, WHITE); else { b.rect(x - 2, y + 6, 4, 2, ROSE[2]); b.rect(x - 3, y + 8, 2, 3, WHITE); b.rect(x + 1, y + 8, 2, 3, WHITE); } if (h > 6) { b.rect(x - 5, y + 3, 2, 2, INK); b.rect(x + 3, y + 3, 2, 2, INK); } }
    if (s.game === 'pop') for (const q of s.up) { const x = Math.round(q.sx ?? q.x), y = Math.round(q.y), c = q.gold ? GOLD : COL[q.c]; b.style(ST.prop); for (let i = 0; i < 12; i += 2) b.rect(x + Math.round(Math.sin(t * 5 + i * .6)), y + 10 + i, 1, 2, ASH[2]); b.circle(x, y, 9, c); b.rect(x - 2, y + 9, 4, 2, c); b.style(ST.glow); b.rect(x - 5, y - 5, 3, 3, WHITE); }
    // the chicken
    { const run = s.game === 'race' && s.count <= 0, x = Math.round(run || s.game === 'race' ? s.hen : 1650), f = sim.floorAt(x), near = Math.abs(sim.floorAt(x + s.hd * 22) - f) > 4, hop = run ? (near ? 16 : Math.floor(t * 12) % 2 * 2) : Math.sin(t * 3) > .9 ? 2 : 0, y = f - hop, d = run ? s.hd : 1; if (on(x)) { b.style(ST.solid); b.rect(x - 8, y - 13, 15, 9, WHITE); b.rect(x - d * 9 - 2, y - 17, 5, 7, ASH[2]); b.rect(x + d * 5 - 3, y - 20, 7, 9, WHITE); b.rect(x + d * 5 - 2, y - 23, 5, 3, 0xd8402c); b.rect(x + d * 9 - 1, y - 17, 4, 2, OCHRE[2]); b.rect(x + d * 6, y - 18, 1, 2, INK); const l = run ? Math.floor(t * 14) % 2 : 0; b.rect(x - 4 + l * 3, y - 4, 2, 4, OCHRE[1]); b.rect(x + 2 - l * 3, y - 4, 2, 4, OCHRE[1]); if (run && l) b.rect(x - 5, y - 16, 8, 3, WHITE); } }
    for (const [x, c] of [[LINE, WHITE], [FLAG, 0xd8402c]]) if (on(x)) { b.style(ST.solid); b.rect(x, 268, 3, 52, R_DARK[4]); for (let i = 0; i < 5; i++) b.rect(x + 3 + i * 4, 268 + Math.round(Math.sin(t * 5 - i) * 1.5), 4, 13, (i % 2) === 0 ? c : INK); }
    if (sim.gates[0] && on(GATE)) { b.style(ST.solid); for (let y = 218; y < 320; y += 14) b.rect(GATE, y, 12, 9, y % 28 ? 0xd8402c : WHITE); }
    for (const q of s.bang) { b.style(ST.glow); const d = 4 + q.t * 40; for (let i = 0; i < 8; i++) b.rect(Math.round(q.x + Math.cos(i / 8 * TAU) * d), Math.round(q.y + Math.sin(i / 8 * TAU) * d), 3, 3, COL[q.c % 5]); if (q.n) sim.marks.push([`${q.n > 0 ? '+' : ''}${q.n}`, q.x - 8 - X, q.y - 24 - q.t * 30, undefined, q.n > 0 ? GOLD : 0xff8a58]); }
    const k = t - s.boom; if (k < 3.6) for (let e = 0; e < 4; e++) { const u = k - e * .55; if (u < 0 || u > 1.5) continue; const x = X + 120 + e * 130, y = 70 + (e % 2) * 34; b.style(ST.glow); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, d = (1 - (1 - Math.min(1, u)) ** 2) * (36 + e * 5); b.rect(Math.round(x + Math.cos(a) * d), Math.round(y + Math.sin(a) * d + u * u * 14), u > 1 ? 1 : 3, u > 1 ? 1 : 3, [GOLD, ROSE[3], CYAN, WHITE][(e + (i & 1)) % 4]); } } void PALE; void SEA;
  },
  /** @param {any} sim @param {any} ui @param {any} u */
  ui(sim, ui, u) {
    const s = sim.v; if (!s.game || sim.cine) return; if (s.count > 0) { u.text(s.count > 2.58 ? '' : String(Math.ceil(s.count / .86)), 320, 150, GOLD, u.BIG); return; }
    const race = s.game === 'race', w = 240, x = 200; u.plate(x, 8, w, 36, GOLD); if (race) { u.text('BEAT THE CHICKEN!', 320, 18, 0xf4f0e0); const bar = (/** @type {number} */ q, /** @type {number} */ way, /** @type {number} */ c, /** @type {number} */ y) => { const p = way > 0 ? (q - LINE) / (FLAG - LINE) / 2 : 1 - (q - LINE) / (FLAG - LINE) / 2; ui.rect(x, y, w, 5, INK, 1); ui.rect(x, y, Math.round(Math.max(0, Math.min(1, p)) * w), 5, c, 1); }; bar(sim.ctl.anim.x, s.mine ? -1 : 1, 0x52b4a8, 46); bar(s.hen, s.way, WHITE, 52); return; }
    u.text(`${s.n} of ${s.game === 'pop' ? NEED.pop : NEED.mole}     ${Math.ceil(s.t)} s`, 320, 18, s.t < 6 ? 0xff8a58 : 0xf4f0e0);
  },
};

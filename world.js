// @ts-check
// The hidden world around the story: 9 small side rooms, the doors to them, the moves he can find, and the map.
// A room is cut out of solid rock: w × h tiles of 16 px, `air` carves, `rock` fills again, `veil` is air that looks like rock
// (a secret wall). Doors are [tile x, floor row]; one on the first or last column is an open side: he just walks out.
import { mountServer } from './server.js';
export const U = 16;
/** @type {Record<string, any>} */
const THEME = {
  earth: { sky: '#2c2430', far: '#3e3038', mid: '#4a3834', rock: '#5c4638', top: '#8a6a3c', pattern: 'courses', cell: [30, 12], key: '#e0b088', haze: '#4a3a44', lamp: '#ffb468', music: 'fields' },
  brick: { sky: '#2a2030', far: '#3c2e38', mid: '#4c3a3e', rock: '#5a4448', top: '#8f6446', pattern: 'courses', cell: [22, 9], key: '#e8b48c', haze: '#4a3848', lamp: '#ffb468', music: 'twin' },
  loft: { sky: '#3a2a30', far: '#4e3a38', mid: '#5c4438', rock: '#6a4a30', top: '#b0803c', pattern: 'boards', cell: [44, 8], key: '#ffcc90', haze: '#5c4440', lamp: '#ffc070', music: 'fields' },
  cave: { sky: '#182638', far: '#22384c', mid: '#2a4658', rock: '#3c5064', top: '#5c98a0', pattern: 'courses', cell: [36, 14], key: '#a0d0e0', haze: '#28485c', lamp: '#80e0e0', music: 'sea' },
  iron: { sky: '#2c2838', far: '#3a3448', mid: '#463a48', rock: '#463a3e', top: '#8a5a3c', pattern: 'courses', cell: [52, 10], key: '#d89a88', haze: '#4a3a56', lamp: '#ffb468', music: 'clock' },
  cold: { sky: '#222634', far: '#303646', mid: '#3c4250', rock: '#4c505c', top: '#7c8490', pattern: 'courses', cell: [24, 10], key: '#b8c4dc', haze: '#3a4254', lamp: '#b8d0ff', music: 'old' },
  garden: { sky: '#4c5a78', far: '#5a6c7c', mid: '#4c6a5c', rock: '#5a4a38', top: '#6c8a48', pattern: 'courses', cell: [34, 11], key: '#ffe0b0', haze: '#6c7c8c', lamp: '#ffe0b0', music: 'fields' },
  server: { sky: '#0c1612', far: '#14261e', mid: '#1a3026', rock: '#24382e', top: '#3c6a52', pattern: 'courses', cell: [28, 10], key: '#8ff0c8', haze: '#14261e', lamp: '#6cd8a0', music: 'old' },
  sky: { sky: '#7a90b8', far: '#94a4c8', mid: '#a8b4d4', rock: '#c8ccdc', top: '#f0ecf4', pattern: 'none', cell: [30, 12], key: '#fff0dc', haze: '#a8b4d4', lamp: '#ffe8c0', music: 'fields' },
};
const YOU = 'YOU';
/** @type {Record<string, any>} */
export const ROOMS = {
  // one small room behind one door, with one thing in it (the user: "the subfloors are too complicating")
  well: { name: 'Under the well', theme: 'earth', w: 40, h: 23, map: [40, 206],
    air: [[4, 4, 19, 4], [18, 8, 5, 4], [4, 12, 32, 7]], rock: [[26, 17, 3, 2]], ladders: [[20, 8, 19]], doors: { up: [7, 8] }, power: ['grip', 32, 19], lamps: [[12, 5], [12, 14], [32, 14]] },
  garden: { name: 'The flower garden', theme: 'garden', w: 84, h: 30, map: [90, 60], open: true,
    air: [[0, 0, 84, 28]], rock: [[0, 20, 9, 10], [33, 20, 7, 1], [74, 13, 10, 17], [24, 23, 3, 1]], thorns: [[9, 74, 28]], flowers: [[15, 16, 200, -300], [26, 15, 190, -290], [47, 16, 200, -310], [57, 13, 190, -310], [67, 11, 180, -280]],
    doors: { fields: [3, 20], twin: [80, 13] }, fires: [[52, 12]], lamps: [], hint: 'Press Q near a giant flower. Press Q again in the air!' },
  mill: { name: 'Mill cellar', theme: 'brick', w: 40, h: 23, map: [73, 206],
    air: [[3, 10, 34, 9]], rock: [[16, 17, 3, 2], [19, 15, 6, 4], [25, 17, 3, 2]], doors: { fields: [6, 19] }, fires: [[22, 12]], lamps: [[10, 13], [22, 11], [33, 13]] },
  tavern: { name: 'Tavern cellar', theme: 'brick', w: 40, h: 23, map: [106, 206],
    air: [[3, 10, 34, 9]], rock: [[22, 17, 2, 2], [24, 16, 3, 3], [27, 17, 2, 2]], thorns: [[14, 17, 19]], doors: { twin: [6, 19] }, fires: [[32, 16]], lamps: [[10, 13], [20, 13], [33, 13]] },
  tide: { name: 'The tide cave', theme: 'cave', w: 40, h: 23, map: [205, 206],
    air: [[3, 8, 34, 11], [12, 19, 14, 2]], blinks: [[13, 18, 40], [17, 17, 40], [21, 18, 40]], thorns: [[12, 26, 21]], doors: { sea1: [6, 19] }, power: ['dash', 32, 19], lamps: [[7, 11], [19, 11], [32, 11]] },
  mine: { name: 'The old mine', theme: 'earth', w: 40, h: 23, map: [304, 206],
    air: [[3, 10, 34, 9], [16, 19, 7, 2]], thorns: [[16, 23, 21]], tips: [[10, 16, 19, 'dash', 'Jump, then press C or SHIFT in the air to dash across!']], doors: { road1: [6, 19] }, fires: [[31, 16]], lamps: [[9, 13], [19, 13], [32, 13]], hint: 'A fast move could carry you across.' },
  cold: { name: 'The forgotten cellar', theme: 'cold', w: 40, h: 23, map: [370, 206],
    air: [[3, 9, 34, 10]], rock: [[14, 17, 3, 2], [22, 17, 3, 2]], thorns: [[17, 22, 19]], doors: { old: [6, 19] }, power: ['wings', 32, 19], lamps: [[9, 12], [20, 12], [32, 12]] },
  clouds: { name: 'Above the clouds', theme: 'sky', w: 80, h: 23, map: [40, 84], open: true,
    air: [[0, 0, 80, 23]], rock: [[2, 15, 9, 2], [15, 14, 4, 1], [23, 12, 4, 1], [31, 14, 4, 1], [39, 11, 4, 1], [43, 7, 5, 1], [49, 13, 3, 1], [56, 11, 3, 1], [63, 13, 4, 1], [70, 11, 8, 2]], blinks: [[45, 12, 32]], doors: { village: [5, 15] }, fires: [[45, 5]], lamps: [],
    say: [[0, 'The village is so small from here.']] },
  // SECRET (user): the old server, behind a wall of the old town nobody looks at. Set its version to 0.6.23 and Pixel can leave (server.js)
  server: { name: 'The server room', theme: 'server', w: 40, h: 23, map: [403, 206], air: [[3, 10, 34, 9]], doors: { old2: [6, 19] }, server: [28, 19], lamps: [[12, 13], [24, 13]] },
  nest: { name: "The crow's nest", theme: 'loft', w: 40, h: 23, map: [106, 84], air: [[2, 5, 36, 14]], rock: [[12, 17, 3, 2], [15, 15, 8, 4], [23, 17, 3, 2], [30, 13, 4, 1]], thorns: [[9, 12, 19], [26, 29, 19]], doors: { twin: [5, 19] }, fires: [[32, 11]], lamps: [[8, 8], [20, 8], [32, 8]], crow: true },
};
/** The ways. `at`: a place of the story [area, x, y of the ground, label]; `room`: [room, door]. `skip`: a second way round, open as soon as that place is known. */
export const WAYS = [
  { at: ['village', 757, 320, 'climb down the well'], room: ['well', 'up'] },
  { at: ['fields', 1904, 320, 'go in the mill'], room: ['mill', 'fields'] },
  { at: ['fields', 2460, 320, 'go in the garden'], room: ['garden', 'fields'] },
  { at: ['twin', 2280, 320, 'go in the garden'], room: ['garden', 'twin'] },
  { at: ['twin', 514, 320, 'go in the cellar'], room: ['tavern', 'twin'] },
  { at: ['twin', 1150, 248, 'go in the nest'], room: ['nest', 'twin'] },
  { at: ['sea', 1340, 264, 'go in the cave'], room: ['tide', 'sea1'] },
  { at: ['road', 1080, 296, 'go in the mine'], room: ['mine', 'road1'] },
  { at: ['oldtown', 1180 - 120, 320, 'go in the cellar'], room: ['cold', 'old'] },
  { at: ['oldtown', 5420, 320, '...?'], room: ['server', 'old2'], secret: true },
  { at: ['village', 1230, 200, 'jump to the clouds'], room: ['clouds', 'village'], need: 'wings', sky: true },
];
/** back through the story: walk out of the left side. [area, x] */
export const BACK = { fields: ['village', 2440], twin: ['fields', 4500], fair: ['twin', 2440], roofs: ['fair', 2860], sea: ['roofs', 6680], options: ['leak', 6380], mountain: ['sea', 5490], valley: ['mountain', 5880], castle: ['valley', 7000], road: ['castle', 5450], oldtown: ['clockworks', 6900], unfinished: ['oldtown', 5500] };
/** one way up again */
export const LADDER = { clockworks: [70, 'climb back up', 'road', 6110] };
export const POWERS = {
  flute: { name: 'THE FLUTE', tip: 'Press Q to play it. Giant flowers will fling you!' },
  grip: { name: 'WALL GRIP', tip: 'Jump at a wall, then jump again to climb it!' },
  dash: { name: 'DASH', tip: 'Press C or SHIFT to dash. It works in the air too!' },
  wings: { name: 'DOUBLE JUMP', tip: 'Press SPACE again in the air!' },
  cutter: { name: 'THE CUTTER', tip: 'Press X to cut! UP or DOWN cuts that way.' },
};
/** the story's places on the map */
export const SPOTS = { village: [40, 140], fields: [73, 140], twin: [106, 140], fair: [139, 140], train: [172, 140], sea: [205, 140], mountain: [238, 140], castle: [271, 140], road: [304, 140], clockworks: [337, 140], oldtown: [370, 140], unfinished: [403, 140], grid: [436, 140], desk: [469, 140], leak: [502, 140], options: [535, 140], games: [568, 140], lockdown: [601, 140], testroom: [601, 174], course: [601, 207], seven: [601, 240], roofs: [188, 174], valley: [254, 174], folders: [551, 174] };

const px = (/** @type {number} */ t) => t * U, mid = (/** @type {number} */ t) => t * U + 8;
/** every door of a place, as it lies there @param {string} id */
export function doorsOf(id) {
  /** @type {any[]} */ const out = [];
  const end = (/** @type {any[]} */ r) => { const R = ROOMS[r[0]], [tx, ty] = R.doors[r[1]], edge = tx === 0 ? -1 : tx === R.w - 1 ? 1 : 0; return { area: r[0], x: edge < 0 ? 44 : edge > 0 ? px(R.w) - 44 : mid(tx), y: px(ty), edge, name: R.name }; };
  const place = (/** @type {any[]} */ a) => ({ area: a[0], x: a[1], y: a[2], edge: 0, label: a[3], name: '' });
  WAYS.forEach((w, i) => {
    const A = w.at ? place(w.at) : end(w.room ?? []), B = w.at ? end(w.room) : end(w.to ?? []);
    for (const [p, q, first] of /** @type {[any, any, boolean][]} */ ([[A, B, true], [B, A, false]])) if (p.area === id) out.push({ ...p, way: i, to: q, label: p.label ?? (w.sky ? 'jump down' : q.label ? 'go out' : 'go in'), need: first ? w.need : undefined, sky: w.sky, far: w.far, skip: w.skip, secret: !!w.secret && first, know: w.know ?? (w.at && !first ? w.at[0] : undefined), story: !!w.at && !first });
  });
  return out;
}
/** a room as an area (area.js) @param {string} id */
function make(id) {
  const R = ROOMS[id], T = THEME[R.theme], w = px(R.w), h = px(R.h), solid = new Uint8Array(R.w * R.h).fill(1);
  const put = (/** @type {number[][]} */ l, /** @type {number} */ v) => { for (const [x, y, a, b] of l) for (let j = y; j < y + b; j++) for (let i = x; i < x + a; i++) if (i >= 0 && j >= 0 && i < R.w && j < R.h) solid[j * R.w + i] = v; };
  put(R.air, 0); put(R.rock ?? [], 1);
  const first = /** @type {number[]} */ (Object.values(R.doors)[0]);
  return {
    id, room: R, theme: R.theme, solid, width: w, height: h, start: Math.max(44, Math.min(w - 44, mid(first[0]))), startY: px(first[1]), exit: null, next: null, music: T.music, broken: !!R.broken, steady: true, lanterns: true, open: !!R.open,
    zones: { rock: { tone: T.rock, top: 'top', pattern: T.pattern, cell: T.cell } }, tones: { top: T.top, copper: '#8a5a3c', iron: '#463a3e' },
    ground: [[0, w, h - 16, 'rock']], ledges: [], rides: [], springs: [], checks: [], power: R.power ? [R.power[0], mid(R.power[1]), px(R.power[2])] : undefined, gears: [],
    ladders: (R.ladders ?? []).map((/** @type {number[]} */ [x, a, b]) => [px(x) + 8, px(a), px(b)]), thorns: (R.thorns ?? []).map((/** @type {number[]} */ [a, b, y]) => [px(a) + 2, px(b) - 2, px(y)]),
    blinks: (R.blinks ?? []).map((/** @type {number[]} */ [x, y, n]) => [px(x), px(y), n]), pistons: (R.pistons ?? []).map((/** @type {number[]} */ [x, y, p]) => [mid(x), px(y), p]), glitches: (R.glitches ?? []).map((/** @type {number[]} */ [a, b, y]) => [px(a) + 8, px(b) - 8, px(y)]),
    flowers: (R.flowers ?? []).map((/** @type {number[]} */ [x, y, a, b]) => [mid(x), px(y), a, b]),
    fires: (R.fires ?? []).map((/** @type {number[]} */ [x, y]) => [mid(x), px(y)]), veils: (R.veil ?? []).map((/** @type {number[]} */ q) => q.map(px)),
    light: { key: { azimuth: 130, elevation: 46, color: T.key, intensity: R.open ? .8 : .4 }, fill: { near: R.open ? .6 : .34, far: R.open ? .7 : .4 }, haze: { color: T.haze, from: .14, to: .5 } },
    /** @param {any} b */
    build(b) {
      b.add('sky', 'sky', b.F(0, 0, 1, 1), T.sky);
      const hump = (/** @type {number} */ s, /** @type {number} */ y, /** @type {number} */ a) => { const o = []; for (let i = 0; i <= 14; i++) o.push([i / 14, y + Math.sin(i * 2.3 + s) * a + Math.sin(i * 5.1 + s) * a * .5]); return [...o, [1, 1], [0, 1]]; };
      b.add('back', 'far', b.FO(hump(1, R.open ? .7 : .42, .08)), T.far, { form: 'relief', pattern: { kind: 'streaks', cell: .04 } });
      b.add('near', 'mid', b.FO(hump(4, R.open ? .84 : .66, .07)), T.mid, { form: 'relief', pattern: { kind: R.open ? 'clumps' : 'courses', cell: .05 } });
      if (!R.open) b.add('vault', 'mid', b.FO([[0, 0], [1, 0], ...hump(2, .14, .05).slice(0, 15).reverse()]), T.mid, { form: 'relief', pattern: { kind: 'courses', cell: .05 } });
      for (const [x, y] of R.lamps) b.lamp(mid(x), px(y), T.lamp, .34);
    },
    story: [...(R.say ?? []).map((/** @type {any[]} */ [, s]) => ({ x: 0, any: true, lines: [[YOU, s]] })), ...(R.hint ? [{ x: 0, any: true, hint: R.hint }] : [])],
    goal: (/** @type {any} */ sim) => sim.ctl.anim.x,
    /** @param {any} sim */ init(sim) { sim.v = {}; sim.objective = ''; sim.uses = R.crow ? [{ x: 312, y: 240, r: 30, label: 'talk to the crow', on: () => true, act: () => sim.talk([['WHITE CROW', 'CAW. Mine. All mine.'], ['WHITE CROW', '...You can fly too?']]) }] : R.ducks ? [{ x: 560, y: 304, r: 14, label: 'read the note', on: () => true, act: () => sim.talk([['NOTE', 'TEST ROOM. Do not ship this. Ducks: 14 of 1.']]) }] : []; },
  };
}
export const ROOM_DEFS = Object.fromEntries(Object.keys(ROOMS).map((id) => [id, make(id)]));
mountServer(ROOM_DEFS.server, mid(ROOMS.server.server[0]), px(ROOMS.server.server[1]));

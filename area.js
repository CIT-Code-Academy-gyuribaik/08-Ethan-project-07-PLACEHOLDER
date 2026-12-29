// @ts-check
// One area of the walk as a scene: what every area shares. The areas differ only in their data and hooks (areas/*.js):
//   init(sim) · update(sim, dt, A) · draw(sim, r, A) · fx(sim, r, A) · ui(sim, ui, u) · art(layer, h) · resume(sim, x) · goal / route (autopilot)
import { STEP, bakeScene, blockoutScene, planGrid, Z, TILE, withUrlEnv, paletteBudget, buildPalette, registerPalette, hexToLinear, createSprite, createPart, shapeOf, formOf, materialOf, shapeFn, shapeRect, formRelief, formPlane, formBevel, formFlat, patternOf, paintSurface, crownMass, createTilemap, createMoverWorld, createPlatformer, createPilot, createVirtualInput, createCamera, createRide, createWind, createLife, createLamp, createCollider, createTriggers, font, FONT_UI, FONT_BOLD, scaleFont } from './engine/pixelcore.js';
import { W, H, S, TAU, CAST_COLORS, CAST_RAMPS, GLITCH, ROSE, OCHRE, ASH, R_DARK, PALE, STEEL, SCARF, MAG, CYAN, WHITE, INK, PLUM, SEA, GOLD, hash, HERO, HERO_H, PEOPLE, here, ST, gearShape, sailShape, DOG } from './kit.js';
import { createMusic } from './music.js';
import { makeBrief } from './areas/builder.js'; import { ROOM_DEFS, ROOMS, POWERS, BACK, LADDER, SPOTS, WAYS, doorsOf } from './world.js'; import { createMoves, carve } from './moves.js'; import { createDress } from './dress.js'; import { paintLooks, createLooks } from './looks.js';
import pRooms from './plans/rooms.json' with { type: 'json' };
import village from './areas/village.js'; import road from './areas/road.js'; import clockworks from './areas/clockworks.js'; import unfinished from './areas/unfinished.js';
import fields from './areas/fields.js'; import twin from './areas/twin.js'; import oldtown from './areas/oldtown.js'; import sea from './areas/sea.js'; import grid from './areas/grid.js';
import desk from './areas/desk.js'; import leak from './areas/leak.js'; import lockdown from './areas/lockdown.js'; import pDesk from './plans/desk.json' with { type: 'json' }; import pLeak from './plans/leak.json' with { type: 'json' }; import pLock from './plans/lockdown.json' with { type: 'json' };
import fair from './areas/fair.js'; import train from './areas/train.js'; import options from './areas/options.js'; import mountain from './areas/mountain.js'; import castle from './areas/castle.js'; import games from './areas/games.js'; import pMountain from './plans/mountain.json' with { type: 'json' }; import pCastle from './plans/castle.json' with { type: 'json' }; import pGames from './plans/games.json' with { type: 'json' }; import pFair from './plans/fair.json' with { type: 'json' }; import pTrain from './plans/train.json' with { type: 'json' }; import pOptions from './plans/options.json' with { type: 'json' };
import roofs from './areas/roofs.js'; import valley from './areas/valley.js'; import folders from './areas/folders.js'; import pRoofs from './plans/roofs.json' with { type: 'json' }; import pValley from './plans/valley.json' with { type: 'json' }; import pFolders from './plans/folders.json' with { type: 'json' };
import testroom from './areas/testroom.js'; import pTestroom from './plans/testroom.json' with { type: 'json' };
import editor from './areas/editor.js'; import pEditor from './plans/editor.json' with { type: 'json' }; import menu from './areas/menu.js'; import pMenu from './plans/menu.json' with { type: 'json' };
import course from './areas/course.js'; import pCourse from './plans/course.json' with { type: 'json' };
import seven from './areas/seven.js'; import pSeven from './plans/seven.json' with { type: 'json' };
import { createFight } from './fight.js'; import { startOver, stepOver, drawOver } from './gameover.js'; import { lv, stepLevel } from './diff.js'; import { tears } from './stuff.js'; import { paintDecor, createDecor } from './decor.js'; import { firesOf, drawFire } from './fire.js';
import pGrid from './plans/grid.json' with { type: 'json' }; import pFields from './plans/fields.json' with { type: 'json' }; import pTwin from './plans/twin.json' with { type: 'json' }; import pOld from './plans/oldtown.json' with { type: 'json' }; import pSea from './plans/sea.json' with { type: 'json' };
import pVillage from './plans/village.json' with { type: 'json' }; import pRoad from './plans/road.json' with { type: 'json' };
import pClock from './plans/clockworks.json' with { type: 'json' }; import pUnfinished from './plans/unfinished.json' with { type: 'json' };

/** @type {Record<string, { def: any, plan: any }>} */
export const AREAS = { menu: { def: menu, plan: pMenu }, editor: { def: editor, plan: pEditor }, course: { def: course, plan: pCourse }, village: { def: village, plan: pVillage }, fields: { def: fields, plan: pFields }, twin: { def: twin, plan: pTwin }, oldtown: { def: oldtown, plan: pOld }, fair: { def: fair, plan: pFair }, train: { def: train, plan: pTrain }, options: { def: options, plan: pOptions }, mountain: { def: mountain, plan: pMountain }, castle: { def: castle, plan: pCastle }, games: { def: games, plan: pGames }, sea: { def: sea, plan: pSea }, road: { def: road, plan: pRoad }, clockworks: { def: clockworks, plan: pClock }, unfinished: { def: unfinished, plan: pUnfinished }, grid: { def: grid, plan: pGrid }, desk: { def: desk, plan: pDesk }, leak: { def: leak, plan: pLeak }, lockdown: { def: lockdown, plan: pLock }, roofs: { def: roofs, plan: pRoofs }, valley: { def: valley, plan: pValley }, folders: { def: folders, plan: pFolders }, testroom: { def: testroom, plan: pTestroom }, seven: { def: seven, plan: pSeven }, ...Object.fromEntries(Object.entries(ROOM_DEFS).map(([id, def]) => [id, { def, plan: /** @type {any} */ (pRooms)[id] }])) };
export const stackDepth = blockoutScene(pVillage, { view: [W, H], figures: false }).stack.depth;
/** what runs now, for the checks */
export const live = { sim: /** @type {any} */ (null), lights: /** @type {any[]} */ ([]) };
const SAVE = 'npc07.story2', END = Math.ceil(HERO_H / 2);
/** what he carries from area to area */
export { forget };
export const RUN = { pixel: false, got: /** @type {Set<string>} */ (new Set()), deaths: 0, started: false, ticks: 0, used: false,
  // the open world: what every place remembers, how far he has been in it, where he has been, the ways and secret walls he found, his moves
  bags: /** @type {Record<string, any>} */ ({}), far: /** @type {Record<string, number>} */ ({}), seen: /** @type {Set<string>} */ (new Set()), ways: /** @type {Set<string>} */ (new Set()), powers: /** @type {Set<string>} */ (new Set()),
  // fire is a thing he carries: one fire lights one lamp (a save point)
  fire: 0, fires: /** @type {Set<string>} */ (new Set()), lit: /** @type {Set<string>} */ (new Set()),
  // the testing panel (panel.js)
  panel: false, test: false, god: false, fly: false, fast: false };
const forget = () => { RUN.pixel = false; RUN.bags = {}; RUN.far = {}; RUN.seen = new Set(); RUN.ways = new Set(); RUN.powers = new Set(); RUN.fire = 0; RUN.fires = new Set(); RUN.lit = new Set(); };
const STORY = ['village', 'fields', 'twin', 'fair', 'train', 'roofs', 'sea', 'mountain', 'valley', 'castle', 'road', 'clockworks', 'oldtown', 'unfinished', 'grid', 'desk', 'leak', 'options', 'folders', 'games', 'lockdown', 'testroom', 'course', 'seven'];
// full stops and commas keep their own space: tucked under a letter they read as part of it
for (const f of [FONT_UI, FONT_BOLD]) for (const k of [...f.kern.keys()]) if ('.,'.includes(String.fromCharCode(k & 0xffff))) f.kern.delete(k);
/** the desktop app (desktop/main.cjs) opens the game with ?release=1 */
export const RELEASE = typeof location !== 'undefined' && new URLSearchParams(location.search).get('release') === '1';
/** key names in prompts become controller buttons while a controller is used @param {string} s @param {any} input */
export const keyNames = (s, input) => input?.lastDevice !== 'gamepad' ? s : s.replace(/\b(SPACE|ARROWS|TAB|ESC|E|Q|C|P|R|M)\b/g, (k) => ({ SPACE: 'A', ARROWS: 'STICK', TAB: 'BACK', E: 'Y', Q: 'LB', C: 'B', P: 'START', R: 'R3', M: 'L3', ESC: 'B' })[k] ?? k);
const OPTS = ['DIFFICULTY', 'MUSIC', 'SOUNDS', 'FULL SCREEN', ...(RELEASE ? ['QUIT GAME'] : [])];
const full = () => typeof document !== 'undefined' && (!!document.fullscreenElement || (typeof screen !== 'undefined' && innerHeight >= screen.height && innerWidth >= screen.width));
const music = createMusic(), BIG = scaleFont(FONT_BOLD, 5), MEDIUM = scaleFont(FONT_BOLD, 3), TEXT = scaleFont(FONT_UI, 2), SMALL = FONT_BOLD;
const WALK = createVirtualInput(['left', 'right', 'up', 'down', 'jump', 'interact', 'confirm', 'dash', 'flute', 'cut']), IDLE = createVirtualInput(['left', 'right', 'up', 'down', 'jump', 'interact', 'confirm', 'dash', 'flute', 'cut']);
/** @returns {{ area: string, x: number, got: string[], deaths: number, ticks?: number, day?: number } | null} */
/** the places in walking order, for the pause screen */
const PLACES = [['village', 'Willowmere'], ['fields', 'The fields'], ['twin', 'Ashbrook'], ['fair', 'The fair'], ['train', 'The night train'], ['roofs', 'The rooftops'], ['sea', 'The sea'], ['mountain', 'The mountain'], ['valley', 'The flower valley'], ['castle', 'The castle'], ['road', 'The old road'], ['clockworks', 'Under the road'], ['oldtown', 'The first village'], ['unfinished', 'The grey place'], ['grid', 'The white grid'], ['desk', 'The paper'], ['leak', 'The torn world'], ['options', 'The settings'], ['folders', 'Between the folders'], ['games', 'The wrong games'], ['lockdown', 'Machine room'], ['testroom', 'The test room'], ['course', 'The test course'], ['seven', 'The new quest giver']];
function loadSave() { try { const d = JSON.parse(localStorage.getItem(SAVE) ?? 'null'); if (d && !(d.area in AREAS) && Array.isArray(d.seen)) { const k = STORY.filter((q) => d.seen.includes(q)).pop() ?? 'village'; d.area = k; d.x = d.far?.[k] ?? AREAS[k].def.start; delete d.y; d.bag = d.bags?.[k]; }      // he saved in a room that is gone
    return d && d.area in AREAS && Number.isFinite(d.x) ? d : null; } catch { return null; } }
const VOICE = /** @type {Record<string, number>} */ ({ YOU: 0x8fe0cc, MIRA: 0xf0a8b0, BRAM: 0xeccc84, TOBB: 0xe4e0e4, TRAVELER: 0xb8c8e0, FILE: CYAN, SYSTEM: MAG, DEV: MAG, 'DEV 2': 0xffa04c, '???': MAG, 'YOU?': MAG, 'YOU.': MAG, NOTE: GOLD, SIGN: GOLD });
const HAIR_PACK = OCHRE, HAIR_TIE = R_DARK[4], BLINK = 264, BLINK_ON = 176;

const other = (/** @type {any} */ a) => a === 'left' ? 'right' : a === 'right' ? 'left' : a;
/** the same keys, left and right changed over @param {any} i */ const SWAP = (i) => new Proxy(i, { get: (t, k) => { const v = t[k]; return typeof v !== 'function' ? v : k === 'axisX' ? () => -t.axisX() : (/** @type {any[]} */ ...a) => v.apply(t, a.map(other)); } });
/** the same keys without a new press: for a second step in one frame @param {any} i */ const HELD = (i) => new Proxy(i, { get: (t, k) => { const v = t[k]; return typeof v !== 'function' ? v : k === 'pressed' || k === 'released' ? () => false : v.bind(t); } });
let shown = '';
/** the devs turn the player's own picture: 'flip' | 'zoom' | '' @param {string} how @param {number} x @param {number} y his place in the frame */
function showPicture(how, x, y) {
  const c = typeof document === 'undefined' ? null : document.getElementById('view'); if (!c?.style || (how === shown && how !== 'zoom')) return; if (how !== shown) c.style.transition = 'transform .45s ease-in-out';
  if (how === 'zoom') { const w = innerWidth, h = innerHeight, d = devicePixelRatio || 1, k = Math.max(1, Math.floor(Math.min(w * d / W, h * d / H))) / d; c.style.transformOrigin = '50% 50%'; c.style.transform = `scale(1.9) translate(${((W / 2 - x) * k * .85).toFixed(1)}px, ${((H / 2 - y) * k * .7).toFixed(1)}px)`; }
  else c.style.transform = how === 'flip' ? 'rotate(180deg) scaleX(-1)' : 'none';
  if (how === 'zoom' && shown === 'zoom') c.style.transition = 'none'; shown = how;
}

/** everything about an area that does not change while it is played @param {string} id */
function prepare(id) {
  const { def, plan } = AREAS[id], slabs = plan.shapes.filter((/** @type {any} */ s) => s.material?.cast === 'slab');
  const B = blockoutScene(plan, { view: [W, H], figures: false });
  const ART = blockoutScene({ ...plan, shapes: plan.shapes.filter((/** @type {any} */ s) => !slabs.includes(s) && !(s.plane === 'fore' && /^(leaf|l)\d/.test(s.id))) }, { view: [W, H], figures: false,
    // walls and houses lie BEHIND what stands in front of them; glowing things nearer, so nothing hides a lamp
    paint: { shapeOf, formOf, materialOf, paintSurface: (/** @type {any} */ pb, /** @type {any} */ sh, /** @type {any} */ f, /** @type {any} */ m, /** @type {any} */ o) => paintSurface(pb, sh, f, m, Math.abs(o.z - Z.SURFACE) < 0.03 ? { ...o, z: m.emis > 0 ? 0.45 : 0.565 } : o) } });
  const GRID = planGrid(plan, [W, H], { slopes: false });
  const PHYS = def.room ? { ...GRID, kinds: new Uint8Array(GRID.kinds.length) } : GRID; if (def.room) { carve(def, PHYS); carve(def, GRID); for (const [x, y, w, h] of def.veils) for (let j = y >> 3; j < (y + h) >> 3; j++) GRID.kinds.fill(1, j * GRID.w + (x >> 3), j * GRID.w + ((x + w) >> 3)); }      // a secret wall: painted as rock, but nothing is there
  for (const G of new Set([GRID, PHYS])) for (const [x, y0, y1] of def.ladders) for (let y = y0; y < y1; y += 8) G.kinds[(y >> 3) * G.w + (x >> 3)] = TILE.LADDER;
  const ramp = (/** @type {string} */ k) => k === 'dark' ? R_DARK : plan.palette.ramps[(plan.shapes.find((/** @type {any} */ s) => s.id === 'tone_' + k) ?? plan.shapes.find((/** @type {any} */ s) => s.id.startsWith('tone_'))).material.ramp];
  const spec = { colors: [...new Set([...B.colors, ...CAST_COLORS])], ramps: [...(def.folk || def.room || !def.nosave ? [...CAST_RAMPS, ROSE, OCHRE, ASH] : CAST_RAMPS), ...(def.hearts ? [GLITCH] : []), ...(def.ramps ?? [])] };
  for (let over = paletteBudget(spec).count - 256; over > 0 && spec.colors.length > 60; over = paletteBudget(spec).count - 256) for (let n = 0; n < over; n++) {      // too many: the closest pairs become one
    let best = 1e9, at = 0; const c = spec.colors, ch = (/** @type {number} */ q, /** @type {number} */ s) => (q >> s) & 255;
    for (let i = 0; i < c.length - CAST_COLORS.length; i++) for (let j = 0; j < i; j++) { const d = Math.abs(ch(c[i], 16) - ch(c[j], 16)) + Math.abs(ch(c[i], 8) - ch(c[j], 8)) + Math.abs(ch(c[i], 0) - ch(c[j], 0)); if (d < best) { best = d; at = i; } }
    c.splice(at, 1);
  }
  registerPalette(id, buildPalette(spec));
  const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: id, areas: [], bloom: def.flat ? { enabled: false } : { halo: 0 }, lights: { dither: 0.02 }, ...(def.flat || def.paper ? {} : { rim: { plane: true, gain: 1.7 }, grade: { ...(B.env?.grade ?? {}), saturation: 1.1, contrast: 1.05 } }) }));
  const lights = B.lamps.map((l, i) => ({ name: `lamp${i + 1}`, ...l, color: hexToLinear(l.color), kind: 'point', intensity: 0.5, soft: true }));
  const gears = (def.gears ?? []).map((/** @type {any[]} */ [x, y, r, teeth, spokes, k, z, rpm, sail]) => {
    const sh = sail ? sailShape(r) : gearShape(r, teeth, Math.max(1, spokes), spokes ? Math.max(3, r * 0.14) : r), art = createSprite(sh.w, sh.h, { z });
    paintSurface(art, sh, formBevel(sh, { width: 1 }), { ramp: ramp(k), body: 2, occ: 0 }, { z }); return { x, y, r, rpm, art, kit: /** @type {any} */ (null) };
  });
  /** @type {any} */
  const ground = { name: 'ground', paint(/** @type {any} */ ctx) {
    const P = ctx.layers.surface, s = ctx.surface, seed = ctx.seed, zoneAt = new Uint8Array(s.w), names = Object.keys(def.zones);
    /** the zone of a solid px: that of the slab it belongs to @param {number} x @param {number} y */
    const own = (x, y) => { for (const [a, b, t, z] of def.ledges) if (x >= a && x < b && y >= t && y < t + 16) return names.indexOf(z); return zoneAt[x]; };
    for (const [a, b, , z] of def.ground) zoneAt.fill(names.indexOf(z), a, b);
    names.forEach((k, i) => {
      const z = def.zones[k], r = plan.palette.ramps[slabs.find((/** @type {any} */ q) => q.id.startsWith(`g_${k}`) || q.id.startsWith(`l_${k}`)).material.ramp], mine = (/** @type {number} */ x, /** @type {number} */ y) => s.solid[y * s.w + x] && own(x, y) === i;
      paintSurface(P, shapeFn(0, 0, s.w, s.h, (x, y) => (mine(x, y) ? 1 : 0)), formRelief({ surface: s, round: 6, bumps: [[0.04, 30], [0.07, 11]], seed }), { ramp: r, body: 1, pattern: patternOf(z.pattern, { cell: z.cell, seed: seed + 1 }), wear: 0.3, occ: 255, seed }, { z: Z.SURFACE });
      paintSurface(P, shapeFn(0, 0, s.w, s.h, (x, y) => (mine(x, y) && s.up[y * s.w + x] <= 3 ? 1 : 0)), formPlane({ pitch: 62 }), { ramp: ramp(z.top), body: 3, pattern: patternOf('boards', { cell: [34, 3], along: 'u', seed }), occ: 255 }, { z: Z.SURFACE, ztest: false });
    });
    const wood = ramp(Object.keys(def.tones)[0]);
    for (const [x, y0, y1] of def.ladders) {
      for (const dx of [-3, 9]) paintSurface(P, shapeRect(x + dx, y0 - 6, 2, y1 - y0 + 6), formFlat(), { ramp: wood, body: 2, occ: 0 }, { z: 0.44 });
      for (let y = y0 - 2; y < y1; y += 6) paintSurface(P, shapeRect(x - 1, y, 10, 2), formFlat(), { ramp: wood, body: 3, occ: 0 }, { z: 0.44 });
    }
    // the gaps: dark, with a broken edge; where the world is a machine, stray code in them
    const solid = def.ground.slice().sort((/** @type {any[]} */ a, /** @type {any[]} */ b) => a[0] - b[0]);
    if (!def.room) for (let i = 0; i < solid.length; i++) {
      const a = solid[i][1], z = i + 1 < solid.length ? solid[i + 1][0] : def.width; if (z - a < 8 || a > (def.codeFrom ?? 1e9) + 200) continue;
      if (def.paper || def.id === 'games') paintSurface(P, shapeFn(a, 290, z - a, 70, (x, y) => (y >= 322 + Math.floor(hash(x >> 3, 4) * 3) * 4 ? 1 : 0)), formFlat(), { ramp: [INK, R_DARK[0]], body: 0, occ: 0, light: { unlit: true } }, { z: 0.5 });
      if (def.specks) for (let k = 0; k < (z - a) / 9; k++) { const x = a + 4 + Math.floor(hash(k, a) * Math.max(1, z - a - 18)), y = 334 + Math.floor(hash(a, k) * 6) * 4; paintSurface(P, shapeRect(x, y, 4 + Math.floor(hash(k, 3) * 9), 2), formFlat(), { ramp: def.torn ? [PLUM, MAG, SEA, CYAN] : [STEEL[0], STEEL[1], STEEL[1], STEEL[2]], body: hash(k, 8) > 0.5 ? 0 : 2, emis: 30, occ: 0 }, { z: 0.49 }); }
    }
    // foliage: real leaf masses. Trees near, a hedge line along the hills behind
    const crowns = makeBrief(def).crowns, rampOf = (/** @type {string} */ k) => plan.palette.ramps[plan.shapes.find((/** @type {any} */ q) => q.id === k).material.ramp];
    crowns.forEach((/** @type {any} */ c, /** @type {number} */ i) => { P.brush({ z: 0.515, occ: 0, emis: 0, mat: null, ztest: true }); crownMass(P, { x: c.x, y: c.y, rx: c.r, ry: c.r * 0.66, ramp: rampOf(i % 3 ? 'tone_leaf' : 'tone_leaf2'), body: 2, clumps: 5, marks: 0.2, gaps: 0.1, seed: seed + i * 13 }); });
    if (def.hedge) { const M = ctx.layers[B.layerOf.mid], mw = B.layerBox[B.layerOf.mid][0]; for (let x = 0, i = 0; x < mw + 40; x += 26 + hash(i, 6) * 26, i++) { const big = hash(i, 8); M.brush({ z: 0.6, occ: 0, emis: 0, mat: null, ztest: false }); crownMass(M, { x, y: 226 + hash(i, 4) * 16 - big * 14, rx: 30 + big * 20, ry: 20 + big * 16, ramp: rampOf(def.hedge), body: 2, clumps: 4, marks: 0.2, seed: seed + i }); } }
    paintLooks(ctx, { def, B, plan, ramp }); paintDecor(ctx, def); def.art?.(P, { ramp });
    if (def.specks) {                                                  // cut machinery far behind, on its own plane
      const M = ctx.layers[B.layerOf.mid], mw = B.layerBox[B.layerOf.mid][0], rm = plan.palette.ramps[plan.shapes.find((/** @type {any} */ q) => q.id === 'works').material.ramp];
      for (let x = 60, i = 0; x < mw; x += 150 + (i * 67) % 90, i++) { const r = 46 + (i * 37) % 44, g = { ...gearShape(r, 18 + (i % 3) * 6, 5 + i % 3, r * 0.16), x: x - r, y: 150 + (i * 53) % 70 - r }; paintSurface(M, g, formBevel(g, { width: 2 }), { ramp: rm, body: 2 }, {}); }
    }
  } };
  const baked = bakeScene({ grid: GRID, layers: B.stack.layers, stages: [...ART.stages, ground], view: [W, H], size: B.size, seed: B.seed });
  return { def, plan, B, GRID, MAP: createTilemap(PHYS, { inset: END }), ENV, lights, gears, baked, ramp };
}

/** @param {any} app @param {string} id @param {any} data */
export function createArea(app, id, data) {
  const K = prepare(id), { def, B, GRID, MAP, ENV, lights, gears, baked, ramp } = K, seed = app.seed, demo = !!app.param('demo', false);
  const cam = createCamera({ viewW: W, viewH: H, seed });
  /** @type {any} */
  const sim = {
    def, cam, music, demo, ramp, app, floorAt,
    /** @param {string} s @param {any} [o] */ sound(s, o) { app.audio.play(s, o); },
    /** @param {string} a */ hit(a) { return !demo && app.input.pressed(a); },
    reset() {
      Object.assign(sim, { t: 0, tick: 0, done: false, doneT: 0, named: false, dead: 0, deadX: 0, deadY: 0, safe: 0, moved: RUN.started, wall: -999, chasing: false, live: !!def.broken, broken: !!def.torn || RUN.seen.has('leak'), bound: false, hold: 0, queue: [], say: null, sayT: 0, sayAge: 0, after: null, after2: null,
        told: new Set(), puffs: /** @type {any[]} */ ([]), stop: 0, toast: '', toastT: 0, cardS: null, fadeT: 0, fadeCb: null, leaving: false, stuck: 0, hop: 0, calm: 0, quiet: 0, frozen: false, grace: 0, sea: 0, paused: false, slow: false, eT: 0, lastGoal: NaN, objective: '', uses: [], v: {}, box: { t: 0, x: 0, y: 0, cool: 1.6, flash: 0 }, cx: 0, cy: 80, cOn: false, saved: null });
      here.map = MAP; live.sim = sim; live.lights = lights;
      sim.world = createMoverWorld(MAP);
      const from = Number.isFinite(data.x) ? data.x : RUN.used ? NaN : Number(app.param('from', NaN)), x0 = Number.isFinite(from) ? from : def.start, foot = Number.isFinite(data.y) ? data.y : def.startY ?? floorAt(x0), y0 = def.arrive === 'fall' && !Number.isFinite(from) ? 60 : foot, new1 = !RUN.seen.has(id), far = Math.max(x0, RUN.far[id] ?? 0);
      if (!def.nosave) RUN.seen.add(id); if (STORY.indexOf(id) > 1 || (id === 'fields' && x0 > def.power[1])) RUN.powers.add('flute'); if (STORY.indexOf(id) > STORY.indexOf('desk') || (id === 'desk' && x0 > def.power[1])) RUN.powers.add('cutter');
      sim.ctl = createPlatformer(sim.world, x0 - 4, y0 - 16, { onEvent: (/** @type {string} */ type, /** @type {any} */ e) => app.events.emit(type, e) });
      sim.rides = def.rides.map((/** @type {any} */ r) => createRide(sim.world, { h: 6, speed: 46, wait: 0.9, ...r }));
      sim.solids = def.blinks.map(() => null);
      sim.zones = createTriggers({ spawn: { x: x0 - 4, y: foot - 16 } });
      sim.lamp = (/** @type {number} */ i) => { const x = def.checks[i], z = sim.zones.add({ id: `c${i}`, kind: 'checkpoint', x, y: 0, w: 12, h: H, spawnX: x, spawnY: floorAt(x) - 16 }); if (x <= x0 + 4 && sim.t === 0) z.taken = true; };
      def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => { if (def.free?.includes(x) || RUN.lit.has(`${id}:${i}`)) sim.lamp(i); });
      sim.fires = firesOf(def).filter((/** @type {any} */ q) => !RUN.fires.has(`${id}:${q.i}`));
      HERO.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1);
      sim.wind = createWind({ x: S.len(8), gust: S.len(12), seed }); ENV.areas.length = 0;
      for (const g of gears) if (g.kit) { g.kit.remove(); g.kit = null; }
      sim.life = createLife({ wind: sim.wind, events: app.events, collider: createCollider({ tilemap: MAP }), view: [W, H], seed, layers: B.stack });
      for (const g of gears) g.kit = sim.life.add(createPart({ layer: baked.buffers.surface, name: 'surface', art: g.art, x: g.x, y: g.y, pivot: [g.r, g.r], angles: 48, mode: 'z' }));
      lights.forEach((l, i) => { sim.life.add(createLamp({ x: l.x, y: l.y, color: l.color, intensity: l.intensity, soft: true, radius: l.radius, model: 'steady', important: i < 3, name: l.name })); });
      cam.setScene({ pxW: GRID.pxW, pxH: GRID.pxH }); cam.snap(sim.ctl.body);
      sim.data = data; sim.over = null; sim.modal = false; sim.marks = []; sim.trail = []; sim.dog = null; sim.boss = null; sim.puz = null; sim.cine = null; sim.bars = 0; sim.look = { x: 0, y: 0, w: 8, h: 16, vx: 0, vy: 0, facing: 1, onGround: true, grounded: true };
      sim.items = (def.items ?? []).map((/** @type {any} */ q) => ({ ...q, got: false }));
      sim.gates = (def.gates ?? []).map((/** @type {number[]} */ [x, y, w, h]) => sim.world.addSolid(x, 0, w, y + h));
      sim.saveX = x0; sim.saveY = data.y; sim.map = false; sim.told0 = RUN.bags[id]?.told; sim.tune = 0; sim.ghost = []; sim.shut = 0;
      sim.moves = createMoves(sim.ctl, RUN.powers, def.flowers ?? []); sim.moves.on = (/** @type {string} */ k) => {
        if (k === 'pull') { music.flute([5, 8], .07); sim.tune = .5; } else if (k === 'tune') { if (sim.tune <= 0) { music.flute([3, 5, 8, 7, 5], .14); sim.tune = 1; } }
        else if (k === 'fling') { sim.sound('whoosh'); sim.sound('jump', { pitch: 1.3 }); cam.addTrauma(.2); } else if (k === 'dash') sim.sound('dash'); else sim.sound('jump', { pitch: 1.5 }); };
      sim.fight = null; sim.pens = null; sim.dress = createDress(sim, def, floorAt); music.mode(def.music); def.init?.(sim); if (+app.param('pixel', 0)) RUN.pixel = true;   // test: ?pixel=1 as if he had taken Pixel
      if (RUN.pixel && !sim.dog && !def.nosave) sim.dog = { x: x0 - 20, y: floorAt(Math.max(4, x0 - 20)), vx: 0, dir: 1 };   // Pixel comes along (server.js)
      sim.fight = createFight(sim, def, RUN);
      def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => { if (!def.free?.includes(x)) sim.uses.push({ x: x + 4, y: floorAt(x), r: 16, label: RUN.fire ? 'light the lamp' : 'this lamp needs a fire', on: () => !RUN.lit.has(`${id}:${i}`) && !sim.boss?.on && !sim.chasing, get label2() { return RUN.fire; }, act: () => sim.light(i) }); });
      sim.folk = (def.folk ?? []).map((/** @type {any} */ f) => ({ ...f, at: f.x, dir: 1, rest: 0, walk: 0 }));
      for (const f of sim.folk) sim.uses.push({ get x() { return f.at; }, r: f.act ? 18 : 15, folk: !f.act, label: `talk to ${f.name[0] + f.name.slice(1).toLowerCase().replace(/ (.)/, (/** @type {string} */ m) => m.toUpperCase())}`, on: () => f.gone !== true, act: () => f.act ? f.act(sim, f) : sim.talk(f.say[Math.min(f.say.length, sim.v.day ?? 1) - 1]) });
      if (Number.isFinite(from)) { if (data.bag) { for (const k of def.keep ?? []) if (k in data.bag) sim.v[k] = data.bag[k]; sim.items.forEach((/** @type {any} */ q, /** @type {number} */ i) => { q.got = !!data.bag.items?.[i]; }); sim.v.goal?.(); } def.resume?.(sim, far); for (const l of def.story) if (def.room ? !new1 : l.x <= far) sim.told.add(l); if (sim.dog && sim.dog.to === undefined) { sim.dog.x = x0 - 20; sim.dog.y = floorAt(Math.max(4, x0 - 20)); } }
      sim.fight.start(x0 > def.start + 4 ? far : x0);
      // the ways out of here that are not the story's own
      sim.doors = doorsOf(id); for (const d of sim.doors) if (!d.edge) sim.uses.push({ x: d.x, y: d.y, r: d.secret ? 6 : 13, door: d, label: d.label, on: () => sim.canGo(d), act: () => sim.through(d) });
      if (LADDER[id]) { const [x, label, to, tx] = LADDER[id]; sim.uses.push({ x, y: floorAt(x), r: 13, label, on: () => true, act: () => sim.go({ area: to, x: tx }) }); }
      if (def.room && Number.isFinite(from)) { sim.card(def.room.name, '', 1.9); if (new1 && [...RUN.seen].filter((k) => k in ROOMS).length === 1) sim.hint('A hidden place! Press TAB to see your map.'); }
      if (id === 'grid' && [...RUN.powers].some((k) => k !== 'flute')) sim.hint('Your moves do not work here.');
      if (id === 'menu' && !RUN.started && !demo) sim.saved = loadSave();
      sim.plan();
    },
    // ---- what the areas call ------------------------------------------------------------------------------------
    /** he stops and listens; SPACE goes on @param {any[][]} l */
    talk(l) { sim.queue = l.slice(); sim.say = null; sim.hold = l.length; sim.after = null; },
    /**
     * A cutscene: steps one after another. { say: [[who, text]…] } · { cam: x, t } the camera glides there · { cam: 'hero', t } ·
     * { walk: x } he goes there by himself · { wait: s } · { do: fn } · { until: fn }. SPACE hurries a wait or a glide.
     * @param {any[]} list @param {() => void} [end]
     */
    scene(list, end) { sim.cine = { list, i: -1, t: 0, end, from: 0 }; sim.look.x = cam.x + W / 2; sim.look.y = sim.ctl.body.y; sim.look.on = false; sim.objectiveOff = true; sim.nextStep(); },
    nextStep() {
      const c = sim.cine; c.i++; c.t = 0; const s = c.list[c.i]; for (const k of ['left', 'right']) WALK.set(k, false);
      if (!s) { sim.cine = null; sim.calm = 10; sim.quiet = 30; c.end?.(); return; }
      if (s.say) sim.talk(s.say); if (s.do) s.do(); if (s.cam !== undefined) { if (!sim.look.on) { sim.look.x = cam.x + W / 2 - 4; sim.look.on = true; } c.from = sim.look.x; }
    },
    /** @param {number} dt @param {any} A */
    play(dt, A) {
      const c = sim.cine; sim.bars = Math.max(0, Math.min(1, sim.bars + (c ? dt : -dt) * 2.5)); if (!c) return;
      c.t += dt; const s = c.list[c.i], rush = sim.hit('confirm') && c.t > 0.2;
      if (s.say) { if (sim.hold <= 0) sim.nextStep(); }
      else if (s.cam !== undefined) { const to = s.cam === 'hero' ? A.x - 4 : s.cam, u = rush ? 1 : Math.min(1, c.t / (s.t ?? 1.5)), e = u * u * (3 - 2 * u); sim.look.x = c.from + (to - c.from) * e; if (u >= 1) { if (s.cam === 'hero') sim.look.on = false; sim.nextStep(); } }
      else if (s.walk !== undefined) { const d = s.walk - A.x; if (Math.abs(d) < 4 || c.t > 16) { WALK.set('jump', false); sim.nextStep(); } else { WALK.set('right', d > 0); WALK.set('left', d < 0); c.stop = A.grounded && Math.abs(A.vx) < 6 ? (c.stop ?? 0) + 1 : 0; WALK.set('jump', c.stop > 8 || A.vy < 0); } }
      else if (s.until) { if (s.until()) sim.nextStep(); }
      else if (s.do || rush || c.t >= s.wait) sim.nextStep();
    },
    /** a tip at the bottom of the screen @param {string} s */ hint(s) { sim.toast = s; sim.toastT = 6; sim.tip = true; },
    /** a line while he walks @param {any[]} l */
    tell(l) { if (sim.hold > 0) sim.queue.push(l); else { if (sim.queue.length > 1) sim.queue.length = 1; sim.queue.push(l); if (sim.say) sim.sayT = Math.min(sim.sayT, 0.8); } },
    /** @param {string} a @param {string} [b] @param {number} [d] @param {boolean} [big] */
    card(a, b = '', d = 2.4, big = false) { sim.cardS = { a, b, t: 0, d, big }; },
    /** @param {() => void} cb */ fade(cb) { sim.fadeT = 1; sim.fadeCb = cb; },
    /** @param {number} x @param {number} y his feet @param {boolean} [keep] no cut @param {number} [_face] */
    place(x, y, keep = false, _face) { sim.ctl.place(x - 4, y - 16); if (!keep) { HERO.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1); cam.snap(sim.look.on ? sim.look : sim.ctl.body); } },
    /** a shut gate opens @param {number} i */
    /** a gate comes back (a door on a timer) @param {number} i */ close(i) { if (sim.gates[i]) return; const [x, y, w, h] = def.gates[i]; sim.gates[i] = sim.world.addSolid(x, 0, w, y + h); sim.sound('land_hard'); cam.addTrauma(0.15); },
    /** Pixel comes along from now on (the server hack in the old town) */ keepPixel() { RUN.pixel = true; sim.save(sim.ctl.anim.x, sim.ctl.anim.y); }, hasPixel: () => RUN.pixel,
    open(i) { if (!sim.gates[i]) return; sim.world.removeSolid(sim.gates[i]); sim.gates[i] = null; sim.sound('land_hard'); cam.addTrauma(0.15); { const [x, y, w, h] = def.gates[i]; sim.puff(x + w / 2, y + h, 10); } },   // dust where the gate was
    /** a searchlight's place, k ticks from now @param {number} i */
    beam(i, k = 0) { const [x0, x1, v] = def.beams[i], T = (x1 - x0) / v, u = ((sim.tick + k) / 60 / T) % 2; return Math.round(x0 + (u < 1 ? u : 2 - u) * (x1 - x0)); },
    /** @param {number} x under a roof */ covered(x) { return def.covers.some((/** @type {number[]} */ c) => x > c[0] && x < c[1]); },
    /** the sea's height: low, a warning swell, high, gone again */
    tide(k = 0) { const u = (sim.sea + k) % 600; if (!sim.v.tide) return 352; return Math.round(u < 360 ? 346 : u < 420 ? 346 - Math.abs(Math.sin((u - 360) / 60 * Math.PI * 2)) * 10 : u < 450 ? 346 - (u - 420) / 30 * 66 : u < 530 ? 280 + Math.round(Math.sin(u / 9) * 2) : 280 + (u - 530) / 70 * 66); },
    /** the developer's pointer goes there @param {number} x @param {number} y */ point(x, y) { sim.px = x; sim.py = y; },
    leave(/** @type {string} */ to = def.next, /** @type {any} */ fade = null) {
      if (sim.leaving) return; sim.leaving = true; RUN.started = true; if (to === def.next) RUN.far[id] = Math.max(RUN.far[id] ?? 0, def.exit ?? Math.round(sim.ctl.anim.x)); sim.pack();
      const back = RUN.seen.has(to) && to !== 'grid'; app.switchTo(to, back ? { x: AREAS[to].def.start, bag: RUN.bags[to], day: 2, via: true } : {}, fade ?? (id === 'clockworks' ? { out: 24, hold: 4, in: 24, color: 0xffe6b0 } : { out: 10, hold: 2, in: 14 })); },
    /** what this place must remember */ pack() { if (id !== 'grid') RUN.bags[id] = sim.bag(); },
    bag() { return def.keep || sim.items.length ? { items: sim.items.map((/** @type {any} */ q) => q.got), ...Object.fromEntries((def.keep ?? []).map((/** @type {string} */ k) => [k, sim.v[k]])) } : undefined; },
    /** he gives a lamp its fire @param {number} i */
    /** game feel: little pixel puffs (dust when he jumps and lands, sparks at a lamp) @param {number} x @param {number} y @param {number} n @param {string} [k] */
    puff(x, y, n, k = 'dust') { if (sim.puffs.length > 120) return; for (let i = 0; i < n; i++) { const a = k === 'spark' ? i / n * TAU : Math.PI + (i / Math.max(1, n - 1)) * Math.PI, v = k === 'spark' ? 70 + hash(i, sim.tick) * 60 : 30 + hash(i, sim.tick) * 40; sim.puffs.push({ x: x + (k === 'dust' ? (i / Math.max(1, n - 1) - .5) * 14 : 0), y, vx: Math.cos(a) * v, vy: k === 'spark' ? Math.sin(a) * v - 30 : -8 - hash(i + 3, sim.tick) * 22, t: k === 'spark' ? .55 : .38, k }); } },
    light(i) { if (RUN.lit.has(`${id}:${i}`)) return; if (RUN.fire < 1) { sim.sound('error'); sim.hint('You need a fire. They burn in dangerous places!'); return; } RUN.fire--; RUN.lit.add(`${id}:${i}`); sim.lamp(i); { const A = sim.ctl.anim; sim.puff(A.x, A.y - 20, 22, 'spark'); } sim.sound('ignite'); sim.sound('power_up'); sim.cam.addTrauma(.15); sim.hint('The lamp burns. You will come back here.'); },
    /** somewhere else, by a way of his own @param {{ area: string, x: number, y?: number }} q */
    /** straight to another area with the data it should get @param {string} to @param {any} data @param {any} fade */ swap(to, data, fade) { if (sim.leaving) return; sim.leaving = true; app.switchTo(to, data, fade); },
    go(q) { if (sim.leaving || sim.dead > 0) return; sim.leaving = true; RUN.started = true; sim.pack(); sim.sound('whoosh', { gain: .5 }); app.switchTo(q.area, { x: q.x, y: q.y, bag: RUN.bags[q.area], day: 2, via: true }, { out: 10, hold: 2, in: 14 }); },
    /** is this spot still behind a secret wall? @param {number} x @param {number} y */ hidden(x, y) { return !!def.veils?.length && !RUN.ways.has(`${id}:veil`) && def.veils.some((/** @type {number[]} */ [a, b, w, h]) => x > a && x < a + w && y > b && y <= b + h); },
    /** does he know this way at all? @param {any} d */ canGo(d) { return !sim.hidden(d.x, d.y) && !sim.boss?.on && !sim.chasing && !(d.need && !RUN.powers.has(d.need)) && (id !== 'village' || sim.v.step === 'free'); },
    /** some ways open only from the other side, once he has been there @param {any} d */ locked(d) { return (d.know && !RUN.seen.has(d.know)) || (d.far && d.story && (RUN.far[d.to.area] ?? 0) < d.to.x - 60); },
    /** @param {any} d */ through(d) { if (sim.locked(d)) { if (sim.shut <= 0) { sim.shut = 2; sim.sound('error'); sim.hint('It is shut. It opens from the other side.'); } return; } RUN.ways.add(String(d.way)); sim.go(d.to); },
    /** the open sides of a room, and back through the story @param {number} dt @param {any} A */
    sides(dt, A) {
      sim.shut = Math.max(0, sim.shut - dt); if (sim.t < .4 || sim.bound || sim.leaving) return;
      for (const d of sim.doors) { if (!d.secret && Math.abs(A.x - d.x) < 70 && Math.abs(A.y - d.y) < 60 && sim.canGo(d)) RUN.ways.add(String(d.way)); if (d.edge && Math.abs(A.y - d.y) < 60 && (d.edge < 0 ? A.x < 26 : A.x > def.width - 26)) sim.through(d); }
      if (BACK[id] && A.x < 24 && !sim.chasing && !sim.boss?.on) { const [area, x] = BACK[id]; sim.go({ area, x }); }
      for (let i = 0; i < (def.veils ?? []).length; i++) { const [x, y, w, h] = def.veils[i], k = `${id}:veil`; if (!RUN.ways.has(k) && A.x > x && A.x < x + w && A.y > y && A.y - 8 < y + h) { RUN.ways.add(k); sim.sound('ui_open'); sim.sound('pickup', { pitch: .7 }); } }
      for (const [a, b, y, p, s] of def.room?.tips ?? []) if (RUN.powers.has(p) && sim.toastT <= 0 && A.grounded && A.x > a * 16 && A.x < b * 16 && Math.abs(A.y - y * 16) < 20 && (sim.wait = (sim.wait ?? 0) + dt) > 2) { sim.wait = 0; sim.hint(s); }      // he stands there and thinks: say it again
      const q = def.power; if (q && !RUN.powers.has(q[0]) && Math.abs(A.x - q[1]) < 14 && Math.abs(A.y - q[2]) < 26) { RUN.powers.add(q[0]); const p = POWERS[q[0]]; sim.sound('power_up'); cam.addTrauma(.2); sim.card(p.name, '', 2.6); sim.hint(p.tip); if (q[0] === 'flute') music.flute([1, 3, 5, 8], .16); sim.save(sim.saveX, sim.saveY); }
    },
    /** the last card, for now */ theEnd() { sim.named = true; sim.queue = []; sim.say = null; music.mode('end'); sim.done = true; sim.doneT = 10; sim.leaving = false; if (!demo && !RUN.test) try { localStorage.removeItem(SAVE); } catch { /* private mode */ } },
    /** @param {string} why */
    die(why) { if (RUN.fly || (RUN.god && why !== 'fall')) return; if (why !== 'fall' && (sim.frozen || sim.grace > 0)) return; if (sim.dead > 0 || (sim.safe > 0 && why !== 'fall') || sim.done || sim.leaving) return; if (sim.fight?.hurt(why)) { sim.stop = .07; return; } sim.dead = 0.6; sim.stop = .1; if (def.hearts && !sim.redo) startOver(sim, RUN.deaths); sim.redo = false; sim.why = why; RUN.deaths++; sim.deadX = sim.ctl.anim.x; sim.deadY = Math.min(GRID.pxH - 8, sim.ctl.anim.y); sim.sound(sim.broken ? 'error' : 'hurt'); },
    /** @param {any} fx @param {number} cx @param {number} cy @param {boolean} flash */
    marquee(fx, cx, cy, flash) {
      const x = cx - 24, y = cy - 28, col = flash ? WHITE : MAG, ph = Math.floor(sim.tick / 4) % 6;
      if (flash) fx.rect(x, y, 48, 56, WHITE, 0.75); else for (let j = 4; j < 56; j += 6) fx.rect(x + 2, y + j, 44, 1, MAG, 0.6);
      for (let i = -ph; i < 48; i += 6) { const a = Math.max(0, i), w = Math.min(48, i + 4) - a; if (w > 0) { fx.rect(x + a, y, w, 1, col, 1); fx.rect(x + 48 - a - w, y + 55, w, 1, col, 1); } }
      for (let i = -ph; i < 56; i += 6) { const a = Math.max(0, i), h = Math.min(56, i + 4) - a; if (h > 0) { fx.rect(x + 47, y + a, 1, h, col, 1); fx.rect(x, y + 56 - a - h, 1, h, col, 1); } }
    },
    // ---- hazards that keep their own time ---------------------------------------------------------------------------
    /** @param {number} i */ glitch(i, k = 0) { const [x0, x1, y] = def.glitches[i], T = (x1 - x0) / (def.quick ?? 70), u = ((sim.t + k) / T + i * 0.37) % 2; return { x: x0 + Math.floor((u < 1 ? u : 2 - u) * (x1 - x0) / 2) * 2, y }; },
    /** waits up, slams, rests, winds back up @param {number} i */
    piston(i) {
      const [, floor, ph] = def.pistons[i], P = 120, k = (sim.tick + Math.round(ph * P)) % P, up = floor - 92;
      return { tip: Math.min(floor, k < 56 ? up : k < 63 ? up + Math.round((k - 55) / 8 * 92) : k < 84 ? floor : up + 2 * Math.round((P - k) / (P - 84) * 46)), hit: k === 63, safe: k < 56 ? (56 - k) / 60 : 0 };
    },
    // ---- the autopilot ------------------------------------------------------------------------------------------------
    plan() {
      if (!demo) return; const R = sim.rides, at = sim.ctl.anim.x, goal = def.goal(sim); sim.lastGoal = goal;
      const under = (/** @type {number} */ i) => ({ run: (/** @type {any} */ p, /** @type {any} */ h) => { const x = def.pistons[i][0], go = h.anim.x > x - 34 || sim.piston(i).safe > 0.85; p.input.set('right', h.anim.x < x - 40 || go); p.input.set('left', false); return h.anim.x > x + 22; } });
      const blink = () => ({ run: (/** @type {any} */ p) => { p.input.set('right', false); p.input.set('left', false); return sim.tick % BLINK < 5; } });
      const hold = (/** @type {number} */ x) => ({ run: (/** @type {any} */ p, /** @type {any} */ h) => { const on = h.anim.x < x || !h.anim.grounded; p.input.set('right', on); p.input.set('left', false); return !on; } });
      const still = (/** @type {() => boolean} */ go) => ({ run: (/** @type {any} */ p) => { p.input.set('right', false); p.input.set('left', false); return go(); } });
      const ebb = () => still(() => { const u = sim.sea % 600; return u > 575 || u < 60; });
      /** from roof to roof while the light is elsewhere */
      const sneak = (/** @type {number} */ i, /** @type {number} */ x) => { let off = false; return { run: (/** @type {any} */ p, /** @type {any} */ h) => {
        if (!off) { off = true; for (let k = 0; k < 400; k++) { const q = h.anim.x + Math.max(0, k - 8) * 2; if (q > x) break; if (!sim.covered(q) && Math.abs(sim.beam(i, k) - q) < 72) { off = false; break; } } }
        p.input.set('right', off && h.anim.x < x); p.input.set('left', false); return h.anim.x >= x; } }; };
      const way = (def.route?.({ R, under, blink, hold, ebb, sneak, sim }) ?? []).filter((/** @type {any[]} */ q) => q[0] === Infinity || (q[0] > at && q[0] <= goal)).map((/** @type {any[]} */ q) => q[1]); sim.routed = way.length > 0;
      sim.pilot = createPilot(sim.ctl, [...way, { to: goal }], { actions: ['cut', 'up', 'down'], onEvent: (/** @type {string} */ t) => { if (t === 'stuck') sim.stuck++; } });
    },
    /** @param {number} dt @param {any} A */
    drive(dt, A) {
      if (sim.boss?.on) { sim.boss.bot(sim.pilot.input, A); sim.fought = true; return; }
      if (sim.fought) { sim.fought = false; for (const k of ['left', 'right', 'jump']) sim.pilot.input.set(k, false); sim.plan(); }
      if (def.bot?.(sim, sim.pilot.input, A)) { sim.botted = true; return; }
      if (sim.fight.bot(sim.pilot.input, A)) { sim.botted = true; return; } if (sim.botted) { sim.botted = false; sim.plan(); }
      const g = def.goal(sim); if (Math.abs(g - sim.lastGoal) > 3 && (!sim.routed || sim.pilot.done)) sim.plan();
      sim.pilot.update(dt); sim.puz?.bot?.(A);
      const fl = sim.moves.pull < 0 ? sim.moves.near() : -1; if (fl >= 0 && RUN.powers.has('flute') && A.grounded && !def.flowers[fl][4] && def.flowers[fl][0] - A.x < 70) sim.moves.play();
      if (A.grounded && sim.hop <= 0) {
        def.glitches.forEach((/** @type {any} */ _q, /** @type {number} */ i) => { if (!sim.live) return; const q = sim.glitch(i), d = q.x - A.x; if (d > 8 && d < 42 - (sim.glitch(i, .32).x - q.x) && Math.abs(q.y - A.y) < 30) sim.hop = 18; });
        for (const [x0, , y] of def.thorns) { const d = x0 - A.x; if (d > 0 && d < 16 && Math.abs(y - A.y) < 20) sim.hop = 18; }
      }
      if (sim.hop > 0) { sim.hop--; sim.pilot.input.set('jump', sim.hop > 0); sim.pilot.input.update(); }
    },
    // ---- one tick ---------------------------------------------------------------------------------------------------------
    /** @param {number} dt @param {any} input */
    step(dt, input) {
      for (const q of sim.puffs) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .9; if (q.k === 'spark') q.vy += 160 * dt; else q.vy *= .9; } if (sim.puffs.length) sim.puffs = sim.puffs.filter((/** @type {any} */ q) => q.t > 0);
      sim.t += dt; sim.tick++; if (sim.tick === +app.param('die', 0)) { sim.safe = 0; sim.die('fall'); }   // test: die at this tick (shows GAME OVER where he has hearts)
      if (sim.tick === +app.param('pause', 0)) { sim.paused = true; sim.opt = +app.param('opt', 0); }   // test: open the pause screen at this tick
 sim.toastT = Math.max(0, sim.toastT - dt); if (!sim.done) RUN.ticks++;
      const { world, ctl, life } = sim, A = ctl.anim; sim.tune = Math.max(0, sim.tune - dt);
      for (const g of gears) if (Math.abs(g.x - cam.x - W / 2) < W) g.kit.turnTo(Math.sign(g.rpm) * Math.floor(sim.tick / Math.round(75 / Math.abs(g.rpm))) * 7.5);
      if (sim.cardS && (sim.cardS.t += dt) > sim.cardS.d) { sim.cardS = null; const f = sim.after2; sim.after2 = null; f?.(); }
      if (sim.fadeT > 0) { const b = sim.fadeT; sim.fadeT -= dt; if (b > 0.5 && sim.fadeT <= 0.5) { sim.fadeCb?.(); sim.fadeCb = null; } }
      sim.speak(dt, A); sim.stroll(dt, A); sim.play(dt, A);
      const frozen = sim.hold > 0 || !!sim.cine || sim.fadeT > 0.35 || (sim.cardS && sim.cardS.big);
      if (sim.frozen && !frozen) sim.grace = 0.8; else sim.grace -= dt; sim.frozen = !!frozen; if (!frozen) sim.sea++;      // nothing hurts while he listens, nor right after
      if (sim.dead > 0) {
        if (sim.over) stepOver(sim, dt, app.input, demo, () => { sim.leaving = true; RUN.started = false; app.switchTo('menu'); }); else sim.dead -= dt;
        if (sim.dead <= 0) { sim.zones.respawn(ctl.body); ctl.place(ctl.body.x, ctl.body.y); sim.moves.reset(); if (demo) sim.calm = RUN.deaths * 17 % 60; sim.fight.respawn(); sim.safe = 1.1; sim.box.t = 0; sim.box.cool = 1.6; if (sim.v.boxes) sim.v.boxes = []; if (sim.boss && !sim.boss.won) { sim.boss.reset(); if (sim.music) sim.music.mode(def.music); } if (sim.chasing) sim.wall = Math.min(sim.wall, ctl.body.x - 230); HERO.reset(A.x, A.y, 1); cam.snap(sim.look.on ? sim.look : ctl.body); sim.hop = 0; if (sim.dog && sim.dog.to === undefined) { sim.dog.x = A.x - 22; sim.dog.y = floorAt(Math.max(4, A.x - 22)); sim.trail.length = 0; } sim.plan(); }
      } else if (!sim.done) {
        sim.safe = Math.max(0, sim.safe - dt); world.update(dt); for (const r of sim.rides) r.update(dt);
        def.blinks.forEach((/** @type {number[]} */ [x, y, w], /** @type {number} */ i) => { const on = (sim.live || def.steady) && sim.tick % BLINK < BLINK_ON; if (on && !sim.solids[i]) sim.solids[i] = world.addSolid(x, y, w, 6, { oneWay: true }); else if (!on && sim.solids[i]) { world.removeSolid(sim.solids[i]); sim.solids[i] = null; } });
        const still = frozen || sim.bound || sim.leaving || sim.calm > 0; sim.calm--;
        if (still) { IDLE.update(); WALK.update(); } else if (demo) sim.drive(dt, A);
        const hand = still ? (sim.cine ? WALK : IDLE) : demo ? sim.pilot.input : sim.v.mod === 'swap' ? SWAP(input) : input; sim.moves.off = !!def.paper || sim.v.tug === 2 || still; sim.moves.mute = !!def.paper; sim.moves.before(dt, demo ? IDLE : hand);
        if (RUN.fly && !still) { const v = input.down('dash') ? 9 : 4.5, x = Math.max(16, Math.min(def.width - 24, ctl.body.x + input.axisX() * v)), y = Math.max(2, Math.min(GRID.pxH - 24, ctl.body.y + input.axisY() * v)); ctl.place(Math.round(x), Math.round(y)); } else ctl.update(dt, hand);
        if (ctl.body.y < 0) { ctl.body.moveY(-ctl.body.y); ctl.vy = Math.max(0, ctl.vy); }
        if (demo) def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => { if (Math.abs(A.x - x) < 8 && !def.free?.includes(x) && !RUN.lit.has(`${id}:${i}`)) { RUN.fire++; sim.light(i); } });
        if (!frozen && !sim.leaving) sim.fight.update(dt, A, hand); else sim.fight.t = 0;
        sim.fires = sim.fires.filter((/** @type {any} */ q) => { if (Math.abs(q.x - A.x) > 13 || Math.abs(q.y - A.y + 12) > 19) return true; RUN.fire++; RUN.fires.add(`${id}:${q.i}`); sim.puff(q.x, q.y - 8, 14, 'spark'); sim.sound('ignite'); sim.sound('pickup', { pitch: .7 }); sim.hint(RUN.fires.size === 1 ? 'A FIRE! Carry it to a lamp and press E to light it.' : 'You took the fire.'); return false; });
        if (sim.moves.dash > 0 || sim.moves.pull >= 0 || sim.moves.flung > 6) sim.ghost.push([Math.round(A.x), Math.round(A.y), .22]); for (const g of sim.ghost) g[2] -= dt; if (sim.ghost.length && sim.ghost[0][2] <= 0) sim.ghost.shift();
        sim.zones.update(ctl.body, sim.touch);
        if (Math.abs(A.x - def.start) > 12) sim.moved = RUN.started = true;
        if (ctl.body.y > GRID.pxH + 20 && !(def.falls && A.x > def.falls)) { sim.safe = 0; sim.die('fall'); }
        if (sim.live) for (let i = 0; i < def.glitches.length; i++) { const g = sim.glitch(i); if (!frozen && Math.abs(A.x - g.x) < 10 && A.y > g.y - 13 && A.y - 18 < g.y) sim.die('glitch'); }
        for (const [a, b, y] of def.thorns) if (A.x > a - 2 && A.x < b + 2 && A.y > y - 9 && A.y < y + 4) sim.die('thorns');
        for (let i = 0; i < def.pistons.length; i++) { const p = sim.piston(i), x = def.pistons[i][0]; if (Math.abs(A.x - x) < 17 && A.y - 22 < p.tip && A.y > p.tip - 60) sim.die('crushed'); if (p.hit && Math.abs(A.x - x) < 260) { sim.sound('land_hard', { x, y: p.tip }); cam.addTrauma(0.18); } }
        for (const [x, y, p] of def.springs ?? []) if (Math.abs(A.x - x) < 15 && A.y > y - 10 && A.y < y + 3 && ctl.vy >= 0) { ctl.vy = -p; sim.sound('jump', { pitch: 1.5 }); sim.sprung = { x, t: sim.tick }; }
        for (const q of sim.items) if (!q.got && Math.abs(A.x - q.x) < 15 && Math.abs(A.y - 12 - q.y) < 24 && (!q.on || q.on(sim))) { q.got = true; sim.sound('pickup'); def.got?.(sim, q); sim.save(sim.saveX); }
        if (!frozen) for (let i = 0; i < (def.beams ?? []).length; i++) { const [x0, x1] = def.beams[i]; if (A.x > x0 - 30 && A.x < x1 + 30) { const q = sim.beam(i); sim.cOn = true; sim.point(q - 2, 6); if (Math.abs(A.x - q) < 20 && !sim.covered(A.x)) sim.die('found'); } }
        if (def.tides && !frozen && A.y > sim.tide() + 10) sim.die('wave');
        sim.follow(A);
        if (!frozen) { sim.use(dt, A); sim.hunt(dt, A); sim.sides(dt, A); }
        if (sim.boss && !frozen) sim.boss.update(dt * lv().speed, A);
        if (sim.puz && !frozen) sim.puz.update(dt, A);
        def.update?.(sim, dt, A);
        if (def.exit && A.x > def.exit && !sim.leaving) sim.leave();
      } else { sim.doneT += dt; }
      const k = Math.min(1, dt * 6); sim.cx += ((sim.px ?? A.x + 46) - sim.cx) * k; sim.cy += ((sim.py ?? 120) - sim.cy) * k;
      HERO.update(dt, A, sim.wind.sample); life.actor(ctl.body, A.vx, A.vy); life.update(dt, cam); cam.update(dt, sim.look.on ? sim.look : ctl.body);
    },
    /** the story: lines by place, and the one being said @param {number} dt @param {any} A */
    speak(dt, A) {
      if (sim.hold <= 0 && !sim.cine && !sim.done && !sim.cardS?.big) for (const s of def.story) if (!sim.told.has(s) && (s.any || (A.x >= s.x && A.x < s.x + 400)) && (s.when !== 'broken' || sim.live) && sim.dead <= 0 && (!s.hold || A.grounded)) { sim.told.add(s); if (s.hint) sim.hint(s.hint); else if (s.hold) sim.talk(s.lines); else { sim.queue.length = 0; for (const l of s.lines) sim.queue.push(l); if (sim.say) sim.sayT = Math.min(sim.sayT, 0.7); } }
      if (sim.say) {
        const len = sim.say[1].length, shown = sim.sayAge * 46; sim.sayAge += dt; sim.sayT -= dt;
        if (shown < len && sim.tick % 5 === 0) sim.sound('blip', { gain: 0.16, pitch: sim.say[0] === 'DEV' || sim.say[0] === 'YOU?' || sim.say[0] === 'YOU.' ? 0.6 : sim.say[0] === 'DEV 2' ? 0.75 : sim.say[0] === 'YOU' ? 1 : 1.3 });
        const press = sim.sayAge > (sim.slow ? 1.3 : 0.15) && (sim.hit('interact') || (sim.hold > 0 && sim.hit('confirm')));
        if (press && shown < len) sim.sayAge = len / 46 + 0.16;
        else if (press || ((demo || sim.hold <= 0) && sim.sayT <= 0)) { sim.say = null; if (sim.hold > 0 && --sim.hold === 0) { sim.calm = 10; sim.quiet = 30; sim.slow = false; const f = sim.after; sim.after = null; f?.(); } }
      }
      if (!sim.say && sim.queue.length) { sim.say = sim.queue.shift(); sim.sayAge = 0; sim.sayT = (1.6 + sim.say[1].length * 0.046) / (sim.queue.length > 1 && sim.hold <= 0 ? 1.3 : 1); }
    },
    /** the neighbours walk their rounds, and stop when he comes close @param {number} dt @param {any} A */
    stroll(dt, A) {
      for (const f of sim.folk) {
        f.walk = 0; if (!f.to || (Math.abs(A.x - f.at) < 22 && Math.abs(A.vx) < 30) || sim.hold > 0) continue;
        if (f.rest > 0) { f.rest -= dt; continue; }
        f.at += f.dir * f.v * dt; f.walk = f.dir; if (f.at > f.to || f.at < f.x) { f.at = Math.max(f.x, Math.min(f.to, f.at)); f.dir = -f.dir; f.rest = f.v > 40 ? 0.5 : 2; }
      }
    },
    /** the dog keeps to the hero's own path, a moment behind @param {any} A */
    follow(A) {
      const d = sim.dog; if (!d) return;
      if (d.to !== undefined) { const e = d.to - d.x, v = 2.4; d.vx = Math.abs(e) <= v ? 0 : Math.sign(e) * v; d.x = d.vx ? d.x + d.vx : d.to; sim.trail.length = 0; if (d.vx) d.dir = Math.sign(d.vx); return; }
      const t = sim.trail; if (!t.length || Math.abs(t[t.length - 1][0] - A.x) + Math.abs(t[t.length - 1][1] - A.y) > 0.5) t.push([A.x, A.y]);
      let vx = 0; if (t.length > 16 || (t.length > 1 && Math.abs(A.x - d.x) > 34)) { const p = t.shift(), q = Math.abs(p[0] - d.x) > 5 ? d.x + Math.sign(p[0] - d.x) * 4 : p[0]; vx = q - d.x; d.x = q; d.y = p[1]; }
      d.vx = vx; if (Math.abs(vx) > 0.2) d.dir = Math.sign(vx);
    },
    /** things he can do with E @param {number} dt @param {any} A */
    use(dt, A) {
      sim.near = null; if (sim.quiet > 0) { sim.quiet--; return; }      // the press that ends a talk must not start it again
      for (const u of sim.uses) if (Math.abs(A.x - u.x) <= u.r && (u.y === undefined ? id !== 'village' || A.y > 300 : Math.abs(A.y - u.y) < 8) && A.grounded && u.on() && (!sim.near || (sim.near.folk && !u.folk) || (!!sim.near.folk === !!u.folk && Math.abs(A.x - u.x) < Math.abs(A.x - sim.near.x)))) sim.near = u;
      sim.eT = sim.near && !sim.near.folk && !sim.near.door && Math.abs(sim.near.x - sim.lastGoal) < 4 && Math.abs(A.x - sim.near.x) < 13 ? sim.eT + dt : 0;
      if (sim.near && (sim.hit('interact') || (demo && sim.eT > 0.4))) { sim.eT = 0; const u = sim.near; sim.near = null; u.act(); }
    },
    /** the developer: marks a box, deletes what is still in it; later the whole map @param {number} dt @param {any} A */
    hunt(dt, A) {
      const c = sim.box, o = def.boxes, ch = def.chase; c.flash = Math.max(0, c.flash - dt);
      if (o && A.x >= o.from && (sim.v.read === undefined || sim.v.read === 2)) {
        if (!sim.cOn) { sim.cOn = true; sim.cx = A.x + 330; sim.cy = 60; }
        sim.px = c.t > 0 ? c.x + 26 : A.x + 46; sim.py = c.t > 0 ? c.y + 30 : A.y - 100;
        if (c.t > 0) { c.t -= dt; if (c.t <= 0) { c.flash = 0.22; c.cool = o.cool; sim.sound('hit'); if (Math.abs(A.x - c.x) < 28 && Math.abs(A.y - 12 - c.y) < 36) sim.die('deleted'); } }
        else if ((c.cool -= dt) <= 0 && o.zones.some((/** @type {number[]} */ z) => A.x > z[0] && A.x < z[1])) { c.t = o.tele; c.x = Math.round(A.x); c.y = Math.round(A.y - 14); sim.sound('ui_select'); }
      }
      if (ch) {
        if (!sim.chasing && A.x > ch.from && A.x < ch.to) { sim.chasing = true; sim.wall = A.x - 330; sim.sound('growl'); music.mode('chase'); }
        if (sim.chasing && A.x > ch.to) { sim.chasing = false; music.mode('void'); }
        if (sim.chasing) { sim.wall = Math.max(sim.wall + ch.speed * dt, A.x - ch.lag); if (A.x < sim.wall + 4) sim.die('wall'); }
      }
    },
    /** @param {string} type @param {any} z */
    touch(type, z) {
      if (type === 'checkpoint') { sim.sound('ignite'); sim.save(z.spawnX); }
    },
    /** @param {number} x @param {number} [y] */
    save(x, y) { sim.saveX = x; sim.saveY = y; RUN.far[id] = Math.max(RUN.far[id] ?? 0, x); sim.pack(); if (demo || RUN.test) return; try { localStorage.setItem(SAVE, JSON.stringify({ area: id, x, y, deaths: RUN.deaths, ticks: RUN.ticks, day: sim.v.day ?? 2, bag: RUN.bags[id], bags: RUN.bags, far: RUN.far, seen: [...RUN.seen], ways: [...RUN.ways], powers: [...RUN.powers], fire: RUN.fire, fires: [...RUN.fires], lit: [...RUN.lit], rooms: 2, pixel: RUN.pixel })); } catch { /* private mode */ } },
  };
  /** the ground at column x @param {number} x */
  function floorAt(x) { for (let ty = 8; ty < GRID.h; ty++) if (GRID.kinds[ty * GRID.w + (x >> 3)] === 1 && GRID.kinds[(ty - 1) * GRID.w + (x >> 3)] !== 1) { const y = ty * 8; if (!def.ledges.some((/** @type {any[]} */ l) => x >= l[0] && x < l[1] && l[2] === y)) return y; } return 320; }
  sim.reset();
  RUN.used = true; if (!def.nosave && (data.via || (id !== 'village' && !Number.isFinite(data.x)))) sim.save(Number.isFinite(data.x) ? data.x : def.start, data.y);

  const seen = (/** @type {number} */ x, m = 60) => x > cam.x - m && x < cam.x + W + m;
  const T = { font: FONT_UI, color: 0xf0d8b8, shadow: INK };
  let ui = /** @type {any} */ (null);
  // the map: the arrows look around on it
  sim.lookAround = () => {
    const d = [app.input.pressed('right') ? 1 : app.input.pressed('left') ? -1 : 0, app.input.pressed('down') ? 1 : app.input.pressed('up') ? -1 : 0]; if (!d[0] && !d[1]) return;
    const [x, y] = spotOf(sim.mapAt); let best = 1e9, to = sim.mapAt; for (const k of RUN.seen) { if (k === sim.mapAt) continue; const [a, b] = spotOf(k), f = (a - x) * d[0] + (b - y) * d[1], side = Math.abs((a - x) * d[1]) + Math.abs((b - y) * d[0]); if (f > 4 && f + side * 2 < best) { best = f + side * 2; to = k; } }
    if (to !== sim.mapAt) { sim.mapAt = to; sim.sound('ui_move'); }
  };
  const u = { BIG, MEDIUM, TEXT, font,
    /** @param {number} x @param {number} y @param {number} w @param {number} h @param {number} edge */
    plate(x, y, w, h, edge) { ui.rect(x, y, w, h, edge, 1); ui.rect(x + 1, y + 1, w - 2, h - 2, 0x1a1014, 1); },
    /** @param {string} s @param {number} x @param {number} y @param {number} [c] @param {any} [f] */
    text(s, x, y, c = T.color, f = TEXT) { font.draw(ui, keyNames(s, app.input), x, y, { font: f, color: c, align: 'center', shadow: INK }); },
  };
  sim.opts = {                                                          // the settings: the pause screen and the menu screen share them
    list: OPTS,
    /** @param {string} k */ value(k) { return k === 'DIFFICULTY' ? lv().name : k === 'MUSIC' ? music.vol : k === 'SOUNDS' ? app.audio.getVolume('sfx') : k === 'FULL SCREEN' ? (full() ? 'ON' : 'OFF') : ''; },
    /** @param {string} k @param {number} d @param {boolean} go */ change(k, d, go) {
      if (k === 'DIFFICULTY' && d) { stepLevel(d); sim.sound('ui_move'); }
      if (k === 'MUSIC' && d) { music.setVol(music.vol + d * .1); sim.sound('ui_move'); }
      if (k === 'SOUNDS' && d) { const v = Math.min(1, Math.max(0, Math.round((app.audio.getVolume('sfx') + d * .1) * 10) / 10)); app.audio.setVolume('sfx', v); app.audio.setVolume('ui', v); sim.sound('ui_move'); }
      if (k === 'FULL SCREEN' && (d || go)) { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen(); } catch { /* not allowed */ } sim.sound('ui_select'); }
      if (k === 'QUIT GAME' && go) window.close();
    },
  };
  const looks = createLooks(sim, def), decor = createDecor(sim, def); let half = false, zoomT = 0;
  return {
    camera: cam, sim,
    enter() { app.renderer.setEnvironment(ENV); app.renderer.preloadPalette(id); app.setLayers(baked); },
    exit() { for (const g of gears) if (g.kit) { g.kit.remove(); g.kit = null; } },
    update(/** @type {number} */ dt) {
      if (RUN.panel) { music.update(); return; }
      if (app.input.pressed('music')) music.toggle();
      if (sim.moved && !demo) music.start();
      if (sim.saved && sim.menuPick === 'CONTINUE' && !sim.leaving) { sim.menuPick = null; const d = sim.saved; RUN.deaths = d.deaths | 0; RUN.ticks = d.ticks ?? 0; RUN.started = true; sim.leaving = true; const set = (/** @type {any} */ l) => new Set(Array.isArray(l) ? l : []); RUN.bags = d.bags ?? {}; RUN.far = d.far ?? {}; RUN.ways = set(d.rooms === 2 ? d.ways : []); RUN.powers = set(d.powers); RUN.pixel = !!d.pixel; RUN.fire = d.fire | 0; RUN.fires = set(d.fires); RUN.lit = set(d.lit);
        RUN.seen = Array.isArray(d.seen) ? set(d.seen.filter((/** @type {string} */ k) => k in AREAS)) : new Set(STORY.slice(0, STORY.indexOf(d.area) + 1)); app.switchTo(d.area, { x: d.x, y: d.y, bag: d.bag, day: d.day }); }
      if (sim.moved && !sim.done && def.id !== 'village' && !sim.frozen && !sim.bound && !sim.leaving && app.input.pressed('restart')) { sim.paused = false; sim.safe = 0; sim.redo = true; sim.die('fall'); }
      if (sim.done && sim.named && sim.doneT > 15 && app.input.pressed('confirm') && !sim.leaving) { sim.leaving = true; RUN.deaths = RUN.ticks = 0; RUN.started = false; forget(); app.switchTo('menu'); }
      if (app.input.pressed('pause') && sim.map) { sim.map = false; sim.sound('ui_back'); } else if (app.input.pressed('pause') && !sim.over && !sim.modal && sim.moved && !sim.done && !sim.leaving && !demo) { sim.paused = !sim.paused; sim.sound(sim.paused ? 'ui_select' : 'ui_back'); }
      if (sim.paused && !demo) {                                       // the settings (right side of the pause screen)
        const I = app.input, n = OPTS.length; sim.opt = sim.opt ?? 0; if (I.pressed('up')) { sim.opt = (sim.opt + n - 1) % n; sim.sound('ui_move'); } if (I.pressed('down')) { sim.opt = (sim.opt + 1) % n; sim.sound('ui_move'); }
        const k = OPTS[sim.opt], d = I.pressed('left') ? -1 : I.pressed('right') ? 1 : 0, go = I.pressed('confirm'); if (k !== 'DIFFICULTY' && (d || go)) sim.opts.change(k, d, go);
      }
      if (!demo && ((sim.paused && OPTS[sim.opt ?? 0] === 'DIFFICULTY' && (app.input.pressed('left') || app.input.pressed('right'))))) {   // difficulty (diff.js)
        stepLevel(app.input.pressed('left') || app.input.pressed('up') ? -1 : 1); sim.sound('ui_move'); if (sim.fight && sim.fight.hp > lv().hearts) sim.fight.hp = lv().hearts; if (sim.fight && sim.paused && sim.fight.hp < 1) sim.fight.hp = 1; }
      if (app.input.pressed('map') && !sim.over && !sim.modal && sim.moved && !sim.done && !sim.leaving && !demo && !sim.paused) { sim.map = !sim.map; sim.mapAt = id; sim.sound(sim.map ? 'ui_select' : 'ui_back'); }
      if (sim.map) sim.lookAround();
      if (sim.stop > 0) sim.stop -= dt; else if (!sim.paused && !sim.map) { sim.step(dt, app.input); if (RUN.fast && !sim.leaving) for (let i = 0; i < 2; i++) sim.step(dt, app.input); if (sim.v.mod === 'fast' && !sim.leaving && !sim.frozen && (half = !half)) sim.step(dt, HELD(app.input)); } music.update();
    },
    time(/** @type {number} */ t) { sim.reset(); for (let i = 0, n = Math.round(t / STEP); i < n; i++) sim.step(STEP, IDLE); },
    render(/** @type {any} */ r) {
      { const m = sim.v.mod, on = !sim.paused && !sim.map && !sim.cine && !sim.leaving && !RUN.panel && (m === 'flip' || m === 'zoom') ? m : ''; zoomT = on === 'zoom' ? zoomT + 1 : 0; if (on !== 'zoom' || zoomT < 2 || zoomT > 28) showPicture(on, sim.ctl.anim.x - cam.x, sim.ctl.anim.y - 12 - cam.y); }
      const A = sim.ctl.anim, b = r.batch, fx = r.fx, fr = Math.floor(sim.tick / 6);
      looks.back(b); decor.back(b); sim.life.draw(b, 0, r.camera); if (sim.broken && !def.paper && !def.clean && !sim.v.G) tears(sim, b); sim.dress.draw(r, A, RUN); neighbours(sim, r, A, seen); def.draw?.(sim, r, A); sim.fight.draw(r, A); for (const q of sim.fires) if (seen(q.x)) drawFire(b, q.x, q.y, sim.t + q.i, 1); sim.boss?.draw(r, A); sim.puz?.draw(r);
      def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => {
        if (!seen(x) || def.free?.includes(x)) return; const y = floorAt(x), on = RUN.lit.has(`${id}:${i}`);
        if (def.lanterns) { b.style(ST.solid); b.rect(x, y - 34, 2, 34, R_DARK[3]); b.rect(x - 3, y - 2, 8, 2, R_DARK[2]); b.rect(x, y - 34, 9, 2, R_DARK[3]); b.rect(x + 4, y - 31, 7, 9, R_DARK[1]); if (on) { b.style(ST.bulb); b.rect(x + 5, y - 30, 5, 7, GOLD); r.addLight({ x: x + 7, y: y - 26, color: [1, .46, .15], intensity: .6, radius: 110, kind: 'point', soft: true }); } }
        else { b.style(ST.solid); b.rect(x + 2, y - 26, 4, 26, STEEL[0]); b.rect(x - 3, y - 3, 14, 3, STEEL[1]); b.rect(x - 4, y - 30, 16, 5, STEEL[1]); b.rect(x - 4, y - 30, 16, 1, STEEL[3]); if (on) { drawFire(b, x + 4, y - 31, sim.t, 1.4); r.addLight({ x: x + 4, y: y - 38, color: [1, .46, .15], intensity: .55, radius: 110, kind: 'point', soft: true }); } }
      });
      for (const [x, y] of def.ownSprings ? [] : def.springs ?? []) if (seen(x)) { const q = sim.sprung?.x === x ? Math.max(0, 14 - (sim.tick - sim.sprung.t)) : 0, sq = q > 8 ? 4 : q > 3 ? -2 : 0; b.style(ST.solid);
        if (sim.broken) { b.rect(x - 12, y - 9 + sq, 24, 2, CYAN); for (let i = 0; i < 3; i++) b.rect(x - 9 + i * 8, y - 6 + sq, 3, 6 - sq, i % 2 ? STEEL[1] : STEEL[2]); } else { b.rect(x - 13, y - 11 + sq, 26, 11 - sq, OCHRE[1]); b.rect(x - 13, y - 11 + sq, 26, 2, OCHRE[3]); b.rect(x - 7, y - 11 + sq, 2, 11 - sq, HAIR_TIE); b.rect(x + 5, y - 11 + sq, 2, 11 - sq, HAIR_TIE); for (let i = 0; i < 6; i++) b.rect(x - 12 + i * 4, y - 8 + sq + (i * 5) % 6, 3, 1, OCHRE[2]); } }
      for (const q of sim.items) if (!q.got && seen(q.x) && (!q.on || q.on(sim))) { const Y = q.y + Math.floor(sim.t * 2) % 2; b.style(ST.glow); def.item(b, q, Y); r.addLight({ x: q.x, y: Y, color: [1, .7, .3], intensity: .25, radius: 44, kind: 'point', soft: true }); }
      sim.gates.forEach((/** @type {any} */ w, /** @type {number} */ k) => { const g = w && { x: def.gates[k][0], y: def.gates[k][1], w: def.gates[k][2], h: def.gates[k][3] }; if (!g || !seen(g.x)) return; b.style(ST.solid); b.rect(g.x - 3, g.y, g.w + 6, 5, R_DARK[4]); for (let i = 0; i < g.w; i += 6) { b.rect(g.x + i, g.y + 5, 3, g.h - 5, STEEL[1]); b.rect(g.x + i, g.y + 5, 1, g.h - 5, STEEL[2]); } b.rect(g.x - 3, g.y + (g.h >> 1), g.w + 6, 4, R_DARK[4]); });
      if (sim.dog && seen(sim.dog.x)) { const d = sim.dog, p = DOG.pose, run = Math.abs(d.vx) > 0.2; d.s = ((d.s ?? 0) + Math.abs(d.vx) / 15) % 1; p.mode = run ? 'walk' : 'sit'; p.stride = d.s; p.turn = d.dir; p.tail = Math.sin(sim.t * (run ? 9 : 14)) * 0.5; p.blink = sim.t % 3.1 < 0.1 ? 1 : 0; p.look = 0; DOG.build(); DOG.draw(r, Math.round(d.x), Math.round(d.y)); }
      // thorns: the one red, glowing, pointed thing on the ground, the same in every place, so they are never missed
      for (const [a, z, y] of def.thorns) if (seen(a)) { b.style(ST.floor); const n = Math.max(2, Math.round((z - a) / 8)), w = (z - a) / n;
        b.rect(a - 2, y - 3, z - a + 4, 4, INK); b.rect(a - 1, y - 2, z - a + 2, 2, SCARF[0]);
        for (let i = 0; i < n; i++) { const c = Math.round(a + w * (i + .5)), h = (i % 2 ? 9 : 15) + Math.floor(hash(a + i * 7, 3) * 4), lean = (hash(a + i, 5) < .5 ? -1 : 1) * (2 + Math.floor(hash(a + i, 6) * 3));
          const at = (/** @type {number} */ j) => c + Math.round(lean * (j / h) ** 2), wide = (/** @type {number} */ j) => Math.max(0, Math.round((1 - j / h) ** 1.3 * 3));
          for (let j = 0; j <= h; j++) b.rect(at(j) - wide(j) - 1, y - 2 - j, wide(j) * 2 + 3, 2, INK);
          for (let j = 0; j < h; j++) { const q = wide(j), x = at(j); b.rect(x - q, y - 1 - j, q * 2 + 1, 1, j > h - 3 ? PALE[4] : SCARF[1]); if (q) b.rect(x - q, y - 1 - j, 1, 1, SCARF[3]); } }
        b.rect(a - 1, y - 2, z - a + 2, 2, SCARF[0]); }
      for (const d of sim.rides) if (seen(d.x)) {
        b.style(ST.solid);
        if (def.raft) { for (let i = 0; i < 4; i++) { b.rect(d.x + i * 10, d.y, 9, 5, PALE[0]); b.rect(d.x + i * 10, d.y, 9, 1, PALE[1]); } b.rect(d.x + 2, d.y + 5, 36, 2, R_DARK[2]); }
        else { const c = ramp('copper'); b.rect(d.x, d.y, 40, 2, c[3]); b.rect(d.x, d.y + 2, 40, 4, R_DARK[3]); for (let i = 3; i < 40; i += 11) b.rect(d.x + i, d.y + 3, 2, 2, c[3]); b.rect(d.x + 16, d.y + 6, 8, 4, R_DARK[3]); b.circle(d.x + 20, d.y + 12, 5, c[2]); b.circle(d.x + 20, d.y + 12, 2, R_DARK[0]); }
      }
      for (let i = 0; i < def.pistons.length; i++) { const x = def.pistons[i][0]; if (!seen(x)) continue; const t = sim.piston(i).tip, c = ramp('copper'), q = ramp('iron'); b.style(ST.solid); b.rect(x - 4, 38, 8, t - 54, q[2]); b.rect(x - 2, 38, 2, t - 54, q[4]); b.rect(x - 14, t - 18, 28, 14, q[1]); b.rect(x - 14, t - 18, 28, 2, q[3]); b.rect(x - 16, t - 5, 32, 5, c[2]); b.rect(x - 16, t - 1, 32, 1, c[4]); for (let j = -10; j < 12; j += 8) b.rect(x + j, t - 12, 3, 3, c[2]); }
      if (sim.live || def.steady) {
        const k = sim.tick % BLINK, on = k < BLINK_ON, late = on && k > BLINK_ON - 54 && Math.floor(k / 5) % 2;                                // ground that forgets to be there
        def.blinks.forEach((/** @type {number[]} */ [x, y, w], /** @type {number} */ i) => { if (!seen(x)) return; b.style(ST.glow); const ok = !sim.broken; if (on && !late) { b.rect(x, y, w, 2, ok ? WHITE : CYAN); for (let j = 0; j < w; j += 5) b.rect(x + j, y + 2, 4, 4, ok ? (j % 10 ? GOLD : OCHRE[2]) : (j / 5 + fr + i) % 3 < 1 ? MAG : INK); } else for (let j = 0; j < w; j += 8) b.rect(x + j, y, 3, 1, ok ? OCHRE[2] : PLUM); });
        if (sim.live) for (let i = 0; i < def.glitches.length; i++) {
          const g = sim.glitch(i); if (!seen(g.x)) continue;
          if (!sim.broken) {                                           // before the world breaks: a rolling ball of thorns, or a loose cog
            const X = g.x, Y = g.y - 9, n = def.lanterns ? 9 : 8, c = def.lanterns ? [R_DARK[2], R_DARK[4], ROSE[2]] : [STEEL[0], STEEL[1], STEEL[3]]; b.style(ST.solid);
            for (let q = 0; q < n; q++) { const a = X / 9 + q * TAU / n; for (const [d, s, k] of [[7, 5, 1], [10, 3, 2]]) b.rect(Math.round(X + Math.cos(a) * d) - (s >> 1), Math.round(Y + Math.sin(a) * d) - (s >> 1), s, s, c[k]); }
            b.circle(X, Y, 7, c[1]); b.circle(X, Y, 5, c[0]); b.rect(Math.round(X + Math.cos(X / 9) * 3) - 1, Math.round(Y + Math.sin(X / 9) * 3) - 1, 3, 3, c[2]); continue;
          }
          b.style(ST.glow);
          for (let q = 0; q < 8; q++) { const w = 5 + Math.floor(hash(fr + q, i) * 12), dx = Math.floor((hash(fr, q + i * 9) - 0.5) * 10); b.rect(g.x - (w >> 1) + dx, g.y - 2 - q * 2, w, 2, q % 3 === 0 ? CYAN : q % 3 === 1 ? MAG : INK); }
          b.rect(g.x - 4, g.y - 13, 3, 3, WHITE); b.rect(g.x + 2, g.y - 13, 3, 3, WHITE); r.addLight({ x: g.x, y: g.y - 8, color: hexToLinear(MAG), intensity: .35, radius: 46, kind: 'point', soft: true });
        }
      }
      if (!(sim.dead > 0) && !(sim.safe > 0 && !sim.frozen && Math.floor(sim.tick / 4) % 2) && !sim.done) HERO.draw(r);
      if (!sim.done) r.addLight({ x: A.x, y: A.y - 16, color: hexToLinear(0xffe8d0), intensity: .3, radius: 54, kind: 'point', soft: true, important: true, name: 'hero' });
      sim.dress.over(r, A);
      if (sim.near && !sim.near.low) { b.style(ST.glow); const x = sim.near.x, y = A.y - 44 + Math.floor(sim.t * 2) % 2; b.rect(x - 1, y, 3, 7, GOLD); b.rect(x - 1, y + 9, 3, 3, GOLD); }
      sim.life.draw(b, 1); sim.life.drawFx(fx);
      for (const q of sim.puffs) { const big = q.k === 'spark' ? q.t > .3 : q.t > .22, c = q.k === 'spark' ? (q.t > .3 ? 0xfff0b0 : 0xffa040) : 0xd8c8b0; fx.rect(Math.round(q.x) - (big ? 2 : 1), Math.round(q.y) - (big ? 2 : 1), big ? 4 : 2, big ? 4 : 2, c, q.k === 'spark' ? 1 : Math.min(.8, q.t * 2.6)); }
      if (sim.dead > 0) for (let i = 0; i < 18; i++) { const q = 1 - sim.dead / 0.6, a = hash(i, 5) * TAU, d = Math.round(q * 26 * (0.4 + hash(i, 2))); fx.rect(Math.round(sim.deadX + Math.cos(a) * d), Math.round(sim.deadY - 12 + Math.sin(a) * d), 3, 2, sim.broken ? (i % 2 ? MAG : CYAN) : (i % 2 ? PALE[2] : ASH[2]), 1); }
      if (sim.box.t > 0 || sim.box.flash > 0) sim.marquee(fx, sim.box.x, sim.box.y, sim.box.flash > 0);
      for (let i = 0; i < (def.beams ?? []).length; i++) { const x = sim.beam(i), [x0, x1, , f = 320] = def.beams[i]; if (!seen((x0 + x1) / 2, (x1 - x0) / 2 + 80)) continue; for (const [w, a] of [[26, .1], [19, .13]]) fx.poly([x - 3, 0, x + 3, 0, x + w, f, x - w, f], 0xfff2c8, a, 4); fx.rect(x - 20, f - 1, 40, 2, 0xfff2c8, .7); }
      if (def.tides) drawSea(sim, fx);
      def.fx?.(sim, r, A); if (sim.boss) for (const w of sim.boss.words) { const n = font.measure(w.w, FONT_UI) + 8, X = Math.round(w.x - n / 2), Y = Math.round(w.y - 7); fx.rect(X, Y, n, 13, GOLD, 1); fx.rect(X + 1, Y + 1, n - 2, 11, INK, 1); sim.marks.push([w.w, X + 4 - cam.x, Y + 3]); }
      if (sim.chasing) { const x = Math.round(sim.wall), f = Math.floor(sim.tick / 5); fx.rect(x - 700, 0, 690, H, INK, 1); for (let y = 0; y < H; y += 8) { const w = Math.floor(hash(f, y) * 26); fx.rect(x - 11, y, w, 8, INK, 1); if (hash(y, f) > 0.55) fx.rect(x - 11 + w, y + 2, 5 + Math.floor(hash(y, f + 1) * 14), 3, sim.broken ? (hash(f, y + 3) > 0.5 ? MAG : CYAN) : WHITE, 1); } }
      if (sim.cOn && !sim.done) { const x = Math.round(sim.cx), y = Math.round(sim.cy); fx.poly([x - 2, y - 4, x - 2, y + 38, x + 8, y + 29, x + 15, y + 44, x + 24, y + 40, x + 17, y + 26, x + 30, y + 26], INK, 1, 7); fx.poly([x, y, x, y + 33, x + 8, y + 25, x + 16, y + 41, x + 21, y + 39, x + 14, y + 23, x + 25, y + 23], WHITE, 1, 7); }
      looks.front(fx); decor.front(fx, A); sim.life.lights(r); sim.life.areas(ENV);
    },
    drawUi(/** @type {any} */ q) {
      ui = q; const A = sim.ctl.anim; if (sim.bars > 0 && !sim.done) { const h = Math.round(34 * sim.bars * (2 - sim.bars)); ui.rect(0, 0, W, h, INK, 1); ui.rect(0, H - h, W, h, INK, 1); } if (sim.done) { ending(sim, ui, u); return; }
      if (!sim.moved && (id === 'village' || id === 'menu')) {
      } else {
        if (sim.objective && !sim.cine) { const bad = sim.objective.startsWith('RETURN'), w = font.measure(sim.objective, TEXT) + 20, j = bad && sim.tick % 40 < 4 ? 2 : 0; u.plate(8 + j, 8, w, 38, bad ? 0xd8402c : 0x8f6446); font.draw(ui, sim.broken ? 'NOW' : 'TO DO', 18 + j, 13, { font: SMALL, color: 0xb89878 }); font.draw(ui, sim.objective, 18 + j, 25, { font: TEXT, color: bad ? 0xff8a58 : 0xf4f0e0 }); }
      }
      if (sim.near && sim.hold <= 0 && !sim.cine) { const s = keyNames(`E  ${'label2' in sim.near ? (sim.near.label2 ? 'light the lamp' : 'this lamp needs a fire') : sim.near.label}`, app.input), w = font.measure(s, TEXT) + 18, x = Math.round(Math.max(4, Math.min(W - w - 4, sim.near.x - cam.x - w / 2))), y = Math.round(sim.near.low ? Math.min(H - 29, A.y - cam.y + 18) : Math.max(4, A.y - cam.y - 76)); u.plate(x, y, w, 25, GOLD); font.draw(ui, s, x + 9, y + 6, { font: TEXT, color: GOLD }); }
      def.ui?.(sim, ui, u); sim.fight.hud(ui, u); if (RUN.fire && !sim.cine && (sim.moved || id !== 'village')) { const w = 18 + RUN.fire * 15, x = W - 94 - w; u.plate(x, 8, w, 26, 0xd8402c); for (let i = 0; i < RUN.fire; i++) { const X = x + 10 + i * 15, k = Math.floor(sim.t * 6 + i) % 2; ui.rect(X, 18, 9, 10, 0xd8402c, 1); ui.rect(X + 1 + k, 14, 5, 6, 0xff8a58, 1); ui.rect(X + 2, 20, 5, 7, 0xff8a58, 1); ui.rect(X + 3, 22, 3, 5, 0xffe6b0, 1); } } sim.boss?.hud(ui, u); for (const [s, x, y, f, c] of sim.marks) font.draw(ui, s, Math.round(x), Math.round(y), { font: f ?? FONT_UI, color: c ?? GOLD }); sim.marks.length = 0;
      if (sim.toastT > 0 && !sim.cine) { const ls = font.wrap(keyNames(sim.toast, app.input), W - 50, TEXT), w = Math.max(...ls.map((/** @type {string} */ l) => font.measure(l, TEXT))) + 28, h = 8 + ls.length * 19; u.plate((W - w) >> 1, H - 5 - h, w, h, sim.tip ? GOLD : sim.broken ? SEA : 0x8f6446); ls.forEach((/** @type {string} */ l, /** @type {number} */ i) => u.text(l, W / 2, H + 1 - h + i * 19, sim.broken ? 0xb0f0dc : 0xffe6b0)); }
      if (sim.say && (sim.moved || sim.t > 1)) {                       // CASUAL boxes (the user): a speech bubble over whoever talks, a chat box for voices from outside
        const [who, text] = sim.say, col = VOICE[who] ?? 0xb8c8e0, A = sim.ctl.anim, f = sim.folk?.find((/** @type {any} */ q) => q.name === who && !q.gone), B = sim.boss && sim.boss.name === who ? sim.boss : null;
        const at = who === 'YOU' ? [A.x, A.y - 44] : f ? [f.at, (f.y ?? A.y) - 44] : B ? [B.x, B.y - 70] : null, sx = at ? Math.round(at[0] - cam.x) : 0, sy = at ? Math.round(at[1] - cam.y) : 0, bubble = !!at && sim.moved && sx > 20 && sx < W - 20 && sy > 40 && sy < H;
        const ls = font.wrap(text, bubble ? 340 : 480, TEXT), tw = Math.max(...ls.map((/** @type {string} */ l) => font.measure(l, TEXT)), font.measure(who, SMALL) + 20), w = tw + 30, h = 18 + ls.length * 20;
        const x = bubble ? Math.max(6, Math.min(W - w - 6, sx - (w >> 1))) : (W - w) >> 1, y = bubble ? Math.max(sim.boss?.on ? 92 : 14, sy - h - 12) : sim.moved ? (sim.boss?.on ? 96 : 40) : H - 8 - h,   /* below a boss bar, never over it */ fill = 0x221a24, edge = col;
        // the box: rounded pixel corners, a soft inner line
        ui.rect(x + 3, y, w - 6, h, INK, 1); ui.rect(x, y + 3, w, h - 6, INK, 1); ui.rect(x + 1, y + 1, w - 2, h - 2, INK, 1);
        ui.rect(x + 3, y + 1, w - 6, h - 2, edge, 1); ui.rect(x + 1, y + 3, w - 2, h - 6, edge, 1); ui.rect(x + 2, y + 2, w - 4, h - 4, edge, 1);
        ui.rect(x + 4, y + 3, w - 8, h - 6, fill, 1); ui.rect(x + 3, y + 4, w - 6, h - 8, fill, 1); ui.rect(x + 4, y + 4, w - 8, 1, 0x3a2c3c, 1);
        // the tail, down to the one who talks
        if (bubble) { const tx = Math.max(x + 12, Math.min(x + w - 18, sx - 3)), ty = y + h - 2; for (let i = 0; i < 6; i++) { ui.rect(tx + i - 1, ty + i, 8 - i * 2 + 2, 1, INK, 1); ui.rect(tx + i, ty + i, 8 - i * 2, 1, i < 2 ? fill : edge, 1); } }
        // the name on a little tag
        { const nw = font.measure(who, SMALL) + 12, nx = x + 10, ny = y - 7; ui.rect(nx - 1, ny - 1, nw + 2, 13, INK, 1); ui.rect(nx, ny, nw, 11, edge, 1); font.draw(ui, who, nx + 6, ny + 2, { font: SMALL, color: 0x1a1014 }); }
        let left = Math.floor(sim.sayAge * 46);
        ls.forEach((/** @type {string} */ l, /** @type {number} */ i) => { if (left > 0) font.draw(ui, l.slice(0, left), x + 15, y + 10 + i * 20, { font: TEXT, color: 0xf4f0f8 }); left -= l.length + 1; });
        if (sim.hold > 0 && Math.floor(sim.sayAge * 46) > text.length) { const bx = x + w - 14, by = y + h - 10 + (Math.floor(sim.t * 3) % 2); ui.rect(bx, by, 7, 2, col, 1); ui.rect(bx + 1, by + 2, 5, 1, col, 1); ui.rect(bx + 2, by + 3, 3, 1, col, 1); }   // a little arrow: there is more
      }

      if (sim.cardS) { const c = sim.cardS, a = Math.min(1, c.t * 3, (c.d - c.t) * 2); if (c.big) { ui.rect(0, 0, W, H, INK, Math.min(1, c.t * 5, (c.d - c.t) * 3)); const g = sim.broken && sim.tick % 37 < 3 ? 4 : 0; if (c.t > .7) { if (g) font.draw(ui, c.a, W / 2 - g, 158, { font: BIG, color: MAG, align: 'center' }); font.draw(ui, c.a, W / 2 + g, 158, { font: BIG, color: g ? CYAN : GOLD, align: 'center' }); } } else { ui.rect(0, 138, W, 68, INK, a * .8); font.draw(ui, c.a, W / 2, 152, { font: MEDIUM, color: GOLD, align: 'center', alpha: a }); if (c.b) u.text(c.b, W / 2, 182); } }
      if (sim.fadeT > 0) ui.rect(0, 0, W, H, INK, Math.min(1, sim.fadeT > .5 ? (1 - sim.fadeT) * 2.2 : sim.fadeT * 2.2));
      drawOver(sim, ui, u);
      const fl = !sim.cine && !sim.frozen && RUN.powers.has('flute') && !sim.moves.mute && sim.moves.pull < 0 ? sim.moves.near() : -1; if (fl >= 0) { const [x, y] = def.flowers[fl], X = Math.round(x - cam.x), Y = Math.round(y - cam.y) - 52; u.plate(X - 13, Y, 26, 24, GOLD); u.text('Q', X + 1, Y + 6, GOLD); }
      if (sim.map) drawMap(sim, ui, u, id);
      if (sim.paused) {                                                // what he has found, and where something is still missing
        const here = def.room ? -1 : PLACES.findIndex((p) => p[0] === id), rows = PLACES.map(([, n], i) => ({ n, i })).filter((p) => RUN.seen.has(PLACES[p.i][0]) || p.i <= here), s = Math.floor(RUN.ticks / 60);
        ui.rect(0, 0, W, H, INK, .72); u.plate(34, 22, 572, 316, 0x8f6446); u.text('PAUSED', W / 2, 34, GOLD, MEDIUM);
        rows.forEach((p, i) => { const y = 80 + (i % 12) * 15, x = i < 12 ? 50 : 226, c = p.i === here ? GOLD : 0xb89878; font.draw(ui, p.n, x, y, { font: TEXT, color: c }); });
        u.text('places you have been', 222, 62, 0x9a8478); ui.rect(404, 62, 2, 196, 0x5a4034, 1); u.text('settings', 506, 62, 0x9a8478);
        OPTS.forEach((k, i) => { const y = 82 + i * 36, on = (sim.opt ?? 0) === i, L = lv(), v = k === 'DIFFICULTY' ? L.name : k === 'FULL SCREEN' ? (full() ? 'ON' : 'OFF') : 'bye';
          if (on) u.plate(416, y - 4, 180, 34, 0x8f6446); font.draw(ui, k, 506, y, { font: TEXT, color: on ? WHITE : 0x9a8478, align: 'center', shadow: INK }); const vol = k === 'MUSIC' ? music.vol : k === 'SOUNDS' ? app.audio.getVolume('sfx') : -1; if (vol >= 0) { const n = Math.round(vol * 10); for (let j = 0; j < 10; j++) { ui.rect(457 + j * 10, y + 16, 8, 11, INK, 1); ui.rect(458 + j * 10, y + 17, 6, 9, j < n ? (on ? GOLD : 0xb89878) : 0x4a3830, 1); } if (on) { font.draw(ui, '<', 442, y + 15, { font: TEXT, color: GOLD, align: 'center', shadow: INK }); font.draw(ui, '>', 572, y + 15, { font: TEXT, color: GOLD, align: 'center', shadow: INK }); } } else if (k !== 'QUIT GAME') font.draw(ui, on ? `<  ${v}  >` : v, 506, y + 15, { font: TEXT, color: k === 'DIFFICULTY' ? L.color : on ? GOLD : 0xb89878, align: 'center', shadow: INK }); });
        u.text(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}   -   ${RUN.deaths} deaths`, W / 2, 268, 0xb89878);
        u.text('UP DOWN  choose     LEFT RIGHT  change', W / 2, 290, 0xf0d8b8); u.text(id === 'village' ? 'P  go on' : 'P  go on     TAB  map     R  last save', W / 2, 310, 0xf0d8b8);
      }
    },
    inspect() { const A = sim.ctl.anim; return { area: id, powers: [...RUN.powers], ways: [...RUN.ways], seen: [...RUN.seen], map: sim.map, flower: sim.moves.pull, quest: sim.v.q, x: Math.round(A.x), y: Math.round(A.y), vx: Math.round(A.vx), state: A.state, camX: Math.round(cam.x), hold: sim.hold, cine: !!sim.cine, step: sim.v.step ?? sim.v.boss ?? sim.v.read ?? sim.v.tug, day: sim.v.day, broken: sim.broken, done: sim.done, named: sim.named, paused: sim.paused, frozen: sim.frozen, stuck: sim.stuck, deaths: RUN.deaths, boss: sim.boss?.hp, hp: sim.fight?.hp, mobs: sim.fight?.mobs.length, arena: sim.fight?.arena, fire: RUN.fire, lit: RUN.lit.size, fight: !!sim.boss?.on, wall: Math.round(sim.wall), objective: sim.objective, say: sim.say?.[1] ?? '', inset: END, lamps: B.lamps.length, regions: B.regions.length, life: { ...sim.life.stats } }; },
    boxes() { const A = sim.ctl.anim; return [{ name: 'hero', role: 'hero', state: HERO.states.state, x: A.x - 8, y: A.y - HERO_H - 2, w: 16, h: HERO_H + 2 }]; },
  };
}

/** where a place lies on the map @param {string} k @returns {number[]} */
const spotOf = (k) => SPOTS[/** @type {keyof typeof SPOTS} */ (k)] ?? ROOMS[k].map;
/** the map: every place he has been, the ways he has found, and a ? where one of them still leads @param {any} sim @param {any} ui @param {any} u @param {string} id */
function drawMap(sim, ui, u, id) {
  ui.rect(0, 0, W, H, INK, .9); const D = -8, line = (/** @type {number[]} */ a, /** @type {number[]} */ b, /** @type {number} */ c) => { const mx = a[0]; ui.rect(Math.min(a[0], b[0]), b[1] + D - 1, Math.abs(a[0] - b[0]) + 1, 2, c, 1); ui.rect(mx - 1, Math.min(a[1], b[1]) + D, 2, Math.abs(a[1] - b[1]) + 1, c, 1); };
  /** @type {Set<string>} */ const dark = new Set(); const know = (/** @type {string} */ k) => RUN.seen.has(k);
  STORY.forEach((k, i) => { const n = STORY[i + 1]; if (n && know(k) && true) { line(spotOf(k), spotOf(n), know(n) ? 0x8f6446 : 0x4a3a40); if (!know(n)) dark.add(n); } else if (n && know(k) && know(n)) line(spotOf(k), spotOf(n), 0x8f6446); });
  WAYS.forEach((w, i) => { if (!RUN.ways.has(String(i))) return; const a = w.at ? w.at[0] : w.room[0], b = w.at ? w.room[0] : /** @type {any} */ (w.to)[0]; if (!know(String(a)) && !know(String(b))) return; line(spotOf(String(a)), spotOf(String(b)), know(String(a)) && know(String(b)) ? SEA : 0x3a4450); for (const k of [a, b]) if (!know(String(k))) dark.add(String(k)); });
  for (const k of dark) { const [x, y] = spotOf(k); ui.rect(x - 12, y + D - 10, 24, 20, 0x5a4a58, 1); ui.rect(x - 11, y + D - 9, 22, 18, INK, 1); u.text('?', x, y + D - 6, 0x9a8a98); }
  for (const k of RUN.seen) { const [x, y] = spotOf(k), me = k === id, at = k === sim.mapAt, room = k in ROOMS, c = room ? SEA : 0xb07c34; if (at) ui.rect(x - 16, y + D - 14, 32, 28, WHITE, 1); ui.rect(x - 14, y + D - 12, 28, 24, INK, 1); ui.rect(x - 12, y + D - 10, 24, 20, c, 1); if (me) { ui.rect(x - 4, y + D - 6, 8, 5, GOLD, 1); ui.rect(x - 3, y + D - 1, 6, 7, WHITE, 1); } }
  const k = sim.mapAt, name = PLACES.find((p) => p[0] === k)?.[1] ?? ROOMS[k]?.name ?? '';
  font.draw(ui, name, 20, 10, { font: TEXT, color: GOLD });
  const P = ['flute', 'grip', 'dash', 'wings', 'cutter'].filter((q) => RUN.powers.has(q)).map((q) => POWERS[/** @type {keyof typeof POWERS} */ (q)].name).join('   '); if (P) u.text(P, W / 2, 316, 0x8fe0cc); u.text('ARROWS look     TAB go on', W / 2, 341, 0xb89878);
}
/** an ocean nobody finished: a wire grid that rises @param {any} sim @param {any} fx */
function drawSea(sim, fx) {
  const y = sim.tide(), x0 = Math.floor(sim.cam.x / 16) * 16, up = sim.sea % 600 > 360 && sim.v.tide, f = Math.floor(sim.tick / 8);
  if (!sim.broken) { fx.rect(sim.cam.x, y + 3, W, H - y, 0x1c4a68, 0.66); for (let x = x0 - 16; x < sim.cam.x + W + 16; x += 8) { const h = Math.round(Math.sin(x * 0.05 + f * 0.5) * 2), w = up && sim.sea % 600 < 450; fx.rect(x, y + h, 8, w ? 4 : 2, w ? WHITE : STEEL[3], 1); if (hash(x >> 3, 4) > .6) fx.rect(x, y + 12 + h + Math.floor(hash(x >> 3, 6) * 40), 12, 1, STEEL[2], .6); } return; }
  fx.rect(sim.cam.x, y + 4, W, H - y, 0x1c4a68, up ? 0.62 : 0.5);
  for (let x = x0 - 16; x < sim.cam.x + W + 16; x += 16) { const h = Math.round(Math.sin(x * 0.05 + f * 0.5) * 2); fx.rect(x, y + h, 16, 2, up && sim.sea % 600 < 450 ? WHITE : CYAN, 1); fx.rect(x, y + h + 2, 1, H - y, SEA, 0.6); }
  for (let q = y + 14; q < H; q += 12) fx.rect(sim.cam.x, q, W, 1, SEA, 0.6);
}
/** the neighbours at their work @param {any} sim @param {any} r @param {any} A @param {(x: number) => boolean} seen */
function neighbours(sim, r, A, seen) {
  const T = sim.t, b = r.batch;
  for (const f of sim.folk) {
    const x = Math.round(f.at); if (!seen(x) || f.gone) continue; const R = PEOPLE[/** @type {keyof typeof PEOPLE} */ (f.who)], p = R.pose, y = sim.floorAt(f.at), close = Math.abs(A.x - x) < 50;
    p.hands.fill(NaN); p.legs = f.walk ? 'walk' : 'stand'; p.stride = (f.at / (f.v > 40 ? 24 : 30)) % 1; p.turn = f.walk || (close ? (A.x > x ? 1 : -1) : f.dir); p.breath = Math.sin(T * 1.8 + f.x) > 0.4 ? 1 : 0; p.blink = (T + f.x) % 3.9 < 0.12 ? 1 : 0;
    if (f.play) p.hands.set([4, 13 + Math.floor(T * 4) % 2 * 2, 9, 16]); if (f.water) p.hands.set([10, 13, NaN, NaN]); if (f.chop) { p.turn = 1; p.hands.set(T % 1.6 < 1.2 ? [4, 27, 2, 25] : [12, 12, 11, 10]); }
    R.build(); R.draw(r, x, y); b.style(ST.prop); const s = p.turn < 0 ? -1 : 1;
    if (f.play) { b.rect(x - 4, y - 16, 8, 6, PALE[0]); b.rect(x - 2, y - 15, 3, 3, R_DARK[0]); b.rect(x + (s > 0 ? 4 : -13), y - 16, 9, 2, PALE[1]); }
    if (f.water) { b.rect(x + s * 13 - 3, y - 14, 7, 6, STEEL[1]); for (let i = 0; i < 3; i++) b.rect(x + s * (19 + i * 2), y - 11 + (Math.floor(T * 8) + i * 4) % 11, 1, 2, STEEL[3]); for (let i = 0; i < 5; i++) { b.rect(x + s * 17 + i * 5 - 8, y - 6, 1, 6, SEA); b.rect(x + s * 17 + i * 5 - 9, y - 9, 3, 4, i % 2 ? ROSE[3] : OCHRE[3]); } }
    if (f.chop) { const up = T % 1.6 < 1.2; b.rect(x + (up ? 2 : 13), y - (up ? 36 : 13), up ? 2 : 8, up ? 10 : 2, PALE[0]); b.rect(x + (up ? 3 : 19), y - (up ? 38 : 15), 6, 5, STEEL[2]); b.rect(x + 24, y - 12, 9, 12, PALE[0]); b.rect(x + 24, y - 12, 9, 2, PALE[2]); }
    if (f.who === 'guard') { b.rect(x + 11, y - 40, 2, 40, PALE[0]); b.rect(x + 10, y - 46, 4, 7, STEEL[3]); }
    if (f.who === 'maid') { b.rect(x + s * 8 - 3, y - 11, 7, 6, PALE[0]); b.rect(x + s * 8 - 3, y - 11, 7, 1, PALE[2]); }
    if (f.who === 'peddler') { b.rect(x - s * 10 - 5, y - 24, 10, 16, HAIR_PACK[1]); b.rect(x - s * 10 - 5, y - 24, 10, 2, HAIR_PACK[2]); }
  }
}
/** @param {any} sim @param {any} ui @param {any} u */
function ending(sim, ui, u) {
  const k = sim.doneT - 10, s = Math.floor(RUN.ticks / 60); ui.rect(0, 0, W, H, INK, Math.min(1, k));
  if (k > 1) u.text('TO BE CONTINUED', W / 2, 108, GOLD, MEDIUM);
  if (k > 2.4) u.text(`${RUN.deaths} deaths   -   ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, W / 2, 190);
  if (k > 4) u.text('SPACE  play again', W / 2, 290, 0x9a8478);
}

// @ts-check
// One area of the walk as a scene: what every area shares. The areas differ only in their data and hooks (areas/*.js):
//   init(sim) · update(sim, dt, A) · draw(sim, r, A) · fx(sim, r, A) · ui(sim, ui, u) · art(layer, h) · resume(sim, x) · goal / route (autopilot)
import {
  STEP, bakeScene, blockoutScene, planGrid, Z, TILE, withUrlEnv, paletteBudget, buildPalette, registerPalette, hexToLinear, createSprite, createPart,
  shapeOf, formOf, materialOf, shapeFn, shapeRect, formRelief, formPlane, formBevel, formFlat, patternOf, paintSurface,
  crownMass, createTilemap, createMoverWorld, createPlatformer, createPilot, createVirtualInput, createCamera, createRide, createWind, createLife, createLamp, createCollider, createTriggers,
  font, FONT_UI, FONT_BOLD, scaleFont,
} from './engine/pixelcore.js';
import { W, H, S, TAU, CAST_COLORS, CAST_RAMPS, ROSE, OCHRE, ASH, R_DARK, PALE, STEEL, MAG, CYAN, WHITE, INK, PLUM, SEA, GOLD, hash, HERO, HERO_H, PEOPLE, here, ST, gearShape } from './kit.js';
import { MEMORY, createMusic } from './story.js';
import { makeBrief } from './areas/builder.js';
import village from './areas/village.js'; import road from './areas/road.js'; import clockworks from './areas/clockworks.js'; import unfinished from './areas/unfinished.js';
import pVillage from './plans/village.json' with { type: 'json' }; import pRoad from './plans/road.json' with { type: 'json' };
import pClock from './plans/clockworks.json' with { type: 'json' }; import pUnfinished from './plans/unfinished.json' with { type: 'json' };

/** @type {Record<string, { def: any, plan: any }>} */
export const AREAS = { village: { def: village, plan: pVillage }, road: { def: road, plan: pRoad }, clockworks: { def: clockworks, plan: pClock }, unfinished: { def: unfinished, plan: pUnfinished } };
export const stackDepth = blockoutScene(pVillage, { view: [W, H], figures: false }).stack.depth;
/** what runs now, for the checks */
export const live = { sim: /** @type {any} */ (null), lights: /** @type {any[]} */ ([]) };
const TOTAL = Object.values(MEMORY).reduce((n, l) => n + l.length, 0), SAVE = 'npc07.walk', END = Math.ceil(HERO_H / 2);
/** what he carries from area to area */
const RUN = { got: /** @type {Set<string>} */ (new Set()), deaths: 0, started: false, ticks: 0, used: false };
const music = createMusic(), BIG = scaleFont(FONT_BOLD, 5), MEDIUM = scaleFont(FONT_BOLD, 3), TEXT = scaleFont(FONT_UI, 2), SMALL = FONT_BOLD;
const IDLE = createVirtualInput(['left', 'right', 'up', 'down', 'jump', 'interact', 'confirm']);
/** @returns {{ area: string, x: number, got: string[], deaths: number, ticks?: number } | null} */
function loadSave() { try { const d = JSON.parse(localStorage.getItem(SAVE) ?? 'null'); return d && d.area in AREAS && Array.isArray(d.got) && Number.isFinite(d.x) ? d : null; } catch { return null; } }
const VOICE = /** @type {Record<string, number>} */ ({ YOU: 0x8fe0cc, MIRA: 0xf0a8b0, BRAM: 0xeccc84, TOBB: 0xe4e0e4, TRAVELER: 0xb8c8e0, FILE: CYAN, SYSTEM: MAG, DEV: MAG, '???': MAG });
const HAIR_PACK = OCHRE, BLINK = 288, BLINK_ON = 216;

/** everything about an area that does not change while it is played @param {string} id */
function prepare(id) {
  const { def, plan } = AREAS[id], slabs = plan.shapes.filter((/** @type {any} */ s) => s.material?.cast === 'slab');
  const B = blockoutScene(plan, { view: [W, H], figures: false });
  const ART = blockoutScene({ ...plan, shapes: plan.shapes.filter((/** @type {any} */ s) => !slabs.includes(s)) }, { view: [W, H], figures: false,
    // walls and houses lie BEHIND what stands in front of them; glowing things nearer, so nothing hides a lamp
    paint: { shapeOf, formOf, materialOf, paintSurface: (/** @type {any} */ pb, /** @type {any} */ sh, /** @type {any} */ f, /** @type {any} */ m, /** @type {any} */ o) => paintSurface(pb, sh, f, m, Math.abs(o.z - Z.SURFACE) < 0.03 ? { ...o, z: m.emis > 0 ? 0.45 : 0.565 } : o) } });
  const GRID = planGrid(plan, [W, H], { slopes: false });
  for (const [x, y0, y1] of def.ladders) for (let y = y0; y < y1; y += 8) GRID.kinds[(y >> 3) * GRID.w + (x >> 3)] = TILE.LADDER;
  const ramp = (/** @type {string} */ k) => k === 'dark' ? R_DARK : plan.palette.ramps[plan.shapes.find((/** @type {any} */ s) => s.id === 'tone_' + k).material.ramp];
  const spec = { colors: [...new Set([...B.colors, ...CAST_COLORS])], ramps: def.folk ? [...CAST_RAMPS, ROSE, OCHRE, ASH] : CAST_RAMPS };
  while (paletteBudget(spec).count > 256 && spec.colors.length > 40) spec.colors.splice(B.colors.length - 1 - CAST_COLORS.length, 1);
  registerPalette(id, buildPalette(spec));
  const ENV = withUrlEnv(B.stack.apply({ ...B.env, palette: id, areas: [], bloom: { halo: 0 }, lights: { dither: 0.02 } }));
  const lights = B.lamps.map((l, i) => ({ name: `lamp${i + 1}`, ...l, color: hexToLinear(l.color), kind: 'point', intensity: 0.5, soft: true }));
  const gears = (def.gears ?? []).map((/** @type {any[]} */ [x, y, r, teeth, spokes, k, z, rpm]) => {
    const sh = gearShape(r, teeth, Math.max(1, spokes), spokes ? Math.max(3, r * 0.14) : r), art = createSprite(sh.w, sh.h, { z });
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
    for (let i = 0; i < solid.length; i++) {
      const a = solid[i][1], z = i + 1 < solid.length ? solid[i + 1][0] : def.width; if (z - a < 8 || a > (def.codeFrom ?? 1e9) + 200) continue;
      paintSurface(P, shapeFn(a, 290, z - a, 70, (x, y) => (y >= 322 + Math.floor(hash(x >> 3, 4) * 3) * 4 ? 1 : 0)), formFlat(), { ramp: [INK, R_DARK[0]], body: 0, occ: 0, light: { unlit: true } }, { z: 0.5 });
      if (def.specks) for (let k = 0; k < (z - a) / 9; k++) { const x = a + 4 + Math.floor(hash(k, a) * Math.max(1, z - a - 18)), y = 334 + Math.floor(hash(a, k) * 6) * 4; paintSurface(P, shapeRect(x, y, 4 + Math.floor(hash(k, 3) * 9), 2), formFlat(), { ramp: [PLUM, MAG, SEA, CYAN], body: hash(k, 8) > 0.5 ? 0 : 2, emis: 30, occ: 0 }, { z: 0.49 }); }
    }
    // foliage: real leaf masses. Trees near, a hedge line along the hills behind
    const crowns = makeBrief(def).crowns, rampOf = (/** @type {string} */ k) => plan.palette.ramps[plan.shapes.find((/** @type {any} */ q) => q.id === k).material.ramp];
    crowns.forEach((/** @type {any} */ c, /** @type {number} */ i) => { P.brush({ z: 0.515, occ: 0, emis: 0, mat: null, ztest: true }); crownMass(P, { x: c.x, y: c.y, rx: c.r, ry: c.r * 0.66, ramp: rampOf(i % 3 ? 'tone_leaf' : 'tone_leaf2'), body: 2, clumps: 5, marks: 0.34, gaps: 0.15, seed: seed + i * 13 }); });
    if (def.hedge) { const M = ctx.layers[B.layerOf.mid], mw = B.layerBox[B.layerOf.mid][0]; for (let x = 0, i = 0; x < mw + 40; x += 26 + hash(i, 6) * 26, i++) { const big = hash(i, 8); M.brush({ z: 0.6, occ: 0, emis: 0, mat: null, ztest: false }); crownMass(M, { x, y: 226 + hash(i, 4) * 16 - big * 14, rx: 30 + big * 20, ry: 20 + big * 16, ramp: rampOf(def.hedge), body: 2, clumps: 4, marks: 0.2, seed: seed + i }); } }
    def.art?.(P, { ramp });
    if (def.specks) {                                                  // cut machinery far behind, on its own plane
      const M = ctx.layers[B.layerOf.mid], mw = B.layerBox[B.layerOf.mid][0], rm = plan.palette.ramps[plan.shapes.find((/** @type {any} */ q) => q.id === 'works').material.ramp];
      for (let x = 60, i = 0; x < mw; x += 150 + (i * 67) % 90, i++) { const r = 46 + (i * 37) % 44, g = { ...gearShape(r, 18 + (i % 3) * 6, 5 + i % 3, r * 0.16), x: x - r, y: 150 + (i * 53) % 70 - r }; paintSurface(M, g, formBevel(g, { width: 2 }), { ramp: rm, body: 2 }, {}); }
    }
  } };
  const baked = bakeScene({ grid: GRID, layers: B.stack.layers, stages: [...ART.stages, ground], view: [W, H], size: B.size, seed: B.seed });
  return { def, plan, B, GRID, MAP: createTilemap(GRID, { inset: END }), ENV, lights, gears, baked, ramp };
}

/** @param {any} app @param {string} id @param {any} data */
export function createArea(app, id, data) {
  const K = prepare(id), { def, B, GRID, MAP, ENV, lights, gears, baked, ramp } = K, seed = app.seed, demo = !!app.param('demo', false), lines = MEMORY[id];
  const cam = createCamera({ viewW: W, viewH: H, seed });
  /** @type {any} */
  const sim = {
    def, cam, music, demo, ramp, app, floorAt,
    /** @param {string} s @param {any} [o] */ sound(s, o) { app.audio.play(s, o); },
    /** @param {string} a */ hit(a) { return !demo && app.input.pressed(a); },
    reset() {
      Object.assign(sim, { t: 0, tick: 0, done: false, doneT: 0, name: '', named: false, dead: 0, deadX: 0, deadY: 0, safe: 0, moved: RUN.started, wall: -999, chasing: false, broken: !!def.broken, bound: false, hold: 0, queue: [], say: null, sayT: 0, sayAge: 0, after: null, after2: null,
        told: new Set(), toast: '', toastT: 0, cardS: null, fadeT: 0, fadeCb: null, leaving: false, stuck: 0, hop: 0, calm: 0, slow: false, eT: 0, lastGoal: NaN, objective: '', uses: [], v: {}, box: { t: 0, x: 0, y: 0, cool: 1.6, flash: 0 }, cx: 0, cy: 80, cOn: false, saved: null });
      here.map = MAP; live.sim = sim; live.lights = lights;
      sim.world = createMoverWorld(MAP);
      const from = Number.isFinite(data.x) ? data.x : RUN.used ? NaN : Number(app.param('from', NaN)), x0 = Number.isFinite(from) ? from : def.start, y0 = def.arrive === 'fall' && !Number.isFinite(from) ? 60 : floorAt(x0);
      sim.ctl = createPlatformer(sim.world, x0 - 4, y0 - 16, { onEvent: (/** @type {string} */ type, /** @type {any} */ e) => app.events.emit(type, e) });
      sim.rides = def.rides.map((/** @type {any} */ r) => createRide(sim.world, { path: r.path, w: r.w, h: 6, speed: 46, wait: 0.9 }));
      sim.solids = def.blinks.map(() => null);
      sim.zones = createTriggers({ spawn: { x: x0 - 4, y: floorAt(x0) - 16 } });
      def.memories.forEach((/** @type {number[]} */ [x, y], /** @type {number} */ i) => { const z = sim.zones.add({ id: `m${i}`, kind: 'pickup', x: x - 5, y: y - 5, w: 10, h: 10, pad: 5 }); if (RUN.got.has(`${id}:${i}`)) z.taken = true; });
      def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => { const z = sim.zones.add({ id: `c${i}`, kind: 'checkpoint', x, y: 0, w: 12, h: H, spawnX: x, spawnY: floorAt(x) - 16 }); if (x <= x0 + 4) z.taken = true; });
      HERO.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1);
      sim.wind = createWind({ x: S.len(8), gust: S.len(12), seed }); ENV.areas.length = 0;
      for (const g of gears) if (g.kit) { g.kit.remove(); g.kit = null; }
      sim.life = createLife({ wind: sim.wind, events: app.events, collider: createCollider({ tilemap: MAP }), view: [W, H], seed, layers: B.stack });
      for (const g of gears) g.kit = sim.life.add(createPart({ layer: baked.buffers.surface, name: 'surface', art: g.art, x: g.x, y: g.y, pivot: [g.r, g.r], angles: 48, mode: 'z' }));
      lights.forEach((l, i) => { sim.life.add(createLamp({ x: l.x, y: l.y, color: l.color, intensity: l.intensity, soft: true, radius: l.radius, model: 'steady', important: i < 3, name: l.name })); });
      cam.setScene({ pxW: GRID.pxW, pxH: GRID.pxH }); cam.snap(sim.ctl.body);
      music.mode(def.music); def.init?.(sim);
      sim.folk = (def.folk ?? []).map((/** @type {any} */ f) => ({ ...f, at: f.x, dir: 1, rest: 0, walk: 0 }));
      for (const f of sim.folk) sim.uses.push({ get x() { return f.at; }, r: 15, folk: true, label: `talk to ${f.name[0] + f.name.slice(1).toLowerCase().replace(/ (.)/, (/** @type {string} */ m) => m.toUpperCase())}`, on: () => true, act: () => sim.talk(f.say[Math.min(f.say.length, sim.v.day ?? 1) - 1]) });
      if (Number.isFinite(from)) { def.resume?.(sim, x0); for (const l of def.story) if (l.x <= x0) sim.told.add(l); }
      if (id === 'village' && !RUN.started && !demo) sim.saved = loadSave();
      sim.plan();
    },
    // ---- what the areas call ------------------------------------------------------------------------------------
    /** he stops and listens; SPACE goes on @param {any[][]} l */
    talk(l) { sim.queue = l.slice(); sim.say = null; sim.hold = l.length; sim.after = null; },
    /** a line while he walks @param {any[]} l */
    tell(l) { if (sim.hold > 0) sim.queue.push(l); else { if (sim.queue.length > 1) sim.queue.length = 1; sim.queue.push(l); if (sim.say) sim.sayT = Math.min(sim.sayT, 0.8); } },
    /** @param {string} a @param {string} [b] @param {number} [d] @param {boolean} [big] */
    card(a, b = '', d = 2.4, big = false) { sim.cardS = { a, b, t: 0, d, big }; },
    /** @param {() => void} cb */ fade(cb) { sim.fadeT = 1; sim.fadeCb = cb; },
    /** @param {number} x @param {number} y his feet @param {boolean} [keep] no cut @param {number} [_face] */
    place(x, y, keep = false, _face) { sim.ctl.place(x - 4, y - 16); if (!keep) { HERO.reset(sim.ctl.anim.x, sim.ctl.anim.y, 1); cam.snap(sim.ctl.body); } },
    /** the developer's pointer goes there @param {number} x @param {number} y */ point(x, y) { sim.px = x; sim.py = y; },
    leave() { if (sim.leaving) return; sim.leaving = true; RUN.started = true; app.switchTo(def.next, {}, id === 'clockworks' ? { out: 24, hold: 4, in: 24, color: 0xffe6b0 } : { out: 10, hold: 2, in: 14 }); },
    finish() { if (sim.done) return; sim.done = true; sim.queue = []; sim.say = null; sim.hold = 0; sim.sound('pickup'); music.mode('end'); try { localStorage.removeItem(SAVE); } catch { /* private mode */ } typeName(sim); },
    /** @param {string} why */
    die(why) { if (sim.dead > 0 || (sim.safe > 0 && why !== 'fall') || sim.done || sim.leaving) return; sim.dead = 0.6; RUN.deaths++; sim.deadX = sim.ctl.anim.x; sim.deadY = Math.min(H - 8, sim.ctl.anim.y); sim.sound(sim.broken ? 'error' : 'hurt'); },
    /** @param {any} fx @param {number} cx @param {number} cy @param {boolean} flash */
    marquee(fx, cx, cy, flash) {
      const x = cx - 24, y = cy - 28, col = flash ? WHITE : MAG, ph = Math.floor(sim.tick / 4) % 6;
      if (flash) fx.rect(x, y, 48, 56, WHITE, 0.75); else for (let j = 4; j < 56; j += 6) fx.rect(x + 2, y + j, 44, 1, MAG, 0.6);
      for (let i = -ph; i < 48; i += 6) { const a = Math.max(0, i), w = Math.min(48, i + 4) - a; if (w > 0) { fx.rect(x + a, y, w, 1, col, 1); fx.rect(x + 48 - a - w, y + 55, w, 1, col, 1); } }
      for (let i = -ph; i < 56; i += 6) { const a = Math.max(0, i), h = Math.min(56, i + 4) - a; if (h > 0) { fx.rect(x + 47, y + a, 1, h, col, 1); fx.rect(x, y + 56 - a - h, 1, h, col, 1); } }
    },
    // ---- hazards that keep their own time ---------------------------------------------------------------------------
    /** @param {number} i */ glitch(i) { const [x0, x1, y] = def.glitches[i], T = (x1 - x0) / 34, u = (sim.t / T + i * 0.37) % 2; return { x: x0 + Math.floor((u < 1 ? u : 2 - u) * (x1 - x0) / 2) * 2, y }; },
    /** waits up, slams, rests, winds back up @param {number} i */
    piston(i) {
      const [, floor, ph] = def.pistons[i], P = 156, k = (sim.tick + Math.round(ph * P)) % P, up = floor - 92;
      return { tip: Math.min(floor, k < 66 ? up : k < 74 ? up + Math.round((k - 65) / 8 * 92) : k < 96 ? floor : up + 2 * Math.round((P - k) / 60 * 46)), hit: k === 74, safe: k < 66 ? (66 - k) / 60 : 0 };
    },
    // ---- the autopilot ------------------------------------------------------------------------------------------------
    plan() {
      if (!demo) return; const R = sim.rides, at = sim.ctl.anim.x, goal = def.goal(sim); sim.lastGoal = goal;
      const under = (/** @type {number} */ i) => ({ run: (/** @type {any} */ p, /** @type {any} */ h) => { const x = def.pistons[i][0], go = h.anim.x > x - 34 || sim.piston(i).safe > 0.85; p.input.set('right', h.anim.x < x - 40 || go); p.input.set('left', false); return h.anim.x > x + 22; } });
      const blink = () => ({ run: (/** @type {any} */ p) => { p.input.set('right', false); p.input.set('left', false); return sim.tick % BLINK < 10; } });
      const way = (def.route?.({ R, under, blink }) ?? []).filter((/** @type {any[]} */ q) => q[0] > at).map((/** @type {any[]} */ q) => q[1]); sim.routed = way.length > 0;
      sim.pilot = createPilot(sim.ctl, [...way, { to: goal }], { onEvent: (/** @type {string} */ t) => { if (t === 'stuck') sim.stuck++; } });
    },
    /** @param {number} dt @param {any} A */
    drive(dt, A) {
      const g = def.goal(sim); if (Math.abs(g - sim.lastGoal) > 3 && (!sim.routed || sim.pilot.done)) sim.plan();
      sim.pilot.update(dt);
      if (A.grounded && sim.hop <= 0) {
        def.glitches.forEach((/** @type {any} */ _q, /** @type {number} */ i) => { if (!sim.broken) return; const q = sim.glitch(i), d = q.x - A.x; if (d > 12 && d < 40 && Math.abs(q.y - A.y) < 30) sim.hop = 18; });
        for (const [x0, , y] of def.thorns) { const d = x0 - A.x; if (d > 0 && d < 16 && Math.abs(y - A.y) < 20) sim.hop = 18; }
      }
      if (sim.hop > 0) { sim.hop--; sim.pilot.input.set('jump', sim.hop > 0); sim.pilot.input.update(); }
    },
    // ---- one tick ---------------------------------------------------------------------------------------------------------
    /** @param {number} dt @param {any} input */
    step(dt, input) {
      sim.t += dt; sim.tick++; sim.toastT = Math.max(0, sim.toastT - dt); if (!sim.done) RUN.ticks++;
      const { world, ctl, life } = sim, A = ctl.anim;
      for (const g of gears) if (Math.abs(g.x - cam.x - W / 2) < W) g.kit.turnTo(Math.sign(g.rpm) * Math.floor(sim.tick / Math.round(75 / Math.abs(g.rpm))) * 7.5);
      if (sim.cardS && (sim.cardS.t += dt) > sim.cardS.d) { sim.cardS = null; const f = sim.after2; sim.after2 = null; f?.(); }
      if (sim.fadeT > 0) { const b = sim.fadeT; sim.fadeT -= dt; if (b > 0.5 && sim.fadeT <= 0.5) { sim.fadeCb?.(); sim.fadeCb = null; } }
      sim.speak(dt, A); sim.stroll(dt, A);
      const frozen = sim.hold > 0 || sim.fadeT > 0.35 || (sim.cardS && sim.cardS.big);
      if (sim.dead > 0) {
        sim.dead -= dt;
        if (sim.dead <= 0) { sim.zones.respawn(ctl.body); ctl.place(ctl.body.x, ctl.body.y); sim.safe = 1.1; sim.box.t = 0; sim.box.cool = 1.6; if (sim.v.boxes) sim.v.boxes = []; if (sim.chasing) sim.wall = Math.min(sim.wall, ctl.body.x - 230); HERO.reset(A.x, A.y, 1); cam.snap(ctl.body); sim.hop = 0; sim.plan(); }
      } else if (!sim.done) {
        sim.safe = Math.max(0, sim.safe - dt); world.update(dt); for (const r of sim.rides) r.update(dt);
        def.blinks.forEach((/** @type {number[]} */ [x, y, w], /** @type {number} */ i) => { const on = sim.broken && sim.tick % BLINK < BLINK_ON; if (on && !sim.solids[i]) sim.solids[i] = world.addSolid(x, y, w, 6, { oneWay: true }); else if (!on && sim.solids[i]) { world.removeSolid(sim.solids[i]); sim.solids[i] = null; } });
        const still = frozen || sim.bound || sim.leaving || sim.calm > 0; sim.calm--;
        if (still) IDLE.update(); else if (demo) sim.drive(dt, A);
        ctl.update(dt, still ? IDLE : demo ? sim.pilot.input : input);
        sim.zones.update(ctl.body, sim.touch);
        if (Math.abs(A.x - def.start) > 12) sim.moved = RUN.started = true;
        if (ctl.body.y > GRID.pxH + 20 && !(def.falls && A.x > def.falls)) { sim.safe = 0; sim.die('fall'); }
        if (sim.broken) for (let i = 0; i < def.glitches.length; i++) { const g = sim.glitch(i); if (!frozen && Math.abs(A.x - g.x) < 10 && A.y > g.y - 13 && A.y - 18 < g.y) sim.die('glitch'); }
        for (const [a, b, y] of def.thorns) if (A.x > a - 2 && A.x < b + 2 && A.y > y - 9 && A.y < y + 4) sim.die('thorns');
        for (let i = 0; i < def.pistons.length; i++) { const p = sim.piston(i), x = def.pistons[i][0]; if (Math.abs(A.x - x) < 17 && A.y - 22 < p.tip && A.y > p.tip - 60) sim.die('crushed'); if (p.hit && Math.abs(A.x - x) < 260) { sim.sound('land_hard', { x, y: p.tip }); cam.addTrauma(0.18); } }
        if (!frozen) { sim.use(dt, A); sim.hunt(dt, A); }
        def.update?.(sim, dt, A);
        if (def.exit && A.x > def.exit) sim.leave();
      } else { sim.doneT += dt; if (sim.auto && sim.doneT > 6 && !sim.named) { sim.name = 'Pixel'; sim.named = true; sim.doneT = 10; } }
      const k = Math.min(1, dt * 6); sim.cx += ((sim.px ?? A.x + 46) - sim.cx) * k; sim.cy += ((sim.py ?? 120) - sim.cy) * k;
      HERO.update(dt, A, sim.wind.sample); life.actor(ctl.body, A.vx, A.vy); life.update(dt, cam); cam.update(dt, ctl.body);
    },
    /** the story: lines by place, and the one being said @param {number} dt @param {any} A */
    speak(dt, A) {
      if (sim.hold <= 0 && !sim.cardS?.big) for (const s of def.story) if (!sim.told.has(s) && A.x >= s.x && A.x < s.x + 400 && (s.when !== 'broken' || sim.broken) && sim.dead <= 0) { sim.told.add(s); if (s.hold) sim.talk(s.lines); else { sim.queue.length = 0; for (const l of s.lines) sim.queue.push(l); if (sim.say) sim.sayT = Math.min(sim.sayT, 0.7); } }
      if (sim.say) {
        const len = sim.say[1].length, shown = sim.sayAge * 46; sim.sayAge += dt; sim.sayT -= dt;
        if (shown < len && sim.tick % 5 === 0) sim.sound('blip', { gain: 0.16, pitch: sim.say[0] === 'DEV' || sim.say[0] === '???' ? 0.6 : sim.say[0] === 'YOU' ? 1 : 1.3 });
        const press = sim.sayAge > (sim.slow ? 1.3 : 0.15) && (sim.hit('interact') || (sim.hold > 0 && sim.hit('confirm')));
        if (press && shown < len) sim.sayAge = len / 46 + 0.16;
        else if (press || ((demo || sim.hold <= 0) && sim.sayT <= 0)) { sim.say = null; if (sim.hold > 0 && --sim.hold === 0) { sim.calm = 10; sim.slow = false; const f = sim.after; sim.after = null; f?.(); } }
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
    /** things he can do with E @param {number} dt @param {any} A */
    use(dt, A) {
      sim.near = null; for (const u of sim.uses) if (Math.abs(A.x - u.x) <= u.r && A.grounded && u.on() && (!sim.near || (sim.near.folk && !u.folk) || (!!sim.near.folk === !!u.folk && Math.abs(A.x - u.x) < Math.abs(A.x - sim.near.x)))) sim.near = u;
      sim.eT = sim.near && !sim.near.folk && Math.abs(sim.near.x - sim.lastGoal) < 4 && Math.abs(A.x - sim.near.x) < 13 ? sim.eT + dt : 0;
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
      if (type === 'pickup') { const i = +z.id.slice(1); RUN.got.add(`${id}:${i}`); sim.sound('pickup'); sim.toast = lines[i]; sim.toastT = 4.5; }
      else if (type === 'checkpoint') { sim.sound('ignite'); sim.save(z.spawnX); }
    },
    /** @param {number} x */
    save(x) { if (demo) return; try { localStorage.setItem(SAVE, JSON.stringify({ area: id, x, got: [...RUN.got], deaths: RUN.deaths, ticks: RUN.ticks })); } catch { /* private mode */ } },
  };
  /** the ground at column x @param {number} x */
  function floorAt(x) { for (let ty = 8; ty < GRID.h; ty++) if (GRID.kinds[ty * GRID.w + (x >> 3)] === 1 && GRID.kinds[(ty - 1) * GRID.w + (x >> 3)] !== 1) { const y = ty * 8; if (!def.ledges.some((/** @type {any[]} */ l) => x >= l[0] && x < l[1] && l[2] === y)) return y; } return 320; }
  sim.reset();
  RUN.used = true; if (id !== 'village' && !Number.isFinite(data.x)) sim.save(def.start);

  const seen = (/** @type {number} */ x, m = 60) => x > cam.x - m && x < cam.x + W + m;
  const T = { font: FONT_UI, color: 0xf0d8b8, shadow: INK };
  let ui = /** @type {any} */ (null);
  const u = {
    /** @param {number} x @param {number} y @param {number} w @param {number} h @param {number} edge */
    plate(x, y, w, h, edge) { ui.rect(x, y, w, h, edge, 1); ui.rect(x + 1, y + 1, w - 2, h - 2, 0x1a1014, 1); },
    /** @param {string} s @param {number} x @param {number} y @param {number} [c] @param {any} [f] */
    text(s, x, y, c = T.color, f = TEXT) { font.draw(ui, s, x, y, { font: f, color: c, align: 'center', shadow: INK }); },
  };
  return {
    camera: cam, sim,
    enter() { app.renderer.setEnvironment(ENV); app.renderer.preloadPalette(id); app.setLayers(baked); },
    exit() { for (const g of gears) if (g.kit) { g.kit.remove(); g.kit = null; } },
    update(/** @type {number} */ dt) {
      if (app.input.pressed('music') || app.input.pressed('attack')) music.toggle();
      if (sim.moved && !demo) music.start();
      if (!sim.moved && sim.saved && app.input.pressed('dash')) { const d = sim.saved; RUN.got = new Set(d.got); RUN.deaths = d.deaths | 0; RUN.ticks = d.ticks ?? 0; RUN.started = true; sim.leaving = true; app.switchTo(d.area, d.area === 'village' ? {} : { x: d.x }); }
      if (sim.moved && !sim.done && def.id !== 'village' && sim.hold <= 0 && app.input.pressed('restart')) { sim.safe = 0; sim.die('fall'); }
      if (sim.named && sim.doneT > 15 && app.input.pressed('confirm') && !sim.leaving) { sim.leaving = true; RUN.got.clear(); RUN.deaths = RUN.ticks = 0; RUN.started = false; app.switchTo('village'); }
      sim.step(dt, app.input); music.update();
    },
    time(/** @type {number} */ t) { sim.reset(); for (let i = 0, n = Math.round(t / STEP); i < n; i++) sim.step(STEP, IDLE); },
    render(/** @type {any} */ r) {
      const A = sim.ctl.anim, b = r.batch, fx = r.fx, fr = Math.floor(sim.tick / 6);
      sim.life.draw(b, 0, r.camera); neighbours(sim, r, A, seen); def.draw?.(sim, r, A);
      // memories: fireflies while the world is whole, code once he has broken it
      def.memories.forEach((/** @type {number[]} */ [x, y], /** @type {number} */ i) => {
        if (sim.zones.get(`m${i}`).taken || !seen(x)) return; b.style(ST.glow);
        if (!sim.broken) { const a = sim.t * 1.6 + i * 2, X = x + Math.round(Math.cos(a) * 4), Y = y + Math.round(Math.sin(a * 1.7) * 3); b.rect(X - 1, Y - 1, 3, 3, GOLD); b.rect(X - 2, Y, 1, 1, PALE[2]); b.rect(X + 2, Y, 1, 1, PALE[2]); r.addLight({ x: X, y: Y, color: [1, .62, .2], intensity: .28, radius: 40, kind: 'point', soft: true }); return; }
        const Y = y + (Math.floor(sim.t * 2 + i) % 2); for (const s of [-1, 1]) { b.rect(x + s * 5 - (s > 0 ? 1 : 0), Y - 4, 2, 9, CYAN); b.rect(x + s * 3, Y - 4, 2, 1, CYAN); b.rect(x + s * 3, Y + 4, 2, 1, CYAN); } b.rect(x - 1, Y - 1, 3, 3, WHITE);
        r.addLight({ x, y, color: hexToLinear(CYAN), intensity: .22, radius: 36, kind: 'point', soft: true });
      });
      def.checks.forEach((/** @type {number} */ x, /** @type {number} */ i) => {
        if (!seen(x)) return; const y = floorAt(x), on = sim.zones.get(`c${i}`).taken;
        if (id === 'road') { b.style(ST.solid); b.rect(x, y - 34, 2, 34, R_DARK[3]); b.rect(x - 3, y - 2, 8, 2, R_DARK[2]); b.rect(x, y - 34, 9, 2, R_DARK[3]); b.rect(x + 4, y - 31, 7, 9, R_DARK[1]); if (on) { b.style(ST.bulb); b.rect(x + 5, y - 30, 5, 7, GOLD); r.addLight({ x: x + 7, y: y - 26, color: [1, .46, .15], intensity: .6, radius: 110, kind: 'point', soft: true }); } }
        else { b.style(ST.prop); b.rect(x - 5, y - 12, 11, 11, on ? STEEL[3] : STEEL[1]); b.rect(x - 2, y - 12, 5, 4, on ? WHITE : STEEL[0]); b.rect(x - 3, y - 6, 7, 5, on ? CYAN : STEEL[0]); }
      });
      for (const [a, z, y] of def.thorns) if (seen(a)) { b.style(ST.solid); for (let x = a; x < z; x += 4) { const h = 6 + Math.floor(hash(x, 3) * 8); b.rect(x, y - h, 2, h, R_DARK[3]); b.rect(x - 1, y - Math.floor(h * .6), 5, 1, R_DARK[4]); b.rect(x + 1, y - h - 2, 1, 2, ROSE[2]); } }
      for (const d of sim.rides) if (seen(d.x)) {
        b.style(ST.solid);
        if (id === 'road') { for (let i = 0; i < 4; i++) { b.rect(d.x + i * 10, d.y, 9, 5, PALE[0]); b.rect(d.x + i * 10, d.y, 9, 1, PALE[1]); } b.rect(d.x + 2, d.y + 5, 36, 2, R_DARK[2]); }
        else { const c = ramp('copper'); b.rect(d.x, d.y, 40, 2, c[3]); b.rect(d.x, d.y + 2, 40, 4, R_DARK[3]); for (let i = 3; i < 40; i += 11) b.rect(d.x + i, d.y + 3, 2, 2, c[3]); b.rect(d.x + 16, d.y + 6, 8, 4, R_DARK[3]); b.circle(d.x + 20, d.y + 12, 5, c[2]); b.circle(d.x + 20, d.y + 12, 2, R_DARK[0]); }
      }
      for (let i = 0; i < def.pistons.length; i++) { const x = def.pistons[i][0]; if (!seen(x)) continue; const t = sim.piston(i).tip, c = ramp('copper'), q = ramp('iron'); b.style(ST.solid); b.rect(x - 4, 38, 8, t - 54, q[2]); b.rect(x - 2, 38, 2, t - 54, q[4]); b.rect(x - 14, t - 18, 28, 14, q[1]); b.rect(x - 14, t - 18, 28, 2, q[3]); b.rect(x - 16, t - 5, 32, 5, c[2]); b.rect(x - 16, t - 1, 32, 1, c[4]); for (let j = -10; j < 12; j += 8) b.rect(x + j, t - 12, 3, 3, c[2]); }
      if (sim.broken) {
        const k = sim.tick % BLINK, on = k < BLINK_ON, late = on && k > BLINK_ON - 54 && Math.floor(k / 5) % 2;                                // ground that forgets to be there
        def.blinks.forEach((/** @type {number[]} */ [x, y, w], /** @type {number} */ i) => { if (!seen(x)) return; b.style(ST.glow); if (on && !late) { b.rect(x, y, w, 2, CYAN); for (let j = 0; j < w; j += 5) b.rect(x + j, y + 2, 4, 4, (j / 5 + fr + i) % 3 < 1 ? MAG : INK); } else for (let j = 0; j < w; j += 8) b.rect(x + j, y, 3, 1, PLUM); });
        for (let i = 0; i < def.glitches.length; i++) {
          const g = sim.glitch(i); if (!seen(g.x)) continue; b.style(ST.glow);
          for (let q = 0; q < 8; q++) { const w = 5 + Math.floor(hash(fr + q, i) * 12), dx = Math.floor((hash(fr, q + i * 9) - 0.5) * 10); b.rect(g.x - (w >> 1) + dx, g.y - 2 - q * 2, w, 2, q % 3 === 0 ? CYAN : q % 3 === 1 ? MAG : INK); }
          b.rect(g.x - 4, g.y - 13, 3, 3, WHITE); b.rect(g.x + 2, g.y - 13, 3, 3, WHITE); r.addLight({ x: g.x, y: g.y - 8, color: hexToLinear(MAG), intensity: .35, radius: 46, kind: 'point', soft: true });
        }
      }
      if (!(sim.dead > 0) && !(sim.safe > 0 && Math.floor(sim.tick / 4) % 2) && !sim.done) HERO.draw(r);
      if (!sim.done) r.addLight({ x: A.x, y: A.y - 16, color: hexToLinear(0xffe8d0), intensity: .3, radius: 54, kind: 'point', soft: true, important: true, name: 'hero' });
      if (sim.near) { b.style(ST.glow); const x = sim.near.x, y = A.y - 44 + Math.floor(sim.t * 2) % 2; b.rect(x - 1, y, 3, 7, GOLD); b.rect(x - 1, y + 9, 3, 3, GOLD); }
      sim.life.draw(b, 1); sim.life.drawFx(fx);
      if (sim.dead > 0) for (let i = 0; i < 18; i++) { const q = 1 - sim.dead / 0.6, a = hash(i, 5) * TAU, d = Math.round(q * 26 * (0.4 + hash(i, 2))); fx.rect(Math.round(sim.deadX + Math.cos(a) * d), Math.round(sim.deadY - 12 + Math.sin(a) * d), 3, 2, sim.broken ? (i % 2 ? MAG : CYAN) : (i % 2 ? PALE[2] : ASH[2]), 1); }
      if (sim.box.t > 0 || sim.box.flash > 0) sim.marquee(fx, sim.box.x, sim.box.y, sim.box.flash > 0);
      def.fx?.(sim, r, A);
      if (sim.chasing) { const x = Math.round(sim.wall), f = Math.floor(sim.tick / 5); fx.rect(x - 700, 0, 690, H, INK, 1); for (let y = 0; y < H; y += 8) { const w = Math.floor(hash(f, y) * 26); fx.rect(x - 11, y, w, 8, INK, 1); if (hash(y, f) > 0.55) fx.rect(x - 11 + w, y + 2, 5 + Math.floor(hash(y, f + 1) * 14), 3, hash(f, y + 3) > 0.5 ? MAG : CYAN, 1); } }
      if (sim.cOn && !sim.done) { const x = Math.round(sim.cx), y = Math.round(sim.cy); fx.poly([x - 2, y - 4, x - 2, y + 38, x + 8, y + 29, x + 15, y + 44, x + 24, y + 40, x + 17, y + 26, x + 30, y + 26], INK, 1, 7); fx.poly([x, y, x, y + 33, x + 8, y + 25, x + 16, y + 41, x + 21, y + 39, x + 14, y + 23, x + 25, y + 23], WHITE, 1, 7); }
      sim.life.lights(r); sim.life.areas(ENV);
    },
    drawUi(/** @type {any} */ q) {
      ui = q; const A = sim.ctl.anim; if (sim.done) { ending(sim, ui, u); return; }
      if (!sim.moved && id === 'village') {
        font.draw(ui, 'WILLOWMERE', W / 2, 16, { font: BIG, color: GOLD, align: 'center', shadow: INK, outline: INK });
        u.text('a cosy little village', W / 2, 58, 0xf0c8b8); u.plate(W / 2 - 262, 80, 524, 26, 0x8f6446); u.text('ARROWS move   SPACE jump   E talk   M music', W / 2, 86);
        if (sim.saved) { u.plate(W / 2 - 90, 112, 180, 26, GOLD); u.text('C  continue', W / 2, 118, GOLD); }
      } else {
        const n = RUN.got.size; if (n) { u.plate(W - 86, 8, 78, 26, sim.broken ? SEA : 0x8f6446); u.text(sim.broken ? `{ } ${n}` : `* ${n}`, W - 47, 14, sim.broken ? CYAN : GOLD); }
        if (sim.objective) { const bad = sim.objective.startsWith('RETURN'), w = font.measure(sim.objective, TEXT) + 20, j = bad && sim.tick % 40 < 4 ? 2 : 0; u.plate(8 + j, 8, w, 38, bad ? 0xd8402c : 0x8f6446); font.draw(ui, sim.broken ? 'NOW' : 'TODAY', 18 + j, 13, { font: SMALL, color: 0xb89878 }); font.draw(ui, sim.objective, 18 + j, 25, { font: TEXT, color: bad ? 0xff8a58 : 0xf4f0e0 }); }
      }
      if (sim.near && sim.hold <= 0) { const s = `E  ${sim.near.label}`, w = font.measure(s, TEXT) + 18, x = Math.round(Math.max(4, Math.min(W - w - 4, sim.near.x - cam.x - w / 2))), y = Math.round(A.y - 76); u.plate(x, y, w, 25, GOLD); font.draw(ui, s, x + 9, y + 6, { font: TEXT, color: GOLD }); }
      def.ui?.(sim, ui, u);
      if (sim.toastT > 0) { const ls = font.wrap(sim.toast, W - 50, TEXT), w = Math.max(...ls.map((/** @type {string} */ l) => font.measure(l, TEXT))) + 28, h = 8 + ls.length * 19; u.plate((W - w) >> 1, H - 5 - h, w, h, sim.broken ? SEA : 0x8f6446); ls.forEach((/** @type {string} */ l, /** @type {number} */ i) => u.text(l, W / 2, H + 1 - h + i * 19, sim.broken ? 0xb0f0dc : 0xffe6b0)); }
      if (sim.say && (sim.moved || sim.t > 1)) {
        const [who, text] = sim.say, col = VOICE[who] ?? 0xb8c8e0, w = 600, x = (W - w) >> 1, ls = font.wrap(text, w - 28, TEXT), h = 28 + ls.length * 20, y = sim.moved ? 52 : H - 5 - h;
        let left = Math.floor(sim.sayAge * 46); u.plate(x, y, w, h, col); font.draw(ui, who, x + 14, y + 8, { font: SMALL, color: col });
        if (sim.hold > 0 && left > text.length && Math.floor(sim.t * 3) % 2) font.draw(ui, 'SPACE', x + w - 14, y + 8, { font: SMALL, color: col, align: 'right' });
        ls.forEach((/** @type {string} */ l, /** @type {number} */ i) => { if (left > 0) font.draw(ui, l.slice(0, left), x + 14, y + 22 + i * 20, { font: TEXT, color: 0xf4f0f8 }); left -= l.length; });
      }
      if (sim.cardS) { const c = sim.cardS, a = Math.min(1, c.t * 3, (c.d - c.t) * 2); if (c.big) { ui.rect(0, 0, W, H, INK, Math.min(1, c.t * 5, (c.d - c.t) * 3)); const g = sim.tick % 37 < 3 ? 4 : 0; if (c.t > .7) { if (g) font.draw(ui, c.a, W / 2 - g, 158, { font: BIG, color: MAG, align: 'center' }); font.draw(ui, c.a, W / 2 + g, 158, { font: BIG, color: g ? CYAN : GOLD, align: 'center' }); } } else { ui.rect(0, 138, W, 68, INK, a * .8); font.draw(ui, c.a, W / 2, 152, { font: MEDIUM, color: GOLD, align: 'center', alpha: a }); if (c.b) u.text(c.b, W / 2, 182); } }
      if (sim.fadeT > 0) ui.rect(0, 0, W, H, INK, Math.min(1, sim.fadeT > .5 ? (1 - sim.fadeT) * 2.2 : sim.fadeT * 2.2));
    },
    inspect() { const A = sim.ctl.anim; return { area: id, x: Math.round(A.x), y: Math.round(A.y), vx: Math.round(A.vx), state: A.state, camX: Math.round(cam.x), hold: sim.hold, step: sim.v.step ?? sim.v.boss ?? sim.v.read ?? sim.v.tug, day: sim.v.day, broken: sim.broken, done: sim.done, named: sim.named, stuck: sim.stuck, deaths: RUN.deaths, got: RUN.got.size, total: TOTAL, wall: Math.round(sim.wall), objective: sim.objective, say: sim.say?.[1] ?? '', inset: END, lamps: B.lamps.length, regions: B.regions.length, life: { ...sim.life.stats } }; },
    boxes() { const A = sim.ctl.anim; return [{ name: 'hero', role: 'hero', state: HERO.states.state, x: A.x - 8, y: A.y - HERO_H - 2, w: 16, h: HERO_H + 2 }]; },
  };
}

/** the neighbours at their work @param {any} sim @param {any} r @param {any} A @param {(x: number) => boolean} seen */
function neighbours(sim, r, A, seen) {
  const T = sim.t, b = r.batch;
  for (const f of sim.folk) {
    const x = Math.round(f.at); if (!seen(x)) continue; const R = PEOPLE[/** @type {keyof typeof PEOPLE} */ (f.who)], p = R.pose, y = sim.floorAt(f.at), close = Math.abs(A.x - x) < 50;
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
/** his name, typed by the player @param {any} sim */
function typeName(sim) {
  if (sim.demo || typeof addEventListener === 'undefined' || typeof document === 'undefined') { sim.auto = true; return; }
  const on = (/** @type {KeyboardEvent} */ e) => {
    if (sim.doneT < 2.4) return; e.stopImmediatePropagation(); if (e.key !== 'F5' && !e.metaKey && !e.ctrlKey) e.preventDefault();
    if (e.key === 'Enter' && sim.name.trim()) { sim.name = sim.name.trim(); sim.named = true; sim.doneT = 10; removeEventListener('keydown', on, true); sim.sound('pickup'); }
    else if (e.key === 'Backspace') sim.name = sim.name.slice(0, -1); else if (/^[ -~]$/.test(e.key) && sim.name.length < 14) { sim.name += e.key; sim.sound('blip'); }
  };
  addEventListener('keydown', on, true);
}
/** @param {any} sim @param {any} ui @param {any} u */
function ending(sim, ui, u) {
  const t = sim.doneT; ui.rect(0, 0, W, H, INK, Math.min(1, t)); if (t < 1.2) return;
  if (!sim.named) {
    u.text('DEV', W / 2, 70, MAG); u.text('before you go. the save file needs a name.', W / 2, 92, WHITE); u.text('what do you want to be called?', W / 2, 112, WHITE); if (t < 2.4) return;
    u.text('npc_07.displayName =', W / 2, 150); u.text(`"${sim.name}${Math.floor(t * 2) % 2 ? '_' : ' '}"`, W / 2, 174, CYAN, MEDIUM); u.text('type a name, then press ENTER', W / 2, 226, 0x9a8478); return;
  }
  const k = t - 10, all = RUN.got.size >= TOTAL;
  if (k > .3) u.text('FILE SAVED', W / 2, 40, GOLD, MEDIUM); if (k > 1.4) u.text('Launch day. A traveler walks up to the well.', W / 2, 88);
  if (k > 2.8) { u.text(`"Hi. I am ${sim.name}.`, W / 2, 116, 0x8fe0cc); u.text('What would you like to talk about?"', W / 2, 136, 0x8fe0cc); }
  if (k > 4) { u.text('nobody is a placeholder.', W / 2, 174, CYAN); if (all) { u.text('Behind the well, a small dog called Pixel', W / 2, 202, GOLD); u.text('barks for the first time.', W / 2, 222, GOLD); } }
  if (k > 5) { const s = Math.floor(RUN.ticks / 60); u.text(`memories ${RUN.got.size}/${TOTAL}   ·   undone ${RUN.deaths} times   ·   ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, W / 2, 262); u.text('SPACE  play again', W / 2, 310, 0x9a8478); }
}

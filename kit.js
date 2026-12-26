// @ts-check
// Shared by every area: the cast, the colours that mean something, gears, small props.
import { setFrame, rampFrom, createHero, createBiped, createQuadruped, makeStyle, Z, shapeFn } from './engine/pixelcore.js';

export const W = 640, H = 360, S = setFrame(W, H), TAU = Math.PI * 2;
export const SKIN = rampFrom([0x4a2a20, 0xa8704c, 0xe0ac84, 0xfadcc0], 5), TOP = rampFrom([0x2a6c6c, 0x52b4a8, 0xb0f0dc], 5);
export const LEGS = rampFrom([0x1a1826, 0x3c3850, 0x686080], 4), SCARF = rampFrom([0x7a1c18, 0xd8402c, 0xff8a58], 4), HAIR = rampFrom([0x3a1c14, 0x8a4a28, 0xc88048], 4);
export const STEEL = rampFrom([0x46548c, 0x8ca0cc, 0xdce8f8], 4), ROSE = rampFrom([0x6a2c44, 0xb85c78, 0xf0a8b0], 4), OCHRE = rampFrom([0x5c3c18, 0xb07c34, 0xeccc84], 4), ASH = rampFrom([0x4a464c, 0x98949c, 0xe4e0e4], 4);
export const GILT = rampFrom([0x6a3c10, 0xd89030, 0xffe08a], 4);
export const R_DARK = rampFrom([0x140e16, 0x241a22, 0x382a30, 0x56424a], 5), PALE = rampFrom([0x8a5a34, 0xe0b070, 0xffe6b0], 5);
/** the fur of THE BUG; only the areas that ask for it (def.ramps) have it in their palette */
export const VIOLET = rampFrom([0x2e2048, 0x6a4c94, 0x9474c4, 0xc8b0ec], 5);
export const MAG = 0xff2f9a, CYAN = 0x3ce8e0, WHITE = 0xf4f0f8, INK = 0x0c0810, PLUM = 0x8a1858, SEA = 0x3a8c88, GOLD = 0xffd69a;
/** what came out of the tear; in the palette of every area where he has hearts */
export const GLITCH = [INK, PLUM, 0xc0207a, MAG, 0xff9ad0];
export const CAST_COLORS = [MAG, CYAN, WHITE, INK, PLUM, SEA, GOLD], CAST_RAMPS = [R_DARK, PALE, SKIN, TOP, LEGS, SCARF, HAIR, STEEL, GILT];

/** a seeded value 0..1 for a held step @param {number} a @param {number} b */
export const hash = (a, b) => { let n = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

export const HERO_H = 26;
const look = { skin: SKIN, top: TOP, legs: LEGS, hair: HAIR, brow: LEGS[0], outline: INK, head: 0.34, face: true };
/** the map he stands on now (set by the running area) */
export const here = { map: /** @type {any} */ (null) };
export const HERO = createHero({ ...look, H: HERO_H, z: Z.HERO, name: 'hero', cloth: { joint: 'neck', ramp: SCARF, n: 6 }, ground: (x, y) => (here.map ? here.map.groundBelow(x, y - 2, H) : y) });
const person = (/** @type {string} */ name, /** @type {any} */ o) => createBiped({ ...look, H: HERO_H, z: Z.ACTOR, name, ...o });
export const PEOPLE = {
  traveler: person('traveler', { top: STEEL, legs: STEEL, hair: SCARF, H: 28, build: 1.15 }),
  mira: person('mira', { top: ROSE, legs: ROSE, hair: OCHRE, hem: 0.12, hairLen: 0.14, over: ASH, overSpan: 0.5 }),
  bram: person('bram', { top: OCHRE, hair: LEGS, H: 29, build: 1.3, sleeve: 'short' }),
  tobb: person('tobb', { top: ASH, hair: ASH, H: 24, hem: 0.2 }),
  // ordinary people, with ordinary things to say
  anna: person('anna', { top: TOP, legs: LEGS, hair: SCARF, hem: 0.14, hairLen: 0.16, over: ASH, overSpan: 0.45 }),
  rosa: person('rosa', { top: ROSE, legs: LEGS, hair: ASH, H: 23, hem: 0.22 }),
  otto: person('otto', { top: HAIR, legs: OCHRE, hair: OCHRE, H: 27, build: 1.2 }),
  lute: person('lute', { top: SCARF, legs: TOP, hair: HAIR, hairLen: 0.1 }),
  king: person('king', { top: SCARF, legs: SCARF, hair: ASH, H: 28, build: 1.3, hem: 0.2 }),
  guard: person('guard', { top: STEEL, legs: LEGS, hair: STEEL, H: 29, build: 1.25 }),
  lila: person('lila', { top: OCHRE, legs: OCHRE, hair: SCARF, H: 18, hem: 0.14, hairLen: 0.14 }),
  pip: person('pip', { top: TOP, legs: LEGS, hair: OCHRE, H: 17 }),
  walker: person('walker', { top: LEGS, legs: HAIR, hair: HAIR, H: 26, hem: 0.1 }),
  maid: person('maid', { top: ASH, legs: ROSE, hair: HAIR, H: 25, hem: 0.16, hairLen: 0.18 }),
  peddler: person('peddler', { top: OCHRE, legs: LEGS, hair: ASH, H: 25, build: 1.2, hem: 0.12 }),
  marta: person('marta', { top: ASH, legs: ROSE, hair: OCHRE, H: 27, build: 1.2, hem: 0.16 }),
  shepherd: person('shepherd', { top: HAIR, legs: LEGS, hair: ASH, H: 26, hem: 0.18 }),
  juno: person('juno', { top: SCARF, legs: LEGS, hair: LEGS, H: 18 }),
  leo: person('leo', { top: STEEL, legs: HAIR, hair: ASH, H: 24, hem: 0.1 }),
  hanne: person('hanne', { top: TOP, legs: TOP, hair: OCHRE, H: 25, hem: 0.18, hairLen: 0.2 }),
  greeter: person('greeter', { top: SCARF, legs: LEGS, hair: HAIR }),
  jonas: person('jonas', { top: LEGS, legs: LEGS, hair: ASH, H: 28, build: 1.3, hem: 0.14 }),
  old: person('old', { top: ASH, legs: ASH, skin: ASH, hair: ASH }),
  sketch: person('sketch', { top: PALE, legs: PALE, skin: PALE, hair: PALE }),
  sailor: person('sailor', { top: STEEL, legs: STEEL, skin: STEEL, hair: STEEL, face: false }),
  keeper: person('keeper', { top: STEEL, legs: STEEL, skin: STEEL, hair: ASH, H: 28, hem: 0.2, face: false }),
  real: person('real', { top: GILT, legs: STEEL, hair: OCHRE, H: 30, build: 1.15 }),
  dummy: person('dummy', { top: GILT, legs: GILT, skin: GILT, hair: GILT, face: false }),
  seven: person('seven', { top: VIOLET, legs: LEGS, hair: OCHRE, hem: 0.1 }),
  big7: person('big7', { top: VIOLET, legs: LEGS, hair: OCHRE, hem: 0.1, H: 78, build: 1.15 }),      // NPC_07 after he scales himself to 300% with the devs' cursor      // NPC_07 v31: the real character the devs made to replace him
  wood: person('wood', { top: SCARF, legs: LEGS, hair: LEGS, H: 29, build: 1.3 }),
};
export const DOG = createQuadruped({ L: 16, coat: OCHRE, belly: ASH.slice(1), outline: INK, ears: 'flop', earLen: 1.1, headSize: 0.27, neck: 0.05, snout: 0.75, girth: 0.44, legs: 0.36, tailLen: 0.42, tailW: 0.11, z: Z.ACTOR, name: 'pixel' });
export const SHEEP = createQuadruped({ L: 18, coat: ASH.slice(1), dark: LEGS, outline: INK, girth: 0.62, legs: 0.3, ears: 'flop', tailLen: 0.14, z: Z.ACTOR, name: 'sheep' });
/** a figure that was never textured @param {string} name @param {number[]} ramp */
export const blank = (name, ramp) => person(name, { top: ramp, legs: ramp, skin: ramp, hair: ramp });

const flat = (/** @type {any} */ o) => makeStyle({ z: 0.45, occ: 0, emis: 0, emisGI: null, outline: null, shade: 'flat', ...o });
export const ST = { wall: flat({ z: 0.36, emis: 26, emisGI: 0 }), pane: flat({ z: 0.36, emis: 110, emisGI: 0 }), paper: flat({ z: 0.6, emis: 90, emisGI: 0 }), line: flat({ z: 0.58, emis: 90, emisGI: 0 }), floor: flat({ z: 0.385, emis: 80, emisGI: 0 }), him: flat({ z: 0.41, emis: 70, emisGI: 0 }), twin: flat({ z: 0.41, emis: 0, emisGI: 0 }), body: flat({ z: 0.54, emis: 0, emisGI: 0 }), pic: flat({ z: 0.55, emis: 40, emisGI: 0 }), glow: flat({ z: 0.37, emis: 90, emisGI: 0 }), prop: flat({ emis: 50, emisGI: 0 }), solid: flat({ z: 0.43 }), back: flat({ z: 0.5, emis: 24, emisGI: 0 }), bulb: flat({ z: 0.42, emis: 115, emisGI: 0 }), screen: flat({ z: 0.6, emis: 170, emisGI: 0 }) };

/** a toothed wheel as a shape centred on (r, r) @param {number} r @param {number} teeth @param {number} spokes @param {number} rim */
export function gearShape(r, teeth, spokes, rim, hub = r * 0.2, sw = Math.max(2, r * 0.08)) {
  const n = 2 * r + 1, th = Math.max(2, Math.round(r * 0.09));
  return shapeFn(0, 0, n, n, (x, y) => {
    const dx = x - r, dy = y - r, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) + TAU;
    const t = (a * teeth / TAU) % 1, out = t > 0.22 && t < 0.78 ? r + 0.3 : r - th;
    if (d > out) return 0;
    if (d >= r - th - rim || d <= hub) return d < hub * 0.35 ? 0 : 1;
    const q = ((a * spokes / TAU + 0.5) % 1 - 0.5) * TAU / spokes;
    return Math.abs(Math.sin(q)) * d < sw ? 1 : 0;
  });
}

/** four sails on a hub, centred on (r, r) @param {number} r */
export function sailShape(r) {
  const n = 2 * r + 1;
  return shapeFn(0, 0, n, n, (x, y) => {
    const dx = x - r, dy = y - r; if (Math.hypot(dx, dy) < 5) return 1;
    for (const [u, v] of [[dx, dy], [dy, -dx], [-dx, -dy], [-dy, dx]]) if (u > 0 && u < r) { if (Math.abs(v) < 1.5) return 1; if (u > r * 0.24 && v > 0 && v < r * 0.26) return v > r * 0.26 - 2 || u > r - 2 || u < r * 0.24 + 2 || (Math.floor(u) % 9 > 1 && Math.floor(v) % 7 > 0) ? 1 : 0; }
    return 0;
  });
}

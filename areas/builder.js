// @ts-check
// Turns a area's places (world px) into the brief the plan is made from. Used by tools/brief.mjs only.
/** @param {any} def */
export function makeBrief(def) {
  const W = def.width, H = def.height ?? 360, f = (/** @type {number} */ v) => +v.toFixed(5);
  /** @type {any[]} */ const shapes = []; /** @type {any[]} */ const lamps = []; /** @type {any[]} */ const crowns = [];
  const box = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ w, /** @type {number} */ h) => [f(x / W), f(y / H), f(w / W), f(h / H)];
  let n = 0;
  const b = {
    W, shapes, lamps,
    /** @param {string} id @param {string} plane @param {any} geo @param {string} tone @param {any} [o] */
    add(id, plane, geo, tone, o = {}) { shapes.push({ id: id + (shapes.some((s) => s.id === id) ? `_${n++}` : ''), plane, ...geo, tone, form: 'flat', pattern: 'none', role: 'mass', cast: 'none', ...o }); },
    /** @param {number} x @param {number} y @param {number} w @param {number} h */ B: (x, y, w, h) => ({ box: box(x, y, w, h) }),
    /** @param {number} x @param {number} y @param {number} w @param {number} h */ E: (x, y, w, h) => ({ box: box(x, y, w, h), kind: 'ellipse' }),
    /** @param {number[][]} a */ O: (a) => ({ outline: a.map(([x, y]) => [f(x / W), f(y / H)]) }),
    /** @param {number} x @param {number} y @param {number} w @param {number} h */ F: (x, y, w, h) => ({ box: [x, y, w, h] }),
    /** @param {number[][]} a */ FO: (a) => ({ outline: a }),
    /** a bulb and its real light @param {number} x @param {number} y */
    lamp(x, y, c = '#ffb468', r = .3, body = c === '#ffb468' ? '#ffd69a' : c) { b.add('bulb' + lamps.length, 'play', b.E(x - 5, y - 5, 10, 10), body, { role: 'light', emis: 115 }); lamps.push({ x: f(x / W), y: f(y / H), radius: r, color: c, plane: 'play' }); },
    /** the light of something that is drawn elsewhere @param {number} x @param {number} y */
    light(x, y, c = '#ffb468', r = .3) { lamps.push({ x: f(x / W), y: f(y / H), radius: r, color: c, plane: 'play' }); },
    /** a wall with arched gaps [from, to, top of the arch] @param {number} x0 @param {number} x1 @param {number[][]} gaps @param {any} m */
    hall(x0, x1, gaps, m) {
      const wall = (/** @type {number} */ a, /** @type {number} */ z, y = 0, h = 360) => { if (z > a) b.add('wall' + n++, 'play', b.B(a, y, z - a, h), m.tone, { pattern: m.pattern, form: m.form }); };
      for (const [a, z, t] of gaps) {
        wall(x0, a); const r = (z - a) / 2, c = (a + z) / 2, arch = [];
        for (let i = 0; i <= 10; i++) { const u = Math.PI * (1 - i / 10); arch.push([c + Math.cos(u) * r, t + r * .7 - Math.sin(u) * r * .7]); }
        b.add('arch' + a, 'play', b.O([[a, 0], [z, 0], ...arch.reverse()]), m.tone, { pattern: m.pattern }); wall(a, z, 236, 124);
        b.add('sill' + a, 'play', b.B(a - 6, 232, z - a + 12, 7), m.sill, { pattern: { kind: 'boards', cell: .02 } }); x0 = z;
      }
      wall(x0, x1);
    },
    /** a timber house, its foot on y 320 @param {string} id @param {number} x @param {number} w @param {any} o */
    house(id, x, w, o) {
      const y = 320 - o.h, r = o.roofH ?? 46;
      b.add(id + 'wall', 'play', b.B(x, y, w, o.h), o.wall, { pattern: { kind: o.kind ?? 'courses', cell: .03 }, form: 'relief' });
      b.add(id + 'foot', 'play', b.B(x - 3, 308, w + 6, 12), '#4a4248', { pattern: { kind: 'courses', cell: .02 } });
      for (const t of [0, .5, 1]) b.add(id + 'beam', 'play', b.B(x + t * (w - 8), y, 8, o.h), '#3e2a28', { pattern: { kind: 'boards', cell: .014 } });
      b.add(id + 'tie', 'play', b.B(x, y + Math.round(o.h * .42), w, 6), '#3e2a28', { pattern: { kind: 'boards', cell: .014 } });
      b.add(id + 'roof', 'play', b.O([[x - 16, y + 8], [x + 20, y - r], [x + w - 20, y - r], [x + w + 16, y + 8]]), o.roof, { form: { kind: 'plane', pitch: 42 }, pattern: { kind: 'scales', cell: .03 } });
      if (o.chimney) b.add(id + 'chim', 'play', b.B(x + w * .72, y - r - 18, 16, 34), '#4a4248', { pattern: { kind: 'courses', cell: .018 } });
      for (const [dx, dy, ww, wh] of o.windows ?? []) { b.add(id + 'win', 'play', b.B(x + dx, 320 - dy, ww, wh), '#ffc878', { role: 'light', emis: 96 }); b.light(x + dx + ww / 2, 320 - dy + wh / 2, '#ffb468', .22); b.add(id + 'bar', 'play', b.B(x + dx + ww / 2 - 1, 320 - dy, 2, wh), '#3e2a28'); b.add(id + 'bar', 'play', b.B(x + dx, 320 - dy + wh / 2 - 1, ww, 2), '#3e2a28'); }
      if (o.door) { b.add(id + 'jamb', 'play', b.B(x + o.door - 17, 276, 34, 44), '#3e2a28'); b.add(id + 'door', 'play', b.B(x + o.door - 13, 280, 26, 40), '#6a4630', { pattern: { kind: 'boards', cell: .016 } }); }
    },
    /** a tree: a trunk that flares; its crown is a leaf mass the bake paints (area.js) @param {number} x @param {number} foot @param {number} h @param {number} r @param {any} o */
    tree(x, foot, h, r, o) {
      const t = foot - h, w = Math.max(5, r * .14);
      b.add('trunk', 'play', b.O([[x - w * .7, t], [x + w * .7, t], [x + w, foot - 16], [x + w * 2, foot], [x - w * 2, foot], [x - w, foot - 16]]), o.bark, { form: { kind: 'round', of: 'cylinder' }, pattern: { kind: 'streaks', cell: .013 } });
crowns.push({ x, y: t, r: r * 1.15 });
    },
  };
  def.build(b);
  for (const [a, z, y, zone] of def.ground) b.add('g_' + zone, 'play', b.B(a, y, z - a, H - y), def.zones[zone].tone, { cast: 'slab' });
  for (const [a, z, y, zone] of def.ledges) b.add('l_' + zone, 'play', b.B(a, y, z - a, 16), def.zones[zone].tone, { cast: 'slab' });
  for (const [k, c] of Object.entries(def.tones ?? {})) b.add('tone_' + k, 'play', b.B(-0 + 2, H - 4, 2, 2), /** @type {string} */ (c));      // ramps the painters need, hidden under the ground
  return { crowns, size: [640, 360], scene: [W / 640, H / 360], start: [f(def.start / W), 1], planes: ['mid', 'far'], backdrop: true, shapes,
    light: { ...def.light, lamps, mirrors: [] }, motion: [], regions: def.regions ? def.regions.map((/** @type {any} */ r) => ({ name: r[0], box: box(r[1], r[2], r[3], r[4]) })) : [] };
}

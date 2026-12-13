// Can every door, memory and move of every hidden room be reached?  node tools/rooms.mjs
// Searches with the real movement code: from each place he can stand, every kind of jump, until nothing new turns up.
import { createTilemap, createMoverWorld, createPlatformer, createVirtualInput, TILE } from '../engine/pixelcore.js';
import { parseGrid } from '../engine/world/grid.js';
import { ROOM_DEFS, ROOMS, doorsOf } from '../world.js'; import { createMoves, gridOf } from '../moves.js';
const want = { clouds: 'wings', mine: 'dash' };
let bad = 0; const late2 = (p) => p.late + p.fl;
function explore(id, start, powers) {
  const back = new Map(), exits = new Set(); let from = '';
  const d = ROOM_DEFS[id], map = createTilemap(gridOf(d, parseGrid, TILE), { inset: 13 }), seen = new Map(), q = [], hit = new Set(), got = new Set(['flute', ...powers]);
  const doors = doorsOf(id), P = d.room.power; const input = createVirtualInput(['left', 'right', 'up', 'down', 'jump', 'dash', 'flute']);
  const push = (x, y) => { const k = `${Math.round(x / 8)},${Math.round(y / 4)}`; if (from && k !== from) { if (!back.has(k)) back.set(k, new Set()); back.get(k).add(from); } if (!seen.has(k)) { seen.set(k, 1); q.push([x, y]); } };
  push(...start);
  const look = (x, y) => { for (const r of doors) if (Math.abs(x - (r.edge ? (r.edge < 0 ? 18 : d.width - 18) : r.x)) < 10 && Math.abs(y - r.y) < 6) { hit.add('door ' + r.to.area + r.to.x); exits.add(from || `${Math.round(x / 8)},${Math.round(y / 4)}`); } d.memories.forEach(([a, b], i) => { if (Math.abs(x - a) < 14 && y > b - 10 && y - 16 < b + 10) hit.add('memory ' + i); }); if (P && Math.abs(x - P[1] * 16 - 8) < 12 && Math.abs(y - P[2] * 16) < 20) { hit.add('power'); if (!got.has(P[0])) { got.add(P[0]); return true; } } return false; };
  const plans = []; for (const dir of [-1, 0, 1]) for (const hold of [0, 5, 24]) for (const turn of [0, 14, 26]) plans.push({ dir, hold, turn });
  const runs = () => [...plans, ...(d.flowers.length ? [-1, 1].flatMap((dir) => [4, 14, 24, 34].flatMap((fl) => [{ dir, hold: 24, turn: 0, fl, late: 10 }, { dir, hold: 24, turn: 0, fl, one: 1, late: 10 }])) : []), ...[-1, 1].flatMap((dir) => [{ dir, hold: 24, turn: 0, late: 10 }, { dir, hold: 24, turn: 14, late: 10 }]), ...(got.has('dash') ? [-1, 1].flatMap((dir) => [8, 16, 22].map((dash) => ({ dir, hold: 24, turn: 0, dash, late: 10 }))) : []), ...(got.has('wings') ? [-1, 1, 0].flatMap((dir) => [18, 26, 34].flatMap((two) => [{ dir, hold: 16, turn: 0, two }, { dir, hold: 16, turn: two, two }, { dir, hold: 16, turn: 0, two, late: 10 }])) : []), ...(got.has('grip') ? [-1, 1].flatMap((dir) => [{ dir, hold: 24, wall: 'same' }, { dir, hold: 24, wall: 'cross' }]) : []), { up: 1 }, { up: -1 }, { up: 1, off: 1 }, { up: 1, off: -1 }];
  let again = false;
  const one = (x0, y0, p) => {
    const w = createMoverWorld(map); for (const [x, y, n] of d.blinks) w.addSolid(x, y, n, 6, { oneWay: true });
    const c = createPlatformer(w, x0 - 4, y0 - 16, {}), mv = createMoves(c, got, d.flowers), A = c.anim; let dir = p.dir ?? 0, leftAt = -1, held = 0;
    for (let t = 0; t < (p.wall ? 420 : p.up ? 700 : p.fl ? 600 : 150); t++) {
      const late = p.late ?? 0; let j = false, l = dir < 0, r = dir > 0;
      if (p.up) { input.set('up', p.up > 0); input.set('down', p.up < 0); if (p.off && t > 30 && A.state !== 'climb') dir = p.off; }
      else if (p.wall) { const wl = c.body.wallAt(1, 2) ? 1 : c.body.wallAt(-1, 2) ? -1 : 0; if (t < 20) j = true; else if (held > 0) { held--; j = true; } else if (wl && !A.grounded && A.vy > -60) { j = true; held = 12; if (p.wall === 'cross') dir = -wl; } if (A.grounded && t > 20) { look(A.x, A.y); push(A.x, A.y); } l = dir < 0; r = dir > 0; }
      else { j = t >= late && t < late + p.hold; if (p.turn && t === late + p.turn) dir = p.dir ? -p.dir : 1; if (p.two && t === late + p.two) j = true; if (p.two && t > late + p.two && t < late + p.two + 14) j = true; l = dir < 0; r = dir > 0; input.set('dash', p.dash ? t === late + p.dash : false); }
      if (p.fl !== undefined) { input.set('flute', t >= late2(p) && (p.one ? t === late2(p) : t % 2 === 0 && mv.pull < 0 && mv.flung < 4 && mv.near() >= 0)); }
      input.set('left', l); input.set('right', r); input.set('jump', j); input.update();
      w.update(1 / 60); mv.before(1 / 60, input); c.update(1 / 60, input);
      if (A.y > d.height + 10) return; for (const [a, b, y] of d.thorns) if (A.x > a - 2 && A.x < b + 2 && A.y > y - 9 && A.y < y + 4) return;
      if (look(A.x, A.y)) again = true;
      if (A.grounded && t % 4 === 0) push(A.x, A.y); if (A.grounded && t > late + 30 && !p.up && !p.wall) { push(A.x, A.y); return; }
    }
    if (A.grounded) push(A.x, A.y);
  };
  for (;;) { again = false; while (q.length) { const [x, y] = q.shift(); from = `${Math.round(x / 8)},${Math.round(y / 4)}`; for (const p of runs()) { input.set('up', false); input.set('down', false); input.set('dash', false); input.set('flute', false); input.set('jump', false); input.update(); one(x, y, p); } if (seen.size > 6000) break; } if (!again) break; const all = [...seen.keys()]; seen.clear(); for (const k of all) { const [a, b] = k.split(',').map(Number); push(a * 8, b * 4); } }
  const out = new Set(exits), todo = [...exits]; while (todo.length) for (const k of back.get(todo.pop()) ?? []) if (!out.has(k)) { out.add(k); todo.push(k); }
  return { hit, n: seen.size, got, traps: [...seen.keys()].filter((k) => !out.has(k)).map((k) => k.split(',').map((v, i) => +(v * (i ? 4 : 8) / 16).toFixed(1))) };
}
const only = process.argv.slice(2).filter((a) => a !== '--traps');
if (process.argv.includes('--traps')) {                                      // can he get stuck? Every place he can stand must lead to a door, whatever moves he has
  for (const id of only.length ? only : Object.keys(ROOMS)) for (const has of [[], ['grip'], ['dash'], ['grip', 'dash'], ['grip', 'dash', 'wings']]) { const t = new Map(); for (const r of doorsOf(id)) for (const p of explore(id, [r.x, r.y], has).traps) t.set(p.join(), p); if (t.size) { bad++; console.log(`STUCK ${id} with ${has.join('+') || 'nothing'}: ${t.size} places, tiles ${[...t.values()].slice(0, 6).map((p) => p.join('/')).join('  ')}`); } }
  console.log(bad ? `${bad} traps` : 'nobody can get stuck'); process.exit(bad ? 1 : 0);
}
for (const id of only.length ? only : Object.keys(ROOMS)) {
  const d = ROOM_DEFS[id], doors = doorsOf(id), all = [...doors.map((r) => 'door ' + r.to.area + r.to.x), ...d.memories.map((_, i) => 'memory ' + i), ...(d.room.power ? ['power'] : [])];
  const rows = doors.map((r) => { const e = explore(id, [r.x, r.y], (want[id] || '').split(',').filter(Boolean)); return `from ${r.to.area}: ${e.n} places, not reached: ${all.filter((k) => !e.hit.has(k)).join(', ') || '-'}`; });
  const full = explore(id, [doors[0].x, doors[0].y], ['grip', 'dash', 'wings']), miss = all.filter((k) => !full.hit.has(k)); if (miss.length) bad++;
  console.log(`${miss.length ? 'FAIL' : 'ok  '} ${id} (${want[id] || 'no moves'})${miss.length ? ' EVEN WITH EVERY MOVE: ' + miss.join(', ') : ''}\n     ${rows.join('\n     ')}`);
}
process.exitCode = bad ? 1 : 0;

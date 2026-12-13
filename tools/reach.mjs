// Can every memory be reached with one jump from something he can stand on?  node tools/reach.mjs
let bad = 0;
for (const id of ['village', 'fields', 'twin', 'road', 'clockworks', 'oldtown', 'sea', 'unfinished', 'grid', 'desk', 'leak', 'lockdown']) {
  const d = (await import(`../areas/${id}.js`)).default, f = [...d.ground, ...(d.floors ?? []), ...d.ledges, ...d.blinks.map(([x, y, w]) => [x, x + w, y]), ...d.rides.map((r) => [Math.min(...r.path.map((p) => p[0])), Math.max(...r.path.map((p) => p[0])) + r.w, r.path[0][1]])];
  d.memories.forEach(([x, y], i) => { const ok = f.some(([a, b, t]) => { const up = t - y, side = Math.max(0, a - x, x - b); return up > 0 && up <= 66 && side <= 40; }); if (!ok) { bad++; console.log('out of reach:', id, i, x, y); } });
}
console.log(bad ? `${bad} out of reach` : 'every memory is in reach'); process.exitCode = bad ? 1 : 0;
// And is every glitch jumpable? A low ledge over its walk would stop the jump
let low = 0;
for (const id of ['road', 'clockworks', 'oldtown', 'sea', 'unfinished', 'grid', 'desk', 'leak', 'lockdown']) { const d = (await import(`../areas/${id}.js`)).default; for (const [a, b, y] of d.glitches) for (const [l, r, t] of d.ledges) if (t < y && y - t - 16 < 62 && l < b + 8 && r > a - 8) { low++; console.log('low ledge over a glitch:', id, [a, b, y], [l, r, t]); } }
console.log(low ? `${low} blocked` : 'every glitch can be jumped'); if (low) process.exitCode = 1;

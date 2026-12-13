// Where every fire burns, and can he jump to it?  node tools/fires.mjs
import { firesOf } from '../fire.js'; let bad = 0;
for (const id of ['village', 'fields', 'twin', 'road', 'clockworks', 'oldtown', 'sea', 'unfinished', 'grid', 'desk', 'leak', 'lockdown']) { const d = (await import(`../areas/${id}.js`)).default, F = [...d.ground, ...d.ledges, ...d.blinks.map(([x, y, w]) => [x, x + w, y])], l = firesOf(d);
  console.log(id, 'lamps', d.checks.join(' '), '| fires', l.map(({ x, y }) => { const ok = F.some(([a, b, t]) => t - y > 4 && t - y <= 62 && Math.max(0, a - x, x - b) <= 46), box = F.some(([a, b, t]) => x > a && x < b && y > t - 4 && y < t + 16); if (!ok || box) bad++; return `${x},${y}${ok && !box ? '' : ' BAD'}`; }).join('  ')); }
console.log(bad ? `${bad} bad` : 'every fire can be taken'); process.exitCode = bad ? 1 : 0;

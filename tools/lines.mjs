// Every line in the game: known characters, and it fits its plate.  node tools/lines.mjs
import fs from 'node:fs'; import { FONT_UI, scaleFont, wrap } from '../engine/ui/font.js';
const T = scaleFont(FONT_UI, 2); let n = 0, bad = 0;
for (const f of ['village', 'fields', 'twin', 'fair', 'train', 'roofs', 'mountain', 'valley', 'castle', 'road', 'clockworks', 'oldtown', 'sea', 'unfinished', 'grid', 'desk', 'leak', 'options', 'folders', 'games', 'lockdown', 'testroom', 'course', 'seven'].map((a) => `areas/${a}.js`).concat('world.js')) for (const m of fs.readFileSync(f, 'utf8').matchAll(/\[(ME|'[^']+'), '((?:[^'\\]|\\.)*)'\]/g)) {
  n++; const rows = wrap(m[2], 572, T).length, odd = [...m[2]].filter((c) => c !== ' ' && !T.glyphs.has(c.charCodeAt(0)) && !T.glyphs.has(/** @type {any} */ (c)));
  if (rows > 3 || odd.length) { bad++; console.log(f, rows, 'rows', odd.join(''), m[2]); }
}
console.log(`${n} lines, ${bad} bad`); process.exitCode = bad ? 1 : 0;

// THE BUG is full of its own code (the user's idea): this copies the real lines of its fight (boss.js, the `bug` part) and of its
// look (bug.js) into bugcode.js, cut into short pieces. Run again after changing those files: node tools/bugcode.mjs
import fs from 'node:fs';
const take = (file, from, to) => { const L = fs.readFileSync(file, 'utf8').split('\n'); return L.slice(from - 1, to).join(' '); };
const boss = fs.readFileSync('boss.js', 'utf8').split('\n'), a = boss.findIndex((l) => l.includes('if (bug) {')), b = boss.findIndex((l, i) => i > a && /^\s{6}\}/.test(l));
const src = [take('boss.js', 9, 17), boss.slice(a, b + 1).join(' '), take('bug.js', 27, 31)].join(' ')
  .replace(/\/\*\*?[\s\S]*?\*\//g, ' ').replace(/\/\/[^\n]*/g, ' ').replace(/\s+/g, ' ').trim();
const out = []; for (let i = 0; i < src.length && out.length < 400; i += 26) out.push(src.slice(i, i + 26));
fs.writeFileSync('bugcode.js', `// @ts-check\n// MADE BY tools/bugcode.mjs from boss.js and bug.js: THE BUG's own code, drawn on its body (bug.js). Do not edit by hand.\nexport const BUG_CODE = ${JSON.stringify(out)};\n`);
console.log(`bugcode.js: ${out.length} pieces`);

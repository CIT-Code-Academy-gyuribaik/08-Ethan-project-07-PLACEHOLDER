# python3 tools/player.py: writes dist/music-player.html, a page to hear every song (run it after changing music.js)
import re
m=re.sub(r'^export ','',open('music.js').read(),flags=re.M).replace('</script','<\\/script')
open('dist/music-player.html','w').write('''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PLACEHOLDER music</title>
<style>
body{margin:0;background:#1a1014;color:#f0d8b8;font:20px/1.4 ui-monospace,Menlo,monospace;display:grid;justify-items:center;padding:32px 16px}
main{width:min(560px,100%)} h1{font-size:30px;color:#ffd08a;margin:0 0 20px}
button{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:#241820;border:2px solid #8f6446;padding:10px 16px;margin:0 0 8px;cursor:pointer}
button:hover,button:focus-visible{border-color:#ffd08a;outline:none} button[aria-pressed=true]{background:#ffd08a;color:#1a1014;border-color:#ffd08a}
</style></head><body><main><h1>PLACEHOLDER music</h1><div id="list"></div></main>
<script type="module">
'''+m+'''
const music = createMusic(), list = document.getElementById('list'); let now = '';
const show = () => { for (const b of list.children) b.setAttribute('aria-pressed', String(b.dataset.k === now)); };
Object.entries(SONGS).forEach(([k, s], i) => { const b = document.createElement('button'); b.dataset.k = k; b.textContent = `${i + 1}. ${s.title}`; b.onclick = () => { if (now === k) { now = ''; music.hush(); } else { now = k; music.mode(k); music.start(); } show(); }; list.append(b); });
show(); setInterval(() => music.update(), 40);
</script></body></html>
''')

# The hero's real pixels for the wall drawings: tools/poses.html, photographed, becomes paper-data.js.
#   node $S/scripts/shot.mjs tools/poses.html --out shots/pose_a.png --step 5 --view albedo && python3 tools/poses.py
from PIL import Image
NAMES = ['stand', 'talk', 'wave', 'w0', 'w1', 'w2', 'w3', 'jump', 'climb', 'run', 'no', 'front']
W, HH, FOOT = 34, 32, 30; KEYS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
m = Image.open('shots/pose_a.png').convert('RGB'); bg = {m.getpixel((2, y)) for y in range(0, 360)} | {(56, 56, 56)}; pal, out = [], []
for k, n in enumerate(NAMES):
    x = 40 + k * 50; rows = []
    for j in range(HH):
        row = ''
        for i in range(W):
            c = m.getpixel((x - W // 2 + i, 200 - FOOT + j))
            if c in bg: row += '.'; continue
            if c not in pal: pal.append(c)
            row += KEYS[pal.index(c)]
        rows.append(row)
    out.append((n, rows))
with open('paper-data.js', 'w') as f:
    f.write('// @ts-check\n// Made by tools/poses.py from the hero himself. One letter = one colour, . = paper. His feet stand under row FOOT, his middle is column MID.\n')
    f.write(f'export const MID = {W // 2}, FOOT = {FOOT};\nexport const COLORS = [{", ".join("0x%02x%02x%02x" % c for c in pal)}];\n/** @type {{Record<string, string[]>}} */\nexport const SHEET = {{\n')
    for n, rows in out: f.write(f"  {n}: [\n" + ''.join(f"    '{r}',\n" for r in rows) + '  ],\n')
    f.write('};\n')

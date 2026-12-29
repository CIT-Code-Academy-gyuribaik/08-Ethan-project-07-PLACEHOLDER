// The app icon (desktop/icon): the hero's sprite, big, on a dark square with a gold frame. node tools/icon.mjs
import { paintSprite, SW, SH } from '../sprite.js';
import zlib from 'node:zlib'; import fs from 'node:fs';
const N = 1024, px = new Uint8Array(N * N * 4);
const rect = (x, y, w, h, c, a = 255) => { for (let j = Math.max(0, y); j < Math.min(N, y + h); j++) for (let i = Math.max(0, x); i < Math.min(N, x + w); i++) { const o = (j * N + i) * 4; px[o] = c >> 16 & 255; px[o + 1] = c >> 8 & 255; px[o + 2] = c & 255; px[o + 3] = a; } };
const B = 64;                                        // one big pixel of the frame
const E = 24;                                        // the frame, with stepped pixel corners
rect(B + E, B, N - 2 * B - 2 * E, N - 2 * B, 0xd8a830); rect(B, B + E, N - 2 * B, N - 2 * B - 2 * E, 0xd8a830);
rect(B + E, B + E, N - 2 * B - 2 * E, N - 2 * B - 2 * E, 0x0c0810);
for (let j = 0; j < 9; j++) rect(B + E, 600 + j * 36, N - 2 * B - 2 * E, 36, [0x1c1424, 0x24182c, 0x2c1c34, 0x342040, 0x3c2448, 0x442850, 0x4c2c58, 0x543060, 0x5c3468][j]);   // a low glow behind him
const k = 26, ox = Math.round((N - SW * k) / 2), oy = Math.round((N - SH * k) / 2) - 10;
paintSprite(rect, ox, oy, k, { hair: [0x673d27, 0xa97636, 0xbe8352], coat: [0x3a7c74, 0x6cb2a8, 0x95d0c2], scarf: [0, 0xd56446] });
// PNG
const crc = (b) => { let c = ~0; for (const x of b) { c ^= x; for (let i = 0; i < 8; i++) c = c >>> 1 ^ (0xedb88320 & -(c & 1)); } return ~c >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]), c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
const png = (n, data) => { const raw = Buffer.alloc((n * 4 + 1) * n); for (let y = 0; y < n; y++) { raw[y * (n * 4 + 1)] = 0; Buffer.from(data.buffer, y * n * 4, n * 4).copy(raw, y * (n * 4 + 1) + 1); } const h = Buffer.alloc(13); h.writeUInt32BE(n, 0); h.writeUInt32BE(n, 4); h[8] = 8; h[9] = 6; return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', h), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]); };
const small = (n) => { const out = new Uint8Array(n * n * 4), s = N / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = (Math.floor(y * s + s / 2) * N + Math.floor(x * s + s / 2)) * 4, o = (y * n + x) * 4; out.set(px.subarray(i, i + 4), o); } return out; };
fs.writeFileSync('desktop/icon/icon.png', png(N, px));
// Windows .ico with a 256 PNG inside
const p256 = png(256, small(256)), hd = Buffer.alloc(22); hd.writeUInt16LE(0, 0); hd.writeUInt16LE(1, 2); hd.writeUInt16LE(1, 4); hd[6] = 0; hd[7] = 0; hd.writeUInt16LE(1, 10); hd.writeUInt16LE(32, 12); hd.writeUInt32LE(p256.length, 14); hd.writeUInt32LE(22, 18);
fs.writeFileSync('desktop/icon/icon.ico', Buffer.concat([hd, p256]));
console.log('desktop/icon/icon.png + icon.ico');

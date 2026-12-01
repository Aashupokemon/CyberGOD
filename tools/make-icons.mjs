/* ==========================================================================
   Generates the PWA icons (icon-192.png, icon-512.png, icon-maskable-512.png)
   with no dependencies — a tiny PNG encoder plus a signed-distance shield.

   Run with: bun tools/make-icons.mjs
   ========================================================================== */

import zlib from "node:zlib";
import fs from "node:fs";
import path from "node:path";

/* ---- PNG encoding -------------------------------------------------------- */
const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0; // filter: none
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ---- drawing ------------------------------------------------------------- */
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const VIOLET = hex("#7c3aed");
const CYAN = hex("#22d3ee");
const INK = hex("#0b1020");

// Shield outline in unit space, point-in-polygon test.
const SHIELD = [
  [0.5, 0.05], [0.88, 0.19], [0.88, 0.52], [0.5, 0.96], [0.12, 0.52], [0.12, 0.19],
];

function inPolygon(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

const CHECK = [
  [0.33, 0.50, 0.45, 0.62],
  [0.45, 0.62, 0.68, 0.37],
];

function render(size, { rounded, scale }) {
  const px = Buffer.alloc(size * size * 4);
  const radius = rounded ? size * 0.22 : 0;
  const SS = 3; // supersampling for edges

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let bgHits = 0, shieldHits = 0, checkHits = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const u = (x + (sx + 0.5) / SS) / size;
          const v = (y + (sy + 0.5) / SS) / size;

          // rounded-rect mask
          let inside = true;
          if (rounded) {
            const r = radius / size;
            const cx = Math.min(Math.max(u, r), 1 - r);
            const cy = Math.min(Math.max(v, r), 1 - r);
            inside = Math.hypot(u - cx, v - cy) <= r || (u >= r && u <= 1 - r) || (v >= r && v <= 1 - r);
            inside = (u >= r && u <= 1 - r) || (v >= r && v <= 1 - r)
              ? true
              : Math.hypot(u - cx, v - cy) <= r;
          }
          if (inside) bgHits++;

          // shield, scaled toward the centre
          const su = (u - 0.5) / scale + 0.5;
          const sv = (v - 0.5) / scale + 0.5;
          if (inPolygon(su, sv, SHIELD)) shieldHits++;
          if (CHECK.some(([ax, ay, bx, by]) => distToSegment(su, sv, ax, ay, bx, by) < 0.052)) checkHits++;
        }
      }

      const total = SS * SS;
      const bgA = bgHits / total;
      const shA = shieldHits / total;
      const ckA = checkHits / total;

      // gradient background
      const t = (x / size) * 0.4 + (y / size) * 0.6;
      const grad = [
        Math.round(VIOLET[0] + (CYAN[0] - VIOLET[0]) * t),
        Math.round(VIOLET[1] + (CYAN[1] - VIOLET[1]) * t),
        Math.round(VIOLET[2] + (CYAN[2] - VIOLET[2]) * t),
      ];

      // white shield, ink check drawn on top of it
      let r = grad[0], g = grad[1], b = grad[2];
      const blend = (col, a) => {
        r = Math.round(r * (1 - a) + col[0] * a);
        g = Math.round(g * (1 - a) + col[1] * a);
        b = Math.round(b * (1 - a) + col[2] * a);
      };
      blend([255, 255, 255], shA);
      blend(INK, Math.min(ckA * 1.05, 1) * shA);

      const i = (y * size + x) * 4;
      px[i] = r;
      px[i + 1] = g;
      px[i + 2] = b;
      px[i + 3] = Math.round(255 * bgA);
    }
  }
  return encodePng(size, size, px);
}

const out = process.cwd();
const jobs = [
  ["icon-192.png", 192, { rounded: true, scale: 0.78 }],
  ["icon-512.png", 512, { rounded: true, scale: 0.78 }],
  ["icon-maskable-512.png", 512, { rounded: false, scale: 0.60 }],
];

for (const [name, size, opts] of jobs) {
  const buf = render(size, opts);
  fs.writeFileSync(path.join(out, name), buf);
  console.log(`${name.padEnd(24)} ${size}×${size}  ${(buf.length / 1024).toFixed(1)} KB`);
}

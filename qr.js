/* ==========================================================================
   CyberShield — a small QR encoder, drawn as inline SVG
   --------------------------------------------------------------------------
   Why this exists: the share section wants a scannable code for the guide's
   address. Every "free QR" service means a third-party request, and the site's
   CSP forbids those on purpose. So the code is built here, in the page.

   Scope, on purpose: byte mode only (so any URL works), error-correction
   level M, versions 1–10 (up to 213 bytes). That is far more than an address
   needs, and it keeps the tables small enough to audit by eye.

   Spec: ISO/IEC 18004. Trellis/block tables follow the published version
   table for level M.
   ========================================================================== */
(function (global) {
  "use strict";

  /* ec codewords per block, group-1 blocks, data cw/block, group-2 blocks,
     data cw/block — level M */
  const BLOCKS = {
    1: [10, 1, 16, 0, 0],
    2: [16, 1, 28, 0, 0],
    3: [26, 1, 44, 0, 0],
    4: [18, 2, 32, 0, 0],
    5: [24, 2, 43, 0, 0],
    6: [16, 4, 27, 0, 0],
    7: [18, 4, 31, 0, 0],
    8: [22, 2, 38, 2, 39],
    9: [22, 3, 36, 2, 37],
    10: [26, 4, 43, 1, 44]
  };

  const ALIGN = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50]
  };

  /* ---- GF(256) arithmetic, primitive polynomial 0x11D ------------------- */
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  (function () {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  const mul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  function rsDivisor(degree) {
    const result = new Uint8Array(degree);
    result[degree - 1] = 1;
    let root = 1;
    for (let i = 0; i < degree; i++) {
      for (let j = 0; j < degree; j++) {
        result[j] = mul(result[j], root);
        if (j + 1 < degree) result[j] ^= result[j + 1];
      }
      root = mul(root, 2);
    }
    return result;
  }

  function rsRemainder(data, divisor) {
    const result = new Uint8Array(divisor.length);
    for (const byte of data) {
      const factor = byte ^ result[0];
      result.copyWithin(0, 1);
      result[result.length - 1] = 0;
      for (let i = 0; i < result.length; i++) result[i] ^= mul(divisor[i], factor);
    }
    return result;
  }

  /* ---- BCH: format and version information ------------------------------ */
  function bitLength(value) {
    let n = 0;
    while (value !== 0) {
      n++;
      value >>>= 1;
    }
    return n;
  }

  function formatBits(mask) {
    const data = mask; // error-correction level M is 0b00, so only the mask bits vary
    let rem = data << 10;
    while (bitLength(rem) >= 11) rem ^= 0x537 << (bitLength(rem) - 11);
    return (((data << 10) | rem) ^ 0x5412) & 0x7fff;
  }

  function versionBits(version) {
    let rem = version << 12;
    while (bitLength(rem) >= 13) rem ^= 0x1f25 << (bitLength(rem) - 13);
    return (version << 12) | rem;
  }

  /* ---- text → an optimal-version byte payload --------------------------- */
  function utf8(text) {
    const str = String(text);
    if (typeof TextEncoder === "function") return Array.from(new TextEncoder().encode(str));
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let cp = str.charCodeAt(i);
      if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < str.length) {
        const next = str.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          cp = 0x10000 + ((cp - 0xd800) << 10) + (next - 0xdc00);
          i++;
        }
      }
      if (cp < 0x80) out.push(cp);
      else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
      else if (cp < 0x10000) out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      else out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3f), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    }
    return out;
  }

  function pickVersion(byteLength) {
    for (let version = 1; version <= 10; version++) {
      const [, b1, d1, b2, d2] = BLOCKS[version];
      const dataCodewords = b1 * d1 + b2 * d2;
      const countBits = version < 10 ? 8 : 16;
      if (dataCodewords * 8 >= 4 + countBits + byteLength * 8) return version;
    }
    return 0;
  }

  function buildData(bytes, version) {
    const [, b1, d1, b2, d2] = BLOCKS[version];
    const total = b1 * d1 + b2 * d2;
    const bits = [];
    const push = (value, length) => {
      for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
    };

    push(0b0100, 4); // byte mode
    push(bytes.length, version < 10 ? 8 : 16);
    bytes.forEach((byte) => push(byte, 8));

    const capacity = total * 8;
    push(0, Math.min(4, capacity - bits.length)); // terminator
    while (bits.length % 8 !== 0) bits.push(0);

    const out = [];
    for (let i = 0; i < bits.length; i += 8) {
      let value = 0;
      for (let j = 0; j < 8; j++) value = (value << 1) | bits[i + j];
      out.push(value);
    }
    let pad = 0xec;
    while (out.length < total) {
      out.push(pad);
      pad = pad === 0xec ? 0x11 : 0xec;
    }
    return out;
  }

  function interleave(data, version) {
    const [ecLen, b1, d1, b2, d2] = BLOCKS[version];
    const divisor = rsDivisor(ecLen);
    const blocks = [];
    let pos = 0;
    for (let i = 0; i < b1; i++) {
      blocks.push(data.slice(pos, pos + d1));
      pos += d1;
    }
    for (let i = 0; i < b2; i++) {
      blocks.push(data.slice(pos, pos + d2));
      pos += d2;
    }
    const eccs = blocks.map((block) => rsRemainder(block, divisor));

    const out = [];
    const widest = Math.max(d1, d2);
    for (let i = 0; i < widest; i++) {
      for (const block of blocks) if (i < block.length) out.push(block[i]);
    }
    for (let i = 0; i < ecLen; i++) {
      for (const ecc of eccs) out.push(ecc[i]);
    }
    return out;
  }

  /* ---- mask patterns ---------------------------------------------------- */
  const MASKS = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    (x, y) => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
    (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
    (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0
  ];

  function applyFormat(modules, size, bits) {
    const bit = (i) => (bits >>> i) & 1;
    for (let i = 0; i <= 5; i++) modules[i][8] = bit(i);
    modules[7][8] = bit(6);
    modules[8][8] = bit(7);
    modules[8][7] = bit(8);
    for (let i = 9; i < 15; i++) modules[8][14 - i] = bit(i);
    for (let i = 0; i < 8; i++) modules[8][size - 1 - i] = bit(i);
    for (let i = 8; i < 15; i++) modules[size - 15 + i][8] = bit(i);
    modules[size - 8][8] = 1; // the always-dark module
  }

  /* ---- penalty: pick the mask that scans most reliably ------------------ */
  const FINDER_A = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
  const FINDER_B = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];

  function matchesAt(line, start, pattern) {
    for (let k = 0; k < pattern.length; k++) {
      if (line[start + k] !== pattern[k]) return false;
    }
    return true;
  }

  function scanFinderLike(line) {
    let score = 0;
    for (let i = 0; i + 11 <= line.length; i++) {
      if (matchesAt(line, i, FINDER_A) || matchesAt(line, i, FINDER_B)) score += 40;
    }
    return score;
  }

  function penalty(modules, size) {
    let score = 0;

    // N1 — runs of five or more identical modules.
    for (let y = 0; y < size; y++) {
      let run = 1;
      for (let x = 1; x < size; x++) {
        if (modules[y][x] === modules[y][x - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let x = 0; x < size; x++) {
      let run = 1;
      for (let y = 1; y < size; y++) {
        if (modules[y][x] === modules[y - 1][x]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }

    // N2 — 2×2 blocks of one colour.
    for (let y = 0; y < size - 1; y++) {
      for (let x = 0; x < size - 1; x++) {
        const c = modules[y][x];
        if (c === modules[y][x + 1] && c === modules[y + 1][x] && c === modules[y + 1][x + 1]) score += 3;
      }
    }

    // N3 — finder-like 1:1:3:1:1 runs with four light modules beside them.
    const row = new Array(size);
    const col = new Array(size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        row[x] = modules[y][x];
        col[x] = modules[x][y];
      }
      score += scanFinderLike(row);
      score += scanFinderLike(col);
    }

    // N4 — deviation from a 50/50 dark/light balance.
    let dark = 0;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) dark += modules[y][x];
    }
    const total = size * size;
    score += Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10;

    return score;
  }

  /* ---- the symbol ------------------------------------------------------- */
  function build(version, dataBits) {
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const fixed = Array.from({ length: size }, () => new Uint8Array(size));
    const mark = (x, y, dark) => {
      modules[y][x] = dark ? 1 : 0;
      fixed[y][x] = 1;
    };

    // timing patterns first, so the finders below overwrite their ends
    for (let i = 0; i < size; i++) {
      mark(6, i, i % 2 === 0);
      mark(i, 6, i % 2 === 0);
    }

    const finder = (cx, cy) => {
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const x = cx + dx;
          const y = cy + dy;
          if (x < 0 || y < 0 || x >= size || y >= size) continue;
          const dist = Math.max(Math.abs(dx), Math.abs(dy));
          mark(x, y, dist !== 2 && dist !== 4);
        }
      }
    };
    finder(3, 3);
    finder(size - 4, 3);
    finder(3, size - 4);

    const align = ALIGN[version] || [];
    for (const cy of align) {
      for (const cx of align) {
        if ((cx === 6 && cy === 6) || (cx === 6 && cy === size - 7) || (cx === size - 7 && cy === 6)) continue;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            mark(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }

    // reserve the format area (drawn again per mask) and the version blocks
    const reserveFormat = (bits) => {
      const bit = (i) => (bits >>> i) & 1;
      for (let i = 0; i <= 5; i++) mark(8, i, bit(i));
      mark(8, 7, bit(6));
      mark(8, 8, bit(7));
      mark(7, 8, bit(8));
      for (let i = 9; i < 15; i++) mark(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) mark(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) mark(8, size - 15 + i, bit(i));
      mark(8, size - 8, true);
    };
    reserveFormat(0);

    if (version >= 7) {
      const bits = versionBits(version);
      for (let i = 0; i < 18; i++) {
        const bit = (bits >>> i) & 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        mark(a, b, bit);
        mark(b, a, bit);
      }
    }

    // data, serpentine from the bottom-right corner
    let index = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5; // skip the vertical timing column
      for (let vert = 0; vert < size; vert++) {
        for (let j = 0; j < 2; j++) {
          const x = right - j;
          const upward = ((right + 1) & 2) === 0;
          const y = upward ? size - 1 - vert : vert;
          if (!fixed[y][x] && index < dataBits.length) {
            modules[y][x] = dataBits[index];
            index++;
          }
        }
      }
    }

    // try all eight masks and keep the cheapest
    let best = null;
    let bestScore = Infinity;
    let bestMask = 0;
    for (let m = 0; m < 8; m++) {
      const candidate = modules.map((line) => Uint8Array.from(line));
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (!fixed[y][x] && MASKS[m](x, y)) candidate[y][x] ^= 1;
        }
      }
      applyFormat(candidate, size, formatBits(m));
      const score = penalty(candidate, size);
      if (score < bestScore) {
        bestScore = score;
        best = candidate;
        bestMask = m;
      }
    }

    return { size, modules: best, version, mask: bestMask };
  }

  /* ---- public API ------------------------------------------------------- */
  function encode(text) {
    const bytes = utf8(text);
    const version = pickVersion(bytes.length);
    if (!version) throw new Error("QR: text is too long (max 213 bytes at level M)");

    const data = buildData(bytes, version);
    const codewords = interleave(data, version);
    const bits = [];
    for (const word of codewords) {
      for (let i = 7; i >= 0; i--) bits.push((word >>> i) & 1);
    }
    return build(version, bits);
  }

  function escapeAttribute(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  /**
   * Returns the symbol as an inline <svg> string: white quiet zone, dark
   * modules, no external resource of any kind.
   */
  function svg(text, options) {
    const opts = options || {};
    const symbol = encode(text);
    const quiet = opts.quiet == null ? 4 : opts.quiet;
    const dim = symbol.size + quiet * 2;

    let path = "";
    for (let y = 0; y < symbol.size; y++) {
      let x = 0;
      while (x < symbol.size) {
        if (!symbol.modules[y][x]) {
          x++;
          continue;
        }
        let run = 1;
        while (x + run < symbol.size && symbol.modules[y][x + run]) run++;
        path += `M${x + quiet} ${y + quiet}h${run}v1h-${run}z`;
        x += run;
      }
    }

    const label = opts.label
      ? ` role="img" aria-label="${escapeAttribute(opts.label)}"`
      : ' aria-hidden="true"';
    const colour = opts.dark || "#070b16";

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}"${label}` +
      ` shape-rendering="crispEdges" focusable="false">` +
      `<rect width="${dim}" height="${dim}" fill="#ffffff"/>` +
      `<path d="${path}" fill="${colour}"/></svg>`;
  }

  global.CyberQR = { encode, svg };
})(typeof window === "undefined" ? this : window);

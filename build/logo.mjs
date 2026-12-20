// Erzeugt das Logo-Kit aus img/logo/kufsteiner-logo02.jpg (Original des Kunden).
// Aufruf: npm run logo  →  schreibt nach src/assets/brand/ und src/public/
// Emblem wird freigestellt (ohne Hintergrund + Schatten), Schrift 1:1 aus dem Original übernommen.
// Gibt es später eine Vektor-Datei (SVG/AI/PDF) vom Grafiker, diese hier verwenden.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'img/logo/kufsteiner-logo02.jpg';
const OUT = 'src/assets/brand';
const PUB = 'src/public';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(PUB, { recursive: true });

const NAVY = [0, 36, 107];
const BLACK = [38, 38, 38];
const VIOLET = [98, 3, 253];
const WHITE = [255, 255, 255];
const LILAC = [189, 183, 251];

const { data: rgb, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const at = (x, y, c) => rgb[(y * info.width + x) * 3 + c];
const toPng = (buf, w, h) => sharp(buf, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();

// ---- Schriftzeile → einfarbig mit Transparenz ----------------------------------
// Kanal c hat den größten Kontrast zwischen Tinte und Hintergrund
async function ink({ x, y, w, h, c, dark }, color) {
  const out = Buffer.alloc(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const a = (238 - at(x + i, y + j, c)) / (238 - dark);
    out.set([...color, Math.round(255 * Math.min(1, Math.max(0, a)))], (j * w + i) * 4);
  }
  return toPng(out, w, h);
}
const NAME = { x: 805, y: 140, w: 870, h: 125, c: 0, dark: 12 };
const SUB = { x: 805, y: 284, w: 880, h: 44, c: 1, dark: 50 };
const CLAIM = { x: 803, y: 342, w: 345, h: 68, c: 1, dark: 20 };
const MEISTER = { x: 562, y: 142, w: 166, h: 28, c: 1, dark: 30 };

// ---- Emblem freistellen -----------------------------------------------------------
const E = { x: 400, y: 35, w: 370, h: 375 };
async function emblem() {
  const { w: W, h: H } = E;
  const g = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) g[i] = at(E.x + (i % W), E.y + ((i / W) | 0), 1);
  // Hintergrund von den Rändern + aus dem Ring heraus füllen (folgt weichen Verläufen, stoppt an Kanten)
  const bg = new Uint8Array(W * H);
  const q = [];
  const add = (x, y) => { const i = y * W + x; if (!bg[i]) { bg[i] = 1; q.push(i); } };
  for (let x = 0; x < W; x++) { add(x, 0); add(x, H - 1); }
  for (let y = 0; y < H; y++) { add(0, y); add(W - 1, y); }
  add(245, 65);
  while (q.length) {
    const i = q.pop(); const x = i % W; const y = (i / W) | 0;
    for (const [u, v] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      if (u < 0 || v < 0 || u >= W || v >= H) continue;
      const j = v * W + u;
      if (!bg[j] && g[j] > 60 && Math.abs(g[i] - g[j]) <= 5) { bg[j] = 1; q.push(j); }
    }
  }
  // „MEISTERBETRIEB“ kommt separat dazu
  for (let y = 105; y < 137; y++) for (let x = 160; x < 330; x++) bg[y * W + x] = 1;

  const K = 4; // Maske in 4-facher Auflösung glätten
  const raw = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) raw[i] = bg[i] ? 0 : 255;
  // Handkorrektur unten (Schatten am Stiel), Koordinaten in 4-facher Größe ab (80, 235)
  const pts = (a) => a.map(([x, y]) => `${x + 80 * K},${y + 235 * K}`).join(' ');
  const fix = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W * K}" height="${H * K}">
<polygon fill="#000" points="${pts([[440, 372], [462, 352], [486, 182], [592, 312], [612, 332], [645, 352], [690, 357], [735, 340], [790, 290], [900, 300], [900, 560], [380, 560], [390, 386]])}"/>
<polygon fill="#fff" points="${pts([[480, 150], [484, 180], [592, 312], [612, 332], [642, 349], [676, 355], [715, 346], [755, 318], [790, 285], [700, 250], [560, 180]])}"/>
<polygon fill="#fff" points="${pts([[462, 345], [484, 180], [492, 232], [540, 335], [574, 395], [600, 418], [607, 436], [594, 460], [560, 483], [534, 491], [515, 486], [503, 462], [488, 400]])}"/></svg>`);
  const mask = await sharp(raw, { raw: { width: W, height: H, channels: 1 } }).resize(W * K, H * K, { kernel: 'cubic' })
    .composite([{ input: fix }]).blur(4.5).extractChannel(0).raw().toBuffer();
  // nur das größte zusammenhängende Stück behalten (entfernt einzelne Krümel)
  const M = W * K; const N = H * K; const lab = new Int32Array(M * N); let best = 0; let bestN = 0; let id = 0;
  for (let s = 0; s < M * N; s++) {
    if (lab[s] || mask[s] < 100) continue;
    id++; let n = 0; const st = [s]; lab[s] = id;
    while (st.length) { const i = st.pop(); n++; for (const j of [i + 1, i - 1, i + M, i - M]) if (j >= 0 && j < M * N && !lab[j] && mask[j] >= 100) { lab[j] = id; st.push(j); } }
    if (n > bestN) { bestN = n; best = id; }
  }
  const a4 = Buffer.alloc(M * N);
  for (let i = 0; i < M * N; i++) a4[i] = lab[i] === best ? Math.min(255, Math.max(0, (mask[i] - 125) * 4)) : 0;
  const alpha = await sharp(a4, { raw: { width: M, height: N, channels: 1 } }).resize(W, H).extractChannel(0).raw().toBuffer();
  const out = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) { const x = E.x + (i % W); const y = E.y + ((i / W) | 0); out.set([at(x, y, 0), at(x, y, 1), at(x, y, 2), alpha[i]], i * 4); }
  return toPng(out, W, H);
}
const emb = await emblem();

// ---- Varianten zusammensetzen --------------------------------------------------------
async function compose(w, h, layers) {
  const png = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).png().toBuffer();
  return sharp(png).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).png().toBuffer();
}
const pos = (r, dy = 0) => ({ left: r.x - E.x, top: r.y - E.y + dy });
// Voll: wie das Original, inkl. Meisterbetrieb + Firmenzusatz
const full = async (name, sub, claim) => compose(1320, 400, [
  { input: emb, left: 0, top: 0 }, { input: await ink(MEISTER, sub), ...pos(MEISTER) },
  { input: await ink(NAME, name), ...pos(NAME) }, { input: await ink(SUB, sub), ...pos(SUB) }, { input: await ink(CLAIM, claim), ...pos(CLAIM) },
]);
// Kompakt (Header): ohne die Zeilen, die klein nicht mehr lesbar sind
const compact = async (name, claim) => compose(1320, 400, [
  { input: emb, left: 0, top: 0 },
  { input: await ink(NAME, name), ...pos(NAME, 10) }, { input: await ink(CLAIM, claim), ...pos(CLAIM, -50) },
]);

const icon = await sharp(emb).trim({ threshold: 1 }).png().toBuffer();
const save = (buf, name, w) => sharp(buf).resize({ width: w }).webp({ quality: 88, alphaQuality: 95 }).toFile(path.join(OUT, name));
const fullLight = await full(NAVY, BLACK, VIOLET);
const fullWhite = await full(WHITE, WHITE, LILAC);
await save(fullLight, 'logo-full.webp', 900);
await save(fullWhite, 'logo-full-white.webp', 640);
await save(await compact(NAVY, VIOLET), 'logo-compact.webp', 480);
await save(icon, 'logo-icon.webp', 160);
await sharp(fullWhite).png().toFile(path.join(OUT, 'logo-full-white.png')); // für OG-Bilder
// PNG auf Weiß: E-Mail, Schema.org, Drucksachen
await sharp(fullLight).flatten({ background: '#fff' }).extend({ top: 30, bottom: 30, left: 30, right: 30, background: '#fff' }).png().toFile(path.join(OUT, 'logo-full.png'));

// ---- Favicons: Emblem auf Navy ----------------------------------------------------------
async function tile(size, { radius = 0.22, pad = 0.1 } = {}) {
  const s = Math.round(size * (1 - pad * 2));
  const base = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * radius}" fill="#14285A"/></svg>`);
  const e = await sharp(icon).resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp(base).composite([{ input: e, gravity: 'center' }]).png().toBuffer();
}
const put = async (name, size, opt) => fs.writeFileSync(path.join(PUB, name), await tile(size, opt));
await put('icon-192.png', 192);
await put('icon-512.png', 512);
await put('icon-maskable-512.png', 512, { radius: 0, pad: 0.2 });
await put('apple-touch-icon.png', 180, { radius: 0, pad: 0.12 });
fs.writeFileSync(path.join(OUT, 'profile-picture.png'), await tile(1024, { radius: 0, pad: 0.16 }));
fs.rmSync(path.join(PUB, 'favicon.svg'), { force: true });

// favicon.ico (48px PNG im ICO-Container)
// nur die vier Blätter, weil das ganze Emblem im Browser-Tab zu klein wäre
const leaves = await sharp(emb).extract({ left: 84, top: 136, width: 218, height: 218 }).resize(48, 48).png().toBuffer();
const round = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" rx="10" fill="#fff"/></svg>');
const p = await sharp({ create: { width: 48, height: 48, channels: 4, background: '#14285A' } }).composite([{ input: leaves }, { input: round, blend: 'dest-in' }]).png().toBuffer();
fs.writeFileSync(path.join(PUB, 'favicon-48.png'), p);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6); header.writeUInt8(48, 7);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(p.length, 14); header.writeUInt32LE(22, 18);
fs.writeFileSync(path.join(PUB, 'favicon.ico'), Buffer.concat([header, p]));

console.log('Logo-Kit erstellt:', fs.readdirSync(OUT).join(', '));

/* Generate responsive WebP rungs from /masters.

   Every fixed-aspect surface gets its crop BAKED IN around a focal point, so
   no downloaded pixel is thrown away and the art direction lives in one file.
   Masters are the client's own photographs and are never modified.

   A rung is skipped when it would upscale its source: several masters are
   Facebook-size (1170px) and ship at native resolution until the originals
   arrive. See README "Photos to request". */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'masters');
const OUT = path.join(__dirname, '..', 'public', 'img');

const P = (name, variant, aspect, widths, quality, focus) =>
  ({ src: `photos/${name}.jpg`, base: name, variant, aspect, widths, quality, focus: focus || [0.5, 0.5] });

const PLATE = [240, 360, 540, 720, 1080];      // 3:4 leaning plates. The hero's first plate is the phone LCP: keep it light
const C43 = [480, 768, 1080, 1440];            // 4:3 figures
const C43X = [480, 768, 1080, 1200, 1440, 1920]; // 4:3 page-hero plates. 1200 is the phone-at-DPR-3 rung, and the LCP on inner pages
const TILE = [400, 640, 900, 1280];            // gallery, natural aspect

const JOBS = [
  // ── the home hero: the lead photograph, and the phone LCP ────────────────
  // The supplied image, logo removed (scripts/remove-hero-logo.py) and enlarged 2x
  // (scripts/upscale-photo.py). It runs edge to edge, so the rungs go wide.
  P('hero-woodgrain-door', 'h', 16 / 9, [640, 960, 1280, 1600, 1920, 2560], 60, [0.5, 0.5]),
  // phones show it in a 5:4 box: its own crop, so no pixel is downloaded and then cut off
  P('hero-woodgrain-door', 'hp', 5 / 4, [640, 800, 960], 52, [0.56, 0.5]),

  // ── portrait plates (3:4) ─────────────────────────────────────────────────
  P('woodgrain-door-steel-building', 'p', 3 / 4, PLATE, 76, [0.5, 0.5]),
  P('rolling-steel-door-brick', 'p', 3 / 4, PLATE, 76, [0.5, 0.56]),

  // ── 4:3 figures: page heroes (C43X), service tiles, work tiles, rows ─────
  P('garage-two-white-doors', 'c43', 4 / 3, C43X, 72, [0.42, 0.5]),
  P('commercial-white-door-snow', 'c43', 4 / 3, C43X, 72),
  P('garage-interior-door-and-opener', 'c43', 4 / 3, C43X, 72),
  P('door-off-track', 'c43', 4 / 3, C43X, 70),
  P('spring-after', 'c43', 4 / 3, C43, 62, [0.45, 0.62]),
  P('weather-seal-corner', 'c43', 4 / 3, C43X, 66, [0.5, 0.36]),
  P('shop-carriage-doors-2x', 'c43', 4 / 3, C43, 76),
  P('pole-barn-three-doors-2x', 'c43', 4 / 3, C43X, 76),
  P('walnut-door-brick-2x', 'c43', 4 / 3, C43, 78),
  P('almond-raised-panel-door', 'c43', 4 / 3, C43, 80),
  P('brown-raised-panel-door', 'c43', 4 / 3, C43, 78),
  P('rolling-steel-door-brick', 'c43', 4 / 3, C43X, 74, [0.5, 0.5]),
  P('shop-wide-white-door', 'c43', 4 / 3, C43X, 72),
  P('garage-two-white-doors-tall', 'c43', 4 / 3, C43X, 72, [0.5, 0.56]),
  P('shop-two-dark-doors', 'c43', 4 / 3, C43X, 60),
  P('gate-operator', 'c43', 4 / 3, C43X, 64, [0.5, 0.5]),
  P('gate-operator-post', 'c43', 4 / 3, C43X, 60, [0.5, 0.5]),
  P('rolling-steel-door-bollards', 'c43', 4 / 3, C43, 72, [0.5, 0.55]),
  P('rolling-steel-door-plant', 'c43', 4 / 3, C43X, 70, [0.5, 0.5]),
  P('tall-industrial-door', 'c43', 4 / 3, C43X, 74, [0.5, 0.62]),

  // ── before / after strips (10:3) ─────────────────────────────────────────
  P('spring-before', 's', 10 / 3, [640, 960, 1440, 2400], 80, [0.5, 0.5]),
  P('spring-after', 's', 10 / 3, [640, 960, 1440, 2400], 80, [0.5, 0.72]),

  // ── closing band ─────────────────────────────────────────────────────────
  P('view-out-open-shop-door', 'w', 16 / 9, [768, 1280, 1920, 2500], 70),

  // ── owner ────────────────────────────────────────────────────────────────
  P('alex-grondin-family', 'sq', 1, [320, 480, 600, 720, 953], 54, [0.5, 0.45]),

  // ── gallery tiles, natural aspect ────────────────────────────────────────
  ...[
    'shop-carriage-doors', 'garage-two-white-doors', 'garage-two-white-doors-tall',
    'walnut-door-brick', 'almond-raised-panel-door', 'brown-raised-panel-door',
    'woodgrain-door-steel-building', 'pole-barn-three-doors', 'shop-two-dark-doors',
    'shop-wide-white-door', 'shop-grey-door', 'commercial-white-door-snow',
    'commercial-door-four-windows', 'commercial-dock-door', 'tall-industrial-door',
    'rolling-steel-door-brick', 'rolling-steel-door-bollards', 'rolling-steel-door-plant',
    'rolling-shutter', 'gate-operator', 'gate-operator-post', 'door-off-track', 'garage-interior-door-and-opener',
  ].map(n => P(n, 't', null, TILE, 78)),

  // ── brand (alpha) ────────────────────────────────────────────────────────
  { src: 'brand/logo-horizontal.png', base: 'logo-horizontal', variant: 'l', aspect: null, widths: [240, 360, 480, 720, 960], quality: 90, alpha: true },
  { src: 'brand/knight.png', base: 'knight', variant: 'l', aspect: null, widths: [160, 320, 640, 960], quality: 90, alpha: true },
];

function cropBox(W, H, aspect, [fx, fy]) {
  let cw = Math.min(W, H * aspect);
  let ch = cw / aspect;
  if (ch > H) { ch = H; cw = ch * aspect; }
  cw = Math.floor(cw); ch = Math.floor(ch);
  const left = Math.round(Math.min(Math.max(fx * W - cw / 2, 0), W - cw));
  const top = Math.round(Math.min(Math.max(fy * H - ch / 2, 0), H - ch));
  return { left, top, width: cw, height: ch };
}

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const native = {};

  for (const job of JOBS) {
    const src = path.join(SRC, job.src);
    if (!fs.existsSync(src)) { console.log('MISSING', job.src); process.exitCode = 1; continue; }
    const meta = await sharp(src).metadata();
    const box = job.aspect ? cropBox(meta.width, meta.height, job.aspect, job.focus) : null;
    const srcW = box ? box.width : meta.width;
    const key = `${job.base}--${job.variant}`;
    native[key] = srcW;

    // always ship the native width as the top rung when the ladder overshoots it
    const widths = [...new Set(job.widths.map(w => (w > srcW ? srcW : w)))].sort((a, b) => a - b);
    for (const w of widths) {
      const dest = path.join(OUT, `${key}-${w}.webp`);
      let pipe = sharp(src);
      if (box) pipe = pipe.extract(box);
      pipe = pipe.resize({ width: w });
      await pipe.webp(job.alpha ? { quality: job.quality, alphaQuality: 100, effort: 6 } : { quality: job.quality, effort: 6 }).toFile(dest);
    }
  }

  const manifest = {};
  for (const f of fs.readdirSync(OUT)) {
    const m = f.match(/^(.+?)--([a-z0-9]+)-(\d+)\.webp$/);
    if (!m) continue;
    const key = `${m[1]}--${m[2]}`;
    (manifest[key] = manifest[key] || { rungs: [] }).rungs.push(+m[3]);
  }
  for (const key of Object.keys(manifest)) {
    manifest[key].rungs.sort((a, b) => a - b);
    const biggest = manifest[key].rungs[manifest[key].rungs.length - 1];
    const meta = await sharp(path.join(OUT, `${key}-${biggest}.webp`)).metadata();
    manifest[key].w = meta.width;
    manifest[key].h = meta.height;
  }
  fs.writeFileSync(
    path.join(__dirname, '..', 'src', 'lib', 'img-manifest.ts'),
    '/* AUTO-GENERATED by scripts/gen-responsive.js. Do not edit by hand.\n' +
    '   "<base>--<variant>" -> available width rungs + intrinsic size. */\n' +
    'export type ImgEntry = { rungs: number[]; w: number; h: number };\n' +
    'export const IMG_RUNGS: Record<string, ImgEntry> = ' +
    JSON.stringify(manifest, null, 2) + ';\n',
  );

  const files = fs.readdirSync(OUT);
  const total = files.reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0);
  console.log('rungs:', files.length, 'files,', Math.round(total / 1024) + 'K total;', Object.keys(manifest).length, 'entries');
  const low = Object.entries(native).filter(([k, w]) => /--(p|c43|h)$/.test(k) && w < 1000).map(([k, w]) => `${k}=${w}px`);
  console.log('native-limited crops:', low.join(', ') || 'none');
})();

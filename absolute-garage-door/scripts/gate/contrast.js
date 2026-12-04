/* TEXT CONTRAST, measured on the glyphs.

     node scripts/gate/contrast.js <outdir> [base]      then
     python3 scripts/gate/contrast.py <outdir>

   For every distinct text style on every route, at a phone and a desktop
   width, the element is photographed twice: as shipped, and with its ink
   made transparent. The pixels that differ are the glyphs, exactly. That
   needs no guess about what is behind a short line in a wide box. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.argv[2];
const BASE = process.argv[3] || 'http://127.0.0.1:4310';
const ROUTES = ['/', '/residential/', '/commercial/', '/repair/', '/openers/', '/gallery/', '/about/', '/service-area/', '/contact/', '/privacy/'];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const index = [];
  let n = 0;
  for (const w of [390, 1440]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 2, isMobile: w < 700, hasTouch: w < 700 });
    const page = await ctx.newPage();
    for (const route of ROUTES) {
      await page.goto(BASE + route, { waitUntil: 'networkidle' });
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(40); }
      await page.evaluate(() => Promise.all([...document.images].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); })));
      await page.waitForTimeout(500);   // longer than THE TORQUE's 260ms
      // the Call button fades its colour over 180ms: without this the second shot is taken
      // mid-fade and white on ink reads 1.18:1. Freeze every transition before measuring.
      await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; } html { scroll-behavior: auto !important; }' });
      const targets = await page.evaluate(() => {
        const seen = new Set(); const out = [];
        const ownText = (e) => [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim().length > 1);
        let i = 0;
        for (const e of document.querySelectorAll('body *')) {
          if (!ownText(e) || e.closest('script,style,noscript,.sr-only,[hidden]')) continue;
          const d = e.closest('details:not([open])'); if (d && !e.closest('summary')) continue;
          const b = e.getBoundingClientRect(); if (b.width < 8 || b.height < 8) continue;
          const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
          const band = e.closest('.band-white,.band-paper,.band-coal,.band-ink,.on-photo,.plate,.fixed');
          const bandName = band ? [...band.classList].find(c => /^(band-|on-photo|plate|fixed)/.test(c)) : 'none';
          const ownBg = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? cs.backgroundColor : (e.classList.contains('btn-quote') ? 'btn-quote' : '');
          const sig = [cs.color, cs.fontSize, cs.fontWeight, bandName, ownBg, e.closest('.pick[aria-pressed=true]') ? 'picked' : ''].join('|');
          if (seen.has(sig)) continue; seen.add(sig);
          e.setAttribute('data-cx', String(i));
          out.push({ id: i++, sig, px: parseFloat(cs.fontSize), weight: +cs.fontWeight, text: e.innerText.trim().slice(0, 34), band: bandName });
        }
        return out;
      });
      for (const t of targets) {
        const el = page.locator(`[data-cx="${t.id}"]`);
        await el.evaluate(e => e.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' }));
        await page.waitForTimeout(30);
        const box = await el.boundingBox(); if (!box) continue;
        const clip = { x: Math.max(0, box.x), y: Math.max(0, box.y), width: Math.min(box.width, w - Math.max(0, box.x)), height: Math.min(box.height, 300) };
        if (clip.width < 4 || clip.height < 4 || box.y >= 900 || box.y + clip.height <= 0) continue;   // off-screen in a sideways row
        const a = path.join(OUT, `${n}-a.png`), b = path.join(OUT, `${n}-b.png`);
        await page.screenshot({ path: a, clip });
        await el.evaluate(e => { e.style.setProperty('color', 'transparent', 'important'); e.style.setProperty('-webkit-text-fill-color', 'transparent', 'important'); e.style.setProperty('text-decoration-color', 'transparent', 'important'); });
        await page.screenshot({ path: b, clip });
        await el.evaluate(e => { e.style.removeProperty('color'); e.style.removeProperty('-webkit-text-fill-color'); e.style.removeProperty('text-decoration-color'); });
        index.push({ n, route, w, ...t }); n++;
      }
      process.stdout.write(`${route}@${w}:${targets.length} `);
    }
    await ctx.close();
  }
  fs.writeFileSync(path.join(OUT, 'index.json'), JSON.stringify(index));
  console.log('\npairs:', n);
  await browser.close();
})();

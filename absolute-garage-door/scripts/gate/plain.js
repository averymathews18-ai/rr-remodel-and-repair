/* PLAIN GATE: how much a shopper is asked to read, and how hard it is.
     node scripts/gate/plain.js [base]
   Standard: home <= 700 words and <= 8 phone screens, inner routes <= 500,
   no sentence over 25 words, no paragraph over 45, reading grade <= 9.
   Customer reviews are quoted verbatim, so they are measured separately
   and never edited to pass. */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:4310';
const ROUTES = ['/', '/residential/', '/commercial/', '/repair/', '/openers/', '/gallery/', '/about/', '/service-area/', '/contact/'];
const syl = (w) => { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); const m = w.match(/[aeiouy]{1,2}/g); return m ? m.length : 1; };
(async () => {
  const b = await chromium.launch(); let bad = 0;
  const page = await (await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })).newPage();
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const d = await page.evaluate(() => {
      const main = document.querySelector('main');
      const blocks = [...main.querySelectorAll('p, li, dd, dt, h1, h2, h3, figcaption, summary, button, label')]
        .filter(e => !e.closest('blockquote') && !e.closest('[hidden]') && !e.querySelector('p, li, dd, dt, h1, h2, h3, blockquote'))
        .filter(e => { const dt = e.closest('details:not([open])'); return !dt || e.closest('summary'); })
        .map(e => e.innerText.trim()).filter(Boolean);
      const quotes = [...main.querySelectorAll('blockquote')].map(e => e.innerText.trim());
      return { blocks, quotes, screens: document.documentElement.scrollHeight / 844 };
    });
    const words = (t) => t.split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w));
    const all = d.blocks.join('. ');
    const sents = all.split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => words(s).length > 0);
    const wc = words(all).length, sc = Math.max(1, sents.length), sy = words(all).reduce((a, w) => a + syl(w), 0);
    const grade = 0.39 * (wc / sc) + 11.8 * (sy / wc) - 15.59;
    const longS = sents.filter(s => words(s).length > 25), longP = d.blocks.filter(p => words(p).length > 45);
    const cap = route === '/' ? 700 : 500;
    const fail = wc > cap || longS.length || longP.length || grade > 9 || (route === '/' && d.screens > 8);
    if (fail) bad++;
    console.log(`${route.padEnd(15)} words ${String(wc).padStart(3)}/${cap}  avg sentence ${(wc / sc).toFixed(1)}  grade ${grade.toFixed(1)}  >25w ${longS.length}  para>45w ${longP.length}  phone screens ${d.screens.toFixed(1)}  quoted words ${words(d.quotes.join(' ')).length}  ${fail ? 'OVER' : 'ok'}`);
    longS.forEach(s => console.log('    long sentence:', s.slice(0, 150)));
    longP.forEach(s => console.log('    long paragraph:', s.slice(0, 110)));
  }
  await b.close(); console.log(bad ? `PLAIN GATE: ${bad} route(s) over standard` : 'PLAIN GATE PASSED'); process.exit(bad ? 1 : 0);
})();

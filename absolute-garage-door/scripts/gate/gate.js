/* THE MEASURED GATE for this build. Every line is a number or a boolean.

     node scripts/gate/gate.js [base=http://127.0.0.1:4310]

   Gates the BUILT static output (serve out/ first), not the dev server.
   Needs Playwright on the machine. Chromium only: say so in the report. */
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:4310';
const ROUTES = ['/', '/residential/', '/commercial/', '/repair/', '/openers/', '/gallery/', '/about/', '/service-area/', '/contact/', '/privacy/', '/terms/', '/accessibility/'];
const WIDTHS = [320, 375, 390, 414, 768, 1024, 1280, 1440];
const fails = [];
const fail = (m) => { fails.push(m); };

(async () => {
  // behind a proxy (CI, a cloud sandbox) the browser and the link checker both need it; local runs bypass it
  const proxy = process.env.HTTPS_PROXY && !/127\.0\.0\.1|localhost/.test(BASE) ? { server: process.env.HTTPS_PROXY } : undefined;
  const browser = await chromium.launch({ proxy });

  // ── 1. responsive sweep: overflow, tap targets, nav presence, image sharpness ──
  const lowRes = new Map();
  for (const route of ROUTES) {
    const row = [];
    for (const w of WIDTHS) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 844 }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 768 });
      const page = await ctx.newPage();
      await page.goto(BASE + route, { waitUntil: 'networkidle' });
      const H = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 600) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
      await page.evaluate(() => window.scrollTo(0, 0));
      const r = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        // an element past the right edge only counts if nothing between it and <body> clips it
        const clipped = (e) => {
          for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
            const o = getComputedStyle(a).overflowX;
            // a row that scrolls sideways on purpose (.snap-row) clips its own cards the same way
            if ((o === 'clip' || o === 'hidden' || o === 'auto' || o === 'scroll') && a.getBoundingClientRect().right <= vw + 1) return true;
          }
          return false;
        };
        // a closed <details> keeps its children out of the render tree but they still answer
        // getBoundingClientRect with garbage: 300 false overflows on the first run of this gate
        const inClosed = (e) => { const d = e.closest('details:not([open])'); return !!d && !e.closest('summary'); };
        const over = [...document.querySelectorAll('body *')].filter(e => {
          const b = e.getBoundingClientRect();
          return b.width > 0 && b.height > 0 && (b.right > vw + 1 || b.left < -1) && !clipped(e) && !inClosed(e) && getComputedStyle(e).position !== 'fixed' && !e.closest('.sr-only');
        }).slice(0, 4).map(e => e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]);
        const inlineInProse = (e) => { const par = e.closest('p, li, dd, figcaption, label'); return !!par && par.innerText.trim().length > e.innerText.trim().length + 8; };
        const small = [...document.querySelectorAll('a[href],button,summary,select,input:not([type=hidden]),textarea')].filter(e => {
          const b = e.getBoundingClientRect();
          if (!(b.width > 0 && b.height > 0)) return false;
          if (e.closest('.sr-only') || String(e.className).includes('sr-only') || e.closest('[hidden]')) return false;
          if (inClosed(e)) return false;
          if (e.type === 'checkbox') return false;      // its target is the <label> it sits in
          if (inlineInProse(e)) return false;           // WCAG exempts links inline in a sentence
          if (vw >= 1024) return false;                 // the standard is a thumb rule: mobile widths
          const chrome = !!e.closest('header, details.menu, .fixed');   // nav and the call bar: 44
          // 0.01 of slack: an element still in the tail of its arrival animation (translateY 0.01px)
          // measures 39.99999 high. That is float noise on a 40px target, not a small one.
          return b.height < (chrome ? 44 : 40) - 0.01 || b.width < 24;
        }).slice(0, 5).map(e => (e.innerText || e.name || e.tagName).trim().slice(0, 22) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
        const barLinks = [...document.querySelectorAll('header nav[aria-label="Main"] a')].filter(a => a.getBoundingClientRect().width > 0).length;
        const menu = document.querySelector('details.menu > summary');
        const menuVisible = !!menu && menu.getBoundingClientRect().width > 0;
        const imgs = [...document.images].map(i => {
          const b = i.getBoundingClientRect();
          const max = Math.max(0, ...String(i.srcset || '').split(',').map(s => +(s.trim().split(' ')[1] || '').replace('w', '')).filter(Boolean));
          return { name: (i.currentSrc || i.src).split('/').pop().replace(/-\d+\.webp$/, ''), css: Math.round(b.width), max };
        }).filter(i => i.css > 0 && i.max > 0);
        const h1 = document.querySelectorAll('h1').length;
        return { vw, over, small, barLinks, menuVisible, imgs, h1 };
      });
      let menuLinks = null;
      if (r.menuVisible) {
        await page.locator('details.menu > summary').click();
        const m = await page.evaluate(() => { const vw = document.documentElement.clientWidth; const all = [...document.querySelectorAll('details.menu nav *')];
          return { links: [...document.querySelectorAll('details.menu nav a[href^="/"]')].filter(a => a.getBoundingClientRect().height >= 44).length,
                   over: all.filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > vw + 1; }).length }; });
        menuLinks = m.links;
        if (m.over) fail(`OVERFLOW ${route} @${w} with the menu OPEN: ${m.over} elements`);
      }
      const navOk = r.barLinks >= 6 || (r.menuVisible && menuLinks >= 6);
      if (r.over.length) fail(`OVERFLOW ${route} @${w}: ${r.over.join(', ')}`);
      if (r.small.length) fail(`TAP ${route} @${w}: ${r.small.join(' | ')}`);
      if (!navOk) fail(`NAV ${route} @${w}: bar=${r.barLinks} menu=${r.menuVisible} menuLinks=${menuLinks}`);
      if (r.h1 !== 1) fail(`H1 ${route} @${w}: ${r.h1}`);
      // sharpness: the srcset's largest rung against displayed width × DPR (2 everywhere, 3 on phones)
      for (const dpr of w <= 430 ? [2, 3] : [2]) {
        for (const i of r.imgs) {
          const need = i.css * dpr;
          if (i.max < need * 0.98) {
            const k = i.name; const ratio = i.max / need;
            if (!lowRes.has(k) || lowRes.get(k).ratio > ratio) lowRes.set(k, { ratio, at: `${route}@${w}x${dpr}`, css: i.css, max: i.max });
          }
        }
      }
      row.push(`${w}:${r.over.length || r.small.length || !navOk ? 'FAIL' : 'ok'}${r.barLinks >= 6 ? '(bar)' : '(menu ' + menuLinks + ')'}`);
      await ctx.close();
    }
    console.log('sweep', route.padEnd(16), row.join(' '));
  }
  console.log('\nIMAGES SERVED BELOW displayed width x DPR (largest rung is the source\'s native limit):');
  if (!lowRes.size) console.log('  none');
  for (const [k, v] of [...lowRes].sort((a, b) => a[1].ratio - b[1].ratio)) console.log(`  ${k.padEnd(40)} ${(v.ratio * 100).toFixed(0)}% of needed  (rung ${v.max}px for ${v.css}css, worst at ${v.at})`);

  // ── 2. head, structure, copy hygiene, links ────────────────────────────────
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const heads = [];
  const allLinks = new Set();
  console.log('');
  for (const route of ROUTES) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const d = await page.evaluate(() => {
      const q = (s, a) => (document.querySelector(s) || {})[a] || (document.querySelector(s) ? document.querySelector(s).getAttribute(a) : null);
      const hs = [...document.querySelectorAll('h1,h2,h3,h4')].map(h => +h.tagName[1]);
      let skip = false; for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) skip = true;
      const text = document.querySelector('main').innerText;
      const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => { try { return JSON.parse(s.textContent)['@type']; } catch (e) { return 'INVALID'; } });
      const noAlt = [...document.images].filter(i => !i.hasAttribute('alt')).length;
      const badImg = [...document.images].filter(i => !i.getAttribute('width') || !i.getAttribute('height')).length;
      return {
        title: document.title, desc: q('meta[name="description"]', 'content'), canon: q('link[rel="canonical"]', 'href'),
        robots: q('meta[name="robots"]', 'content'), ogt: q('meta[property="og:title"]', 'content'), ogi: q('meta[property="og:image"]', 'content'),
        ogd: q('meta[property="og:description"]', 'content'), tw: q('meta[name="twitter:card"]', 'content'), lang: document.documentElement.lang,
        h1: document.querySelectorAll('h1').length, skip, ld, noAlt, badImg,
        emdash: (document.body.innerText.match(/—|–/g) || []).length,
        placeholder: /lorem|ipsum|TODO|⟨verify⟩|undefined|\[object/i.test(document.body.innerText),
        links: [...document.querySelectorAll('a[href]')].map(a => a.getAttribute('href')),
        lastCta: !!document.querySelector('main section:last-of-type a[href^="tel:"], main section:last-of-type a[href="/contact/"], main form'),
        words: text.split(/\s+/).filter(Boolean).length,
      };
    });
    heads.push({ route, ...d });
    d.links.forEach(l => allLinks.add(l));
    const bad = [];
    if (!d.title || d.title.length > 62) bad.push('title ' + (d.title || '').length);
    if (!d.desc || d.desc.length > 160 || d.desc.length < 70) bad.push('desc ' + (d.desc || '').length);
    if (!d.canon || !d.canon.startsWith('https://www.absolutegaragedoormn.com')) bad.push('canonical ' + d.canon);
    if (!d.ogt || !d.ogd || !d.ogi || !/^https:\/\//.test(d.ogi || '')) bad.push('og');
    if (d.tw !== 'summary_large_image') bad.push('twitter');
    if (d.lang !== 'en') bad.push('lang');
    if (d.h1 !== 1) bad.push('h1=' + d.h1);
    if (d.skip) bad.push('heading level skipped');
    if (d.ld.includes('INVALID') || !d.ld.includes('HomeAndConstructionBusiness')) bad.push('json-ld ' + d.ld);
    if (d.noAlt) bad.push('img without alt ' + d.noAlt);
    if (d.badImg) bad.push('img without size ' + d.badImg);
    if (d.emdash) bad.push('dashes ' + d.emdash);
    if (d.placeholder) bad.push('placeholder text');
    if (!d.lastCta) bad.push('route does not end in a next step');
    if (!/noindex/.test(d.robots || '')) bad.push('robots=' + d.robots);
    if (bad.length) fail(`HEAD ${route}: ${bad.join('; ')}`);
    console.log('head ', route.padEnd(16), `title ${String(d.title.length).padStart(2)}  desc ${String((d.desc || '').length).padStart(3)}  h1 ${d.h1}  words ${String(d.words).padStart(4)}  ld ${d.ld.join('+')}  ${bad.length ? 'FAIL ' + bad.join('; ') : 'ok'}`);
  }
  const titles = heads.map(h => h.title), descs = heads.map(h => h.desc);
  if (new Set(titles).size !== titles.length) fail('HEAD duplicate titles');
  if (new Set(descs).size !== descs.length) fail('HEAD duplicate descriptions');

  // every internal link resolves; every contact link carries the real number
  const internal = [...allLinks].filter(l => l.startsWith('/'));
  for (const l of internal) {
    const res = await page.request.get(BASE + l.split('?')[0]);
    if (res.status() !== 200) fail(`LINK ${l} -> ${res.status()}`);
  }
  const tel = [...allLinks].filter(l => l.startsWith('tel:')); const smsl = [...allLinks].filter(l => l.startsWith('sms:')); const mail = [...allLinks].filter(l => l.startsWith('mailto:'));
  if (!tel.length || tel.some(t => t !== 'tel:+12188511452')) fail('TEL wrong: ' + [...new Set(tel)].join(','));
  if (!smsl.length || smsl.some(t => !t.startsWith('sms:+12188511452?&body='))) fail('SMS wrong');
  if (!mail.length || mail.some(t => t !== 'mailto:aggds2025@gmail.com')) fail('MAILTO wrong: ' + [...new Set(mail)].join(','));
  console.log(`\nlinks: ${internal.length} internal all 200=${!fails.some(f => f.startsWith('LINK'))} · tel ${new Set(tel).size} unique · sms ${new Set(smsl).size} bodies · mailto ${new Set(mail).size} unique`);
  for (const f of ['/robots.txt', '/sitemap.xml', '/manifest.webmanifest', '/og.jpg', '/icon.png', '/apple-icon.png']) {
    const res = await page.request.get(BASE + f); if (res.status() !== 200) fail(`FILE ${f} -> ${res.status()}`);
  }
  const robots = await (await page.request.get(BASE + '/robots.txt')).text();
  console.log('robots.txt:', robots.trim().replace(/\n/g, ' | '));

  // ── 3. the signature: finder answers, and every answer leads somewhere ────
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const picks = await page.locator('.pick').count();
  let finderOk = picks === 6;
  for (let i = 0; i < picks; i++) {
    await page.locator('.pick').nth(i).click();
    const s = await page.evaluate(() => { const r = document.querySelector('#finder-result'); return { pressed: document.querySelectorAll('.pick[aria-pressed="true"]').length, sms: !!r.querySelector('a[href^="sms:"]'), tel: !!r.querySelector('a[href^="tel:"]'), need: (r.querySelector('a[href^="/contact/?need="]') || {}).href, media: !!r.querySelector('img, svg[role="img"], blockquote'), words: r.innerText.split(/\s+/).length }; });
    if (s.pressed !== 1 || !s.sms || !s.tel || !s.need || !s.media) { finderOk = false; fail('FINDER item ' + i + ' ' + JSON.stringify(s)); }
  }
  console.log('finder: 6 choices, each with media + Text + Call + form link =', finderOk);

  // nuts: armed before paint, every one tightened once scrolled past, none left loose
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const armed = await page.evaluate(() => document.documentElement.classList.contains('js') && document.querySelectorAll('[data-nut]').length);
  const HH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < HH; y += 300) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.waitForTimeout(400);
  const loose = await page.evaluate(() => document.querySelectorAll('[data-nut]:not([data-on])').length);
  if (!armed || loose) fail(`TORQUE armed=${armed} loose=${loose}`);
  console.log(`torque: ${armed} section nuts armed, ${loose} left loose after a full scroll`);

  // ── 4. the quote form ──────────────────────────────────────────────────────
  // compose mode: no server. It must validate, write the request into a real sms:/mailto:
  // link carrying what was typed, and never claim anything was sent.
  page.on('dialog', d => d.dismiss().catch(() => {}));
  await page.goto(BASE + '/contact/?need=crooked', { waitUntil: 'networkidle' });
  const seeded = await page.evaluate(() => ({ s: document.querySelector('#q-service').value, m: document.querySelector('#q-message').value }));
  if (seeded.s !== 'Garage door repair' || !seeded.m.includes('off its track')) fail('FORM prefill ' + JSON.stringify(seeded));
  const textBtn = page.locator('form button:has-text("Send by Text")');
  const mailBtn = page.locator('form button:has-text("Send by Email")');
  const isCompose = (await textBtn.count()) + (await mailBtn.count()) > 0;
  if (isCompose) {
    await (await textBtn.count() ? textBtn : mailBtn).first().click();
    const errs = await page.locator('form [role=alert]').allInnerTexts();
    const focusId = await page.evaluate(() => document.activeElement.id);
    if (errs.length !== 1 || focusId !== 'q-name') fail('FORM validation ' + JSON.stringify(errs) + ' focus=' + focusId);
    await page.fill('#q-name', 'Pat Tester');
    await page.fill('#q-phone', '12');
    await (await textBtn.count() ? textBtn : mailBtn).first().click();
    const phoneErr = await page.locator('#q-phone-err').count();
    await page.fill('#q-phone', '218-555-0100');
    let smsHref = null, mailHref = null;
    if (await textBtn.count()) {
      await textBtn.first().click(); await page.waitForTimeout(300);
      smsHref = await page.locator('form [role=status] a[href^="sms:"]').getAttribute('href').catch(() => null);
      const body = decodeURIComponent((smsHref || '').split('body=')[1] || '');
      if (!smsHref || !smsHref.startsWith('sms:+12188511452?&body=') || !/Pat Tester/.test(body) || !/off its track/.test(body) || !/Garage door repair/.test(body) || !/218-555-0100/.test(body)) fail('FORM text compose ' + smsHref);
    }
    await mailBtn.first().click(); await page.waitForTimeout(300);
    mailHref = await page.locator('form [role=status] a[href^="mailto:"]').getAttribute('href').catch(() => null);
    const mbody = decodeURIComponent(mailHref || '');
    if (!mailHref || !mailHref.startsWith('mailto:aggds2025@gmail.com?subject=') || !/Pat Tester/.test(mbody) || !/off its track/.test(mbody)) fail('FORM email compose ' + mailHref);
    const note = await page.locator('form [role=status]').innerText();
    const claims = /\b(sent|received|got it)\b/i.test(note.replace(/Nothing has been sent from this page\./i, ''));
    if (!/Nothing has been sent from this page/.test(note) || claims) fail('FORM compose note must not claim delivery: ' + note);
    const consent = await page.locator('input[name=smsConsent]').count();
    console.log(`form (compose): prefill ok=${seeded.s === 'Garage door repair'} · empty name -> ${errs.length} error, focus on #${focusId} · short phone caught=${!!phoneErr} · text link carries name+service+message+phone=${!!smsHref} · email link carries them=${!!mailHref} · says nothing was sent from the page=${!claims} · consent checkbox shown=${!!consent} (not needed: the visitor texts first)`);
  } else {
    await page.locator('button[type=submit]').click();
    const errs = await page.locator('form [role=alert]').allInnerTexts();
    const focusId = await page.evaluate(() => document.activeElement.id);
    if (errs.length < 2 || focusId !== 'q-name') fail('FORM validation ' + JSON.stringify(errs) + ' focus=' + focusId);
    await page.fill('#q-name', 'Test Person'); await page.fill('#q-phone', '218-555-0100');
    const consentChecked = await page.evaluate(() => document.querySelector('input[name=smsConsent]').checked);
    if (consentChecked) fail('FORM sms consent is pre-ticked');
    await page.locator('button[type=submit]').click(); await page.waitForTimeout(900);
    const failedShown = await page.locator('text=That did not send from here').count();
    const falseSuccess = await page.locator('text=Got it.').count();
    if (!failedShown || falseSuccess) fail(`FORM honest-failure shown=${failedShown} falseSuccess=${falseSuccess}`);
    console.log(`form (posting): empty submit -> ${errs.length} errors · consent unticked=${!consentChecked} · refused POST -> honest failure=${!!failedShown}, false success=${!!falseSuccess}`);
  }

  await browser.close();
  console.log('\n' + (fails.length ? 'GATE FAILED (' + fails.length + ')\n  ' + fails.join('\n  ') : 'GATE PASSED: zero failures'));
  process.exit(fails.length ? 1 : 0);
})();

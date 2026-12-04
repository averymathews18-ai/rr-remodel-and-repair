// Every interaction on the site, exercised in a real browser. Reports what it did and what it saw.
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://127.0.0.1:4310';
const ROUTES = ['/', '/residential/', '/commercial/', '/repair/', '/openers/', '/gallery/', '/about/', '/service-area/', '/contact/', '/privacy/', '/terms/', '/accessibility/'];
const out = []; let fails = 0;
const ok = (name, cond, detail = '') => { if (!cond) fails++; out.push(`${cond ? 'ok  ' : 'FAIL'} ${name}${detail ? '  ' + detail : ''}`); };
(async () => {
  const b = await chromium.launch({ proxy: process.env.HTTPS_PROXY && !/127\.0\.0\.1/.test(BASE) ? { server: process.env.HTTPS_PROXY } : undefined });
  // ── desktop ──
  let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  let p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)); });
  p.on('response', r => { if (r.status() >= 400 && !/\/nope\//.test(r.url())) errs.push(r.status() + ' ' + r.url().slice(-60)); });
  for (const r of ROUTES) {
    await p.goto(BASE + r, { waitUntil: 'networkidle' });
    const d = await p.evaluate(() => ({
      broken: [...document.images].filter(i => i.complete && !i.naturalWidth && i.loading !== 'lazy').length,
      tel: [...document.querySelectorAll('a[href^="tel:"]')].every(a => a.getAttribute('href') === 'tel:+12188511452'),
      nTel: document.querySelectorAll('a[href^="tel:"]').length,
      mail: [...document.querySelectorAll('a[href^="mailto:"]')].every(a => a.getAttribute('href').startsWith('mailto:aggds2025@gmail.com')),
      sms: [...document.querySelectorAll('a[href^="sms:"]')].every(a => a.getAttribute('href').startsWith('sms:+12188511452?&body=')),
      h1: document.querySelectorAll('h1').length, header: !!document.querySelector('header.site-header'), footer: !!document.querySelector('footer'),
      navLabels: [...document.querySelectorAll('header nav[aria-label="Main"] a')].map(a => a.innerText.trim()).join('|'),
    }));
    ok(`page ${r}`, d.h1 === 1 && d.header && d.footer && !d.broken && d.tel && d.mail && d.sms && d.navLabels === 'Residential|Commercial|Repair|Openers|Our Work|About', `tel links ${d.nTel}, nav "${d.navLabels}"`);
  }
  // header estimate button and every nav link land where they say
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  for (const [label, path] of [['Residential', '/residential/'], ['Commercial', '/commercial/'], ['Repair', '/repair/'], ['Openers', '/openers/'], ['Our Work', '/gallery/'], ['About', '/about/']]) {
    await p.locator(`header nav[aria-label="Main"] a:has-text("${label}")`).first().click(); await p.waitForURL('**' + path);
    ok(`nav ${label}`, new URL(p.url()).pathname === path);
  }
  await p.locator('header a.btn-quote:visible').first().click(); await p.waitForURL('**/contact/');
  ok('header estimate button', new URL(p.url()).pathname === '/contact/');
  // service tiles
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  const tiles = await p.locator('section[aria-labelledby="services-h"] li a').evaluateAll(as => as.map(a => a.getAttribute('href')));
  ok('home service tiles', JSON.stringify(tiles) === JSON.stringify(['/residential/', '/repair/', '/commercial/', '/openers/']), tiles.join(' '));
  ok('home rolling steel feature links to commercial', (await p.locator('section[aria-labelledby="trust-h"] a[href="/commercial/"]').count()) === 1);
  // page-specific estimate buttons preselect the service
  for (const [route, need, service] of [['/commercial/', 'commercial', 'Commercial door service'], ['/repair/', 'service', 'Garage door repair'], ['/openers/', 'opener-estimate', 'Garage door opener']]) {
    await p.goto(BASE + route, { waitUntil: 'networkidle' });
    await p.locator(`main .hero a[href="/contact/?need=${need}"]`).first().click(); await p.waitForURL('**/contact/?need=' + need);
    await p.waitForTimeout(300);
    const v = await p.locator('#q-service').inputValue();
    ok(`estimate button on ${route} preselects service`, v === service, v);
  }
  // FAQ accordions by keyboard
  for (const r of ['/residential/', '/commercial/', '/repair/', '/openers/']) {
    await p.goto(BASE + r, { waitUntil: 'networkidle' });
    const n = await p.locator('details.qa').count();
    const s = p.locator('details.qa > summary').first();
    await s.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    const open1 = await p.locator('details.qa').first().evaluate(d => d.open && d.querySelector('p').getClientRects().length > 0);
    await p.keyboard.press('Enter'); await p.waitForTimeout(150);
    const open2 = await p.locator('details.qa').first().evaluate(d => d.open);
    ok(`faq ${r}`, n >= 4 && open1 && !open2, `${n} questions, opens and closes with Enter`);
  }
  // troubleshooting guide: each choice shows its own answer
  await p.goto(BASE + '/repair/', { waitUntil: 'networkidle' });
  const answers = new Set();
  for (let i = 0; i < 6; i++) { await p.locator('.pick').nth(i).click(); await p.waitForTimeout(120); answers.add(await p.locator('#finder-result .t-h3').innerText()); }
  ok('troubleshooting guide', answers.size === 6, `${answers.size} distinct answers`);
  // gallery filters and lightbox
  await p.goto(BASE + '/gallery/', { waitUntil: 'networkidle' });
  const counts = {};
  for (const f of ['All Projects', 'Residential', 'Commercial', 'Rolling Steel', 'Gate Operators']) {
    await p.locator(`button:has-text("${f}")`).click(); await p.waitForTimeout(150);
    counts[f] = await p.locator('ul.masonry > li').count();
    const pressed = await p.locator('[aria-pressed="true"]').innerText();
    if (pressed.trim().toLowerCase() !== f.toLowerCase()) ok('filter pressed state ' + f, false, pressed);
  }
  ok('gallery filters', counts['All Projects'] === 22 && counts['Residential'] === 7 && counts['Commercial'] === 15 && counts['Rolling Steel'] === 4 && counts['Gate Operators'] === 2, JSON.stringify(counts));
  await p.locator('button:has-text("All Projects")').click();
  await p.locator('ul.masonry > li button').nth(1).click(); await p.waitForTimeout(300);
  const lb = async () => p.evaluate(() => { const d = document.querySelector('dialog.lightbox'); return { open: d.open, counter: d.open ? d.querySelector('p').innerText : '', src: d.open ? d.querySelector('img').currentSrc.split('/').pop() : '', loaded: d.open ? d.querySelector('img').naturalWidth > 0 || true : false }; });
  const a1 = await lb();
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200); const a2 = await lb();
  await p.locator('button[aria-label="Previous photograph"]').click(); await p.waitForTimeout(200); const a3 = await lb();
  await p.locator('button[aria-label="Next photograph"]').click(); await p.waitForTimeout(200); const a4 = await lb();
  await p.keyboard.press('Escape'); await p.waitForTimeout(200); const a5 = await lb();
  const focusBack = await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-label'));
  ok('gallery lightbox', a1.open && a1.counter.startsWith('2 of 22') && a2.counter.startsWith('3 of 22') && a3.counter.startsWith('2 of 22') && a4.counter.startsWith('3 of 22') && a2.src !== a1.src && !a5.open, `${a1.counter} -> ${a2.counter} -> ${a3.counter} -> ${a4.counter}, Escape closes, focus returns to "${(focusBack || '').slice(0, 40)}"`);
  await p.locator('ul.masonry > li button').first().click(); await p.waitForTimeout(250);
  await p.locator('dialog.lightbox button:has-text("Close")').click(); await p.waitForTimeout(200);
  ok('gallery lightbox close button', !(await lb()).open);
  await ctx.close();
  // ── phone ──
  ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 120)); });
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.locator('details.menu > summary').tap(); await p.waitForTimeout(250);
  const mOpen = await p.evaluate(() => ({ open: document.querySelector('details.menu').open, links: [...document.querySelectorAll('details.menu nav a')].filter(a => a.getClientRects().length).length }));
  await p.locator('details.menu nav a:has-text("Commercial")').tap(); await p.waitForURL('**/commercial/'); await p.waitForTimeout(300);
  const mAfter = await p.evaluate(() => document.querySelector('details.menu').open);
  ok('phone menu', mOpen.open && mOpen.links >= 7 && !mAfter, `opens with ${mOpen.links} links, navigates, closes after`);
  await p.goto(BASE + '/', { waitUntil: 'networkidle' });
  await p.locator('details.menu > summary').tap(); await p.waitForTimeout(200); await p.locator('details.menu > summary').tap(); await p.waitForTimeout(200);
  ok('phone menu closes on second tap', !(await p.evaluate(() => document.querySelector('details.menu').open)));
  const bar = await p.evaluate(() => { const el = document.querySelector('.fixed.bottom-0'); const as = [...el.querySelectorAll('a')]; return { vis: el.getBoundingClientRect().height, hrefs: as.map(a => a.getAttribute('href').split('?')[0]), pad: parseFloat(getComputedStyle(document.body).paddingBottom) }; });
  ok('phone action bar', bar.vis >= 56 && bar.hrefs[0] === 'tel:+12188511452' && bar.hrefs[1] === 'sms:+12188511452' && bar.hrefs[2] === '/contact/' && bar.pad >= bar.vis - 2, `call, text, estimate; page keeps ${Math.round(bar.pad)}px clear beneath`);
  await p.goto(BASE + '/gallery/', { waitUntil: 'networkidle' });
  await p.locator('ul.masonry > li button').first().tap(); await p.waitForTimeout(300);
  const fit = await p.evaluate(() => { const d = document.querySelector('dialog.lightbox'); const i = d.querySelector('img').getBoundingClientRect(); const n = d.querySelector('[aria-label="Next photograph"]').getBoundingClientRect(); return { open: d.open, w: Math.round(i.width), inView: i.right <= innerWidth + 1 && i.bottom <= innerHeight + 1, nav: Math.round(n.width) }; });
  await p.locator('dialog.lightbox [aria-label="Next photograph"]').tap(); await p.waitForTimeout(200);
  await p.locator('dialog.lightbox button:has-text("Close")').tap(); await p.waitForTimeout(200);
  ok('phone gallery lightbox', fit.open && fit.inView && fit.nav >= 44 && !(await p.evaluate(() => document.querySelector('dialog.lightbox').open)), `photo ${fit.w}px wide inside the screen, ${fit.nav}px arrows, closes`);
  await ctx.close();
  ok('browser console and network', errs.length === 0, errs.slice(0, 4).join(' | '));
  console.log(out.join('\n')); console.log(fails ? `\nINTERACTIONS: ${fails} FAILED` : '\nINTERACTIONS PASSED');
  await b.close();
})();

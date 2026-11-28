# Absolute Garage Door LLC · website

Marketing site for **Absolute Garage Door LLC** (Alex Grondin, Baxter MN, Brainerd Lakes Area).
Rebrand build from the green/silver logo package. Replaces the Squarespace site at
absolutegaragedoormn.com.

**Status: built, gated, NOT launched. Ships `noindex` until Alex signs off.**

This folder is a self-contained Next.js app parked inside the R&R Remodel repo until it gets a
repo of its own. Nothing here touches the R&R site.

## Run it

```bash
cd absolute-garage-door
npm install
npm run dev            # http://localhost:3000
npm run build          # static export to out/
```

Next.js 16 (static export) · React 19 · Tailwind v4 · no runtime dependencies beyond lucide icons.

## Where things live

| What | Where |
|---|---|
| Every word, phone number, service, review and photo choice | `src/lib/site.ts` |
| Colors, type, the lean angle | `@theme` and `:root` in `src/app/globals.css` |
| Photo masters (Alex's own, from his live site) | `masters/photos` |
| Logo masters (cut from the supplied package art) | `masters/brand` |
| Crops and sizes | `scripts/gen-responsive.js`, then `npm run images` |
| Favicons and share card | `scripts/make-brand-assets.py` |
| Display font (Saira, cut to one width and two weights, 22KB) | `scripts/make-display-font.py` → `src/fonts` |

## Before launch: confirm with Alex

Each of these is marked `⟨verify⟩` in `src/lib/site.ts`.

1. **Registered entity name.** His site writes both "Absolute Garage Door LLC" and "Garage Door, LLC". The three legal pages need the name on the state filing.
2. **Texting.** Does 218-851-1452 take texts? If not, set `textEnabled: false` and every Text button disappears.
3. **Hours.** Not on his current site, so none are shown and none are in the schema.
4. **Reviews.** Six reviews carried over from his own home page, word for word, with their sources. Get his OK.
5. **Family photo** on the About page, with his own caption. Get his OK.
6. **The door guide.** Six "what's your door doing" answers written from the usual causes. He should read every one.
7. **The "how it works" steps** on each service page.
8. **Warranties.** His site says he offers them. The site says "ask Alex what covers your job" and names no terms.
9. **"These are Alex's own jobs."** True of every photo taken from his gallery. Confirm none were supplied by a manufacturer.

## Photos to request (originals)

These masters are Facebook-size and ship at native resolution. The originals off his phone would sharpen them.

| Photo | Have | Used at |
|---|---|---|
| Navy shop, two carriage doors | 1170 px | recent work, residential, gallery |
| Red pole barn, three doors | 1170 px | recent work, commercial, gallery |
| Walnut door with glass, brick | 1170 px | recent work, residential, gallery |
| Almond double door · grey shop door · four-window commercial door | 1170 px | gallery |
| Alex and family | 953 px | about |
| View out the open shop door | 2500 px (original is 4032) | closing band on every page |

Also worth asking for: a photo of a ceiling opener he installed, and one of him at work.

## The form

Netlify Forms. Deploy `out/` to Netlify and submissions arrive in the Netlify dashboard; add an email
notification there to reach Alex's phone. On any other host the POST is refused, and the form says so
and shows the phone number. It never shows "sent" without a real 2xx.

## Going live

```bash
NEXT_PUBLIC_INDEXABLE=true npm run build
```

That removes `noindex`, opens `robots.txt` and points it at the sitemap. Then check the live URL, not
the build log: `noindex` gone, `/robots.txt` open, `/sitemap.xml` listing 11 routes.

Schema is `HomeAndConstructionBusiness` with town and state only. Add a street address only if Alex
wants it public, copied from his Google Business Profile to the character. No Google Business
Profile turned up in search: creating or claiming it matters more than anything on this site.

## Gates (all run against the built `out/`, Chromium)

```bash
python3 -m http.server 4310 --directory out &
node scripts/gate/gate.js            # overflow 320-1440, tap targets, nav, links, form, head, finder
node scripts/gate/contrast.js /tmp/cx && python3 scripts/gate/contrast.py /tmp/cx
node scripts/gate/plain.js           # words, sentences, reading grade, phone screens
```

Last run, 2026-11-28:

- Zero overflow on 11 routes at 7 widths (320 to 1440). Nav present at every width, menu closed and open.
- 484 text styles measured on the glyph pixels, lowest 5.83:1.
- Home: 326 words, reading grade 3.1, 7.9 phone screens.
- Form: shows written errors, refuses to claim success on a failed post, succeeds on a 2xx.
- LCP on a throttled phone (slow 4G, 4x CPU, DPR 3, gzip): home 1.4s, worst route 2.4s (about). CLS under 0.02.

Measured in headless Chromium. Not on a physical iPhone and not in Safari.

## Design record

- **Evidence:** his live site (services, six reviews, owner, 35 job photos), the supplied package.
- **Palette:** logo green measured at `#5ef903`, package charcoal and silver. Green is a fill and a mark, never a glow or a ground.
- **The one angle:** 18°, the wordmark's own lean (measured 17.75°), on photo plates and the primary button only.
- **Motion:** THE TORQUE. Nothing slides or fades. A hex nut takes a sixth of a turn and stops, from the knight's wrench.
- **Type:** Saira (wide) and Hanken Grotesk.
- **Media spend:** 0 credits. Every image is Alex's photograph or the supplied logo.

### Ledger row (paste into the kit's `DIVERGENCE_LEDGER.md`)

| 2026-11-28 | Absolute Garage Door LLC (Baxter MN, REAL CLIENT, rebrand, local + noindex) | client-mockup adoption: the mockup's section order on alternating ink and paper, 7/5 splits, with ONE angle, the wordmark's own 18° lean, on photo plates and the primary button | three leaning plates of real jobs running the full height of the band, each a link, type on solid ink beside them and never on picture | THE TORQUE: nothing slides or fades; one hex nut per section takes a sixth of a turn clockwise and stops with its witness mark at twelve; hover and the open menu turn the same nut | Saira wdth 125 mixed case + Hanken Grotesk, no mono | classic top (client's ask), active route marked by a solid nut; phones one 64px row with the nut as the menu control + Call / Text / Quote bar | matte charcoal, flat silver, logo green #5ef903 as fill and mark only, no glow | "What's your door doing?": six symptoms, each answered with his own repair photo and a prefilled text to Alex | Brainerd Lakes MN: client photos only, steel shops, pole barns, snow; zero generated media |

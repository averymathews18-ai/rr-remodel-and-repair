# Absolute Garage Door LLC · website

Marketing site for **Absolute Garage Door LLC** (Alex Grondin, Baxter MN, Brainerd Lakes Area).
Rebrand build from the green/silver logo package. Replaces the Squarespace site at
absolutegaragedoormn.com.

**Status: built, gated, Vercel-ready, NOT launched. Ships `noindex` until Alex signs off.**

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
| Display font (Mona Sans, cut to one width and weights 600 to 800, 35KB) | `scripts/make-display-font.py` → `src/fonts` |
| 2x enlargement of a small photo (same frame, more pixels) | `scripts/upscale-photo.py` |
| Home hero image as supplied, and the script that took the logo off it | `masters/supplied`, `scripts/remove-hero-logo.py` |

## Before launch: confirm with Alex

Each of these is marked `⟨verify⟩` in `src/lib/site.ts`.

1. **Registered entity name.** His site writes both "Absolute Garage Door LLC" and "Garage Door, LLC". The three legal pages need the name on the state filing.
2. **Texting.** Does 218-851-1452 take texts? If not, set `textEnabled: false` and every Text button disappears.
3. **Hours.** Not on his current site, so none are shown and none are in the schema.
4. **Reviews.** Six reviews carried over from his own home page, word for word, with their sources. Get his OK.
5. **Family photo** on the About page, with his own caption. Get his OK.
6. **The problem guide.** Six common garage door problems, each with its likely cause. He should read every one.
7. **The "how it works" steps** on each service page.
8. **Warranties.** His site says he offers them. The About page says coverage varies by product and service and names no terms.
9. **Completed projects.** Every photo is from his gallery and is captioned as a completed project. Confirm none were supplied by a manufacturer.
10. **"Founded by Alex Grondin"** on the About page. His site says owned and operated.
11. **"American-made options."** His site says "quality, American made products". Garaga is made in Canada, so the site only claims that American-made options are available.
12. **Rolling steel certification.** Stated as on his site. No certifying body is named.
13. **Opener features.** Phone access is stated for compatible LiftMaster models with the myQ app. Confirm the three model levels (Standard, Premium, Premium Plus).
14. **Home hero image.** Supplied by the agency on 2026-11-30, not taken from his gallery. It is not captioned or described as his work and appears nowhere else. If it is a real job of his, it can be captioned as one.

## Photos to request (originals)

These masters are Facebook-size. Three of them (navy shop, red pole barn, walnut door) are enlarged 2x with `scripts/upscale-photo.py` so they can run large; the `-2x` files sit beside the untouched originals. Nothing in the frame is changed. The originals off his phone would still be sharper.

| Photo | Have | Used at |
|---|---|---|
| Navy shop, two carriage doors | 1170 px | residential, gallery |
| Red pole barn, three doors | 1170 px | recent work, commercial, gallery |
| Walnut door with glass, brick | 1170 px | recent work, residential, gallery |
| Almond double door · grey shop door · four-window commercial door | 1170 px | gallery |
| Alex and family | 953 px | about |
| View out the open shop door | 2500 px (original is 4032) | closing band on every page |

Also worth asking for: a photo of a ceiling opener he installed, and one of him at work. The site has no picture of Alex on a job, and none was made up.

## The form

The site is a static export, so there is no server to post to. `contact.formMode` in `src/lib/site.ts` picks how a request reaches Alex:

- **`compose`** (current). The form writes the request into the visitor's own text or email app and they press send there. Alex gets it on his phone like any other text. Nothing to configure. The page says plainly that nothing was sent from it.
- **`endpoint`**. Set `formEndpoint` to a CRM webhook or a form service URL and it becomes a normal form with the TCPA consent line. "Sent" shows only after a real 2xx.
- **`netlify`**. Netlify Forms, if the site ever moves there.

## Deploy on Vercel

Live project: **absolute-garage-door** in the Vercel team "averymathews18-ai's projects".

| Setting | Value |
|---|---|
| Git repository | `averymathews18-ai/rr-remodel-and-repair` |
| Root Directory | `absolute-garage-door` |
| Production Branch | `agd-site` |
| Ignore Command | `[ "$VERCEL_GIT_COMMIT_REF" != "agd-site" ]` (builds only that branch) |
| Node | 24.x · Framework preset Next.js (also pinned in `vercel.json`) |

**To ship a change:** push it to the `agd-site` branch. Vercel builds and publishes it. Nothing else is needed.

Why the odd settings: this folder shares a repo with the R&R site, which has its own Vercel project on `main`. The Root Directory keeps this project on this folder, the Production Branch keeps it off R&R's `main`, and the Ignore Command stops every R&R push from starting a build here. Commit statuses and PR comments from this project are off so it stays quiet in R&R's history.

**When this site gets its own repo:** `vercel git disconnect`, connect the new repo, then set Root Directory to `.`, Production Branch to `main`, and clear the Ignore Command.

After any deploy, check the live URL, not the log: the page title is this site's, `noindex` is in the head, `/robots.txt` says `Disallow: /`.

The project sits on a Hobby team. Vercel's Hobby plan is for personal, non-commercial use, so a paying client's live site belongs on Pro or on the client's own account before launch.

## Going live

1. In Vercel: Settings → Environment Variables → `NEXT_PUBLIC_INDEXABLE` = `true`, Production only. Redeploy.
2. Point `absolutegaragedoormn.com` and `www` at the Vercel project (Settings → Domains). It is on Squarespace today.
3. Check the live domain: `noindex` gone, `/robots.txt` open, `/sitemap.xml` listing 11 routes.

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

Last run, 2026-11-30:

- Zero overflow on 11 routes at 7 widths (320 to 1440). Nav present at every width, menu closed and open.
- 589 text styles measured on the glyph pixels, lowest 5.83:1. That includes the headlines and navigation that now sit over photographs.
- Home: 519 words, reading grade 8.7, 7.9 phone screens.
- Reading grade is over the 9.0 standard on three pages: about 10.8, gallery 9.2, openers 9.2. That is the professional wording the client asked for, much of it supplied word for word, so it is left as written.
- Form: written errors, a text and an email link that carry what was typed, and a note that nothing was sent from the page.
- LCP on a throttled phone (slow 4G, 4x CPU, DPR 3, gzip): home 1.6s, worst route 2.3s (about). CLS 0 on every route.

Measured in headless Chromium. Not on a physical iPhone and not in Safari.

## Design record

- **Evidence:** his live site (services, six reviews, owner, 35 job photos), the supplied package.
- **Palette:** logo green measured at `#5ef903`, package charcoal and silver. Green is a fill and a mark, never a glow or a ground.
- **The one angle:** 18°, the wordmark's own lean (measured 17.75°), on photo plates and the primary button only.
- **Motion:** THE TORQUE: a hex nut takes a sixth of a turn and stops, from the knight's wrench. Since the second pass, sections also rise 18px into place once, photographs ease in 3% on hover, and the header tightens after the first scroll. All of it is off under reduced motion.
- **Type:** Mona Sans (wide cut) and Hanken Grotesk.
- **Second pass (same day):** one large lead photograph behind the lean instead of three plates, a written trust statement instead of a strip, four photo tiles in a 7/5 then 5/7 rhythm, a why-choose split carried by named customers, a seven-frame work block, review cards, FAQs and Service schema on every service page, an email field on the form. On a phone the finder's answer stays shut until a choice is tapped.
- **Voice (third pass, 2026-11-29):** rewritten to the client's brief. Professional and direct, the company speaks as "Absolute Garage Door" and "we", headings and buttons in title case. The owner is named on the About page only. Reviews are untouched. One set of calls to action: Request a Free Estimate, Call Today, Schedule Service, Contact Us, Text Us, View Completed Projects.
- **Heroes (fourth pass, 2026-11-30):** the photograph now runs up under the header on every page, and the header is clear until the page moves, so the logo sits on the picture. Home is one image edge to edge with a ground poured in from the left and four facts in a bar along its foot. Inner pages put their own photograph on the right, dissolving into ink toward the words, which sit low under a short green bar on the wordmark's lean. Phones get the picture first, dissolving into the headline.
- **Media spend:** 0 credits. Every image is the company's own photograph or the supplied logo, except the home hero, which the agency supplied. Its composited logo was removed and it was enlarged 2x.

### Ledger row (paste into the kit's `DIVERGENCE_LEDGER.md`)

| 2026-11-28 | Absolute Garage Door LLC (Baxter MN, REAL CLIENT, rebrand, local + noindex) | client-mockup adoption: the mockup's section order on alternating ink and paper, 7/5 splits, with ONE angle, the wordmark's own 18° lean, on photo plates and the primary button | one large photograph of a real job behind the wordmark's lean, type on solid ink beside it and never on picture; a phone gets the photograph whole on top | THE TORQUE: one hex nut per section takes a sixth of a turn clockwise and stops with its witness mark at twelve; hover and the open menu turn the same nut; sections rise 18px once, the header tightens on scroll | Mona Sans wdth 118 mixed case + Hanken Grotesk, no mono | classic top (client's ask), active route marked by a solid nut; phones one 64px row with the nut as the menu control + Call / Text / Quote bar | matte charcoal, flat silver, logo green #5ef903 as fill and mark only, no glow | "What's your door doing?": six symptoms, each answered with his own repair photo and a prefilled text to Alex | Brainerd Lakes MN: client photos only, steel shops, pole barns, snow; zero generated media |

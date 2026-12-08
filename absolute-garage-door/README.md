# Absolute Garage Door LLC · website

Marketing site for **Absolute Garage Door LLC** (Alex Grondin, Baxter MN, Brainerd Lakes Area).
Rebrand build from the green/silver logo package. Replaces the Squarespace site at
absolutegaragedoormn.com.

**Status: built, gated, Vercel-ready, NOT launched. Ships `noindex` until Alex signs off.**

**Repo (since 2026-12-08):** `averymathews18-ai/absolute-garage-door`, branch `main`, the app at the
repo root. It was split out of the R&R Remodel repo with its history. The Vercel project still builds
from the old place (branch `agd-site` of `rr-remodel-and-repair`) until it is re-pointed; see Deploy.

## Run it

```bash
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
| Fonts (Manrope for headings, Inter for body, self-hosted at build by next/font) | `src/app/layout.tsx` |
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
14. **Home hero image.** Supplied by the agency on 2026-11-30, not taken from his gallery. It is not captioned or described as his work and appears nowhere else. Decided 2026-11-30: it stays uncaptioned.
15. **Service area towns.** `/service-area/` lists twelve Brainerd Lakes Area communities (Baxter, Brainerd, Nisswa, Pequot Lakes, Breezy Point, Crosslake, Merrifield, Lake Shore, East Gull Lake, Pillager, Crosby, Deerwood). His site names only "the Brainerd Lakes Area and surrounding communities", so the list is the region's towns, not a list he gave. The page says service is confirmed for each address. He should add or remove towns in `serviceArea.towns.list` in `src/lib/site.ts`. They are not in the structured data. The page also says the area sits "in Crow Wing County and neighboring Cass County": that is where those twelve towns are, so it changes if the list does.
16. **"Baxter & Brainerd" in page titles.** The browser titles of Home, Residential and Repair name Brainerd beside Baxter, and Commercial, Openers and Our Work say "Brainerd Lakes". His site names the Brainerd Lakes Area, not the city of Brainerd by itself. Confirm he takes work in Brainerd.
17. **Facebook page and Google Business Profile links.** Neither is linked from his current site, so neither is in the structured data (`sameAs`). Add the exact URLs to `StructuredData.tsx` once he supplies them.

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
3. Check the live domain: `noindex` gone, `/robots.txt` open, `/sitemap.xml` listing 12 routes.
4. Check the two old Squarespace addresses that have no twin here, `/home` and `/productsservices`: each must answer with a permanent redirect to `/`. They are in `vercel.json`. `/about`, `/contact` and `/gallery` already exist here. If the site launches on Netlify instead, copy the same redirects into a `_redirects` file first; `vercel.json` does nothing there.

Schema is `HomeAndConstructionBusiness` with town and state only. Add a street address only if Alex
wants it public, copied from his Google Business Profile to the character. No Google Business
Profile turned up in search: creating or claiming it matters more than anything on this site.

## Gates (all run against the built `out/`, Chromium)

```bash
python3 -m http.server 4310 --directory out &
node scripts/gate/gate.js            # overflow 320-1440, tap targets, nav, links, form, head, finder
node scripts/gate/contrast.js /tmp/cx && python3 scripts/gate/contrast.py /tmp/cx
node scripts/gate/plain.js           # words, sentences, reading grade, phone screens
node scripts/gate/interact.js        # every interaction: nav, estimate buttons, FAQs, guide, gallery filters and lightbox, phone menu and bar, console
```

Last run, 2026-12-08, after the search pass:

- Zero overflow on 12 routes at 8 widths (320, 375, 390, 414, 768, 1024, 1280, 1440). Nav present at every width, menu closed and open.
- 665 text styles measured on the glyph pixels, lowest 5.44:1. That includes the headlines and navigation that sit over photographs.
- 37 interaction checks pass, with no console or network errors on any route.
- Home: 545 words, reading grade 8.9, 8.1 phone screens.
- The copy gate flags five pages. Four carry one sentence over 25 words each (home, commercial, repair, openers): those are the hero paragraphs the client supplied word for word. About reads at grade 10.8, also client wording. Commercial runs 8.9 phone screens. All left as written.
- Form: written errors, a text and an email link that carry what was typed, and a note that nothing was sent from the page.
- LCP on a throttled phone (slow 4G, 4x CPU, DPR 3, gzip): home 1.6s, worst route 2.1s (contact and repair). CLS 0 on every route. These are the 2026-12-04 figures: the search pass added no images above the fold and LCP was not measured again.
- Search basics on all 12 routes (`out/` parsed): one `<h1>`, no skipped heading levels, a unique title of 35 to 62 characters, a unique description, a self-referencing canonical, Open Graph and Twitter tags, alt and dimensions on every image, no broken internal links. Built once with `NEXT_PUBLIC_INDEXABLE=true`: robots opens, names the sitemap, and the sitemap lists 12 routes.
- The tap-target check in `gate.js` now allows 0.01px: a 40px breadcrumb link measured in the last instant of its arrival animation read 39.99999 and failed at random.

Measured in headless Chromium. Not on a physical iPhone and not in Safari.

## Design record

- **Evidence:** his live site (services, six reviews, owner, 35 job photos), the supplied package.
- **Palette:** logo green measured at `#5ef903`, package charcoal and silver. Green is a fill and a mark, never a glow or a ground.
- **The one angle:** 18°, the wordmark's own lean (measured 17.75°), on photo plates and the primary button only.
- **Motion:** THE TORQUE: a hex nut takes a sixth of a turn and stops, from the knight's wrench. Since the second pass, sections also rise 18px into place once, photographs ease in 3% on hover, and the header tightens after the first scroll. All of it is off under reduced motion.
- **Type:** Manrope for headings, Inter for body. Hero and closing headlines and all buttons are set in capitals by the stylesheet; the stored text stays in ordinary case.
- **Second pass (same day):** one large lead photograph behind the lean instead of three plates, a written trust statement instead of a strip, four photo tiles in a 7/5 then 5/7 rhythm, a why-choose split carried by named customers, a seven-frame work block, review cards, FAQs and Service schema on every service page, an email field on the form. On a phone the finder's answer stays shut until a choice is tapped.
- **Voice (third pass, 2026-11-29):** rewritten to the client's brief. Professional and direct, the company speaks as "Absolute Garage Door" and "we", headings and buttons in title case. The owner is named on the About page only. Reviews are untouched. One set of calls to action: Request a Free Estimate, Call Today, Schedule Service, Contact Us, Text Us, View Completed Projects.
- **Heroes (fourth pass, 2026-11-30):** the photograph now runs up under the header on every page, and the header is clear until the page moves, so the logo sits on the picture. Home is one image edge to edge with a ground poured in from the left and four facts in a bar along its foot. Inner pages put their own photograph on the right, dissolving into ink toward the words, which sit low under a short green bar on the wordmark's lean. Phones get the picture first, dissolving into the headline.
- **Fifth pass (2026-12-03), the client's full redesign brief:** new type system; client headlines and supporting copy on every page; page-specific estimate buttons that open the form with the service selected; a rolling steel feature on Home and Commercial; one featured review with the rest beside it; gallery filters and a keyboard-operable larger view; the family photograph as the About hero; opener levels shown side by side with no specifications invented; home openers and commercial gate operators listed apart.
- **Sixth pass (2026-12-08), search basics:** each page's label line and headline are now one `<h1>`, so the heading says what the page is about; they look as they did. Page titles name Brainerd as well as Baxter. The service area page gained a projects strip, three more questions, the county line and a link to About, and it is now linked from the line above the header, the phone menu, the Home services section and the questions block on every service page. A `WebSite` node sits beside the business in the structured data. Old Squarespace addresses redirect. Our Work and Contact gained a label line.
- **Media spend:** 0 credits. Every image is the company's own photograph or the supplied logo, except the home hero, which the agency supplied. Its composited logo was removed and it was enlarged 2x.

### Ledger row (paste into the kit's `DIVERGENCE_LEDGER.md`)

| 2026-11-28 | Absolute Garage Door LLC (Baxter MN, REAL CLIENT, rebrand, local + noindex) | client-mockup adoption: the mockup's section order on alternating ink and paper, 7/5 splits, with ONE angle, the wordmark's own 18° lean, on photo plates and the primary button | one photograph edge to edge under a clear header, a dark ground poured in from the left for the headline, four facts in a bar along its foot; inner pages put their own photograph on the right, dissolving into ink | THE TORQUE: one hex nut per section takes a sixth of a turn clockwise and stops with its witness mark at twelve; hover and the open menu turn the same nut; sections rise 18px once, the header tightens on scroll | Manrope 800, hero and closing headlines and buttons in capitals, + Inter, no mono | classic top (client's ask), active route marked by a solid nut; phones one 64px row with the nut as the menu control + Call / Text / Free Estimate bar | matte charcoal, flat silver, logo green #5ef903 as fill and mark only, no glow | a six-problem troubleshooting guide, each answered with the company's own repair photo and a Schedule Service button that opens the form filled in | Brainerd Lakes MN: client photos, steel shops, pole barns, snow; one agency-supplied hero image, uncaptioned |

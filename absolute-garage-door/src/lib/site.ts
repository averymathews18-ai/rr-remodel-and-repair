/* ─────────────────────────────────────────────────────────────────────────
   ABSOLUTE GARAGE DOOR LLC · the one content file. Nothing is hardcoded in
   a component. Change a fact here and it changes everywhere.

   ONLY-THEM SHEET (every design decision cites one of these)
   Source for all of it: their own live site, absolutegaragedoormn.com,
   read 2026-11-28, plus the supplied rebrand package.

    1. The mark is a knight holding a WRENCH, not a sword, behind a shield
       whose device is a sectional garage door.
         -> the hex nut that marks headings, links and the menu.
    2. The wordmark leans forward. Measured off the supplied lockup: 17.75°.
         -> the one angle on the site (--lean: 18deg): the edge of the lead
            photograph on each page and the primary button. Nowhere else.
    3. Their line: "absolute service. absolute quality."
    4. Alex Grondin owns it and does the work. Five of six reviews name him.
         -> the CTA says "Text Alex", the hero says who shows up.
    5. The word customers repeat is HONEST: "he didn't try to upsell
       unnecessary services or parts" (Carlos Orel).
    6. Fast: "I called him late yesterday afternoon and he was here first
       thing this morning" (Cheryl Buchholz Shouse).
    7. The work is steel shops, pole barns and plants as much as houses:
       rolling steel (certified), tall dock doors, gate operators.
    8. Their own service words: Lube & Tunes, Annual Maintenance Plan,
       Weather Seals, Full Door Inspections.
    9. Brands they name: Clopay, Hörmann, Garaga, LiftMaster, Chamberlain.
       "quality, American made products".
   10. Palette as found: logo green measured #5ef903 (knight plume, tight
       spread), chrome silver, black outline.

   EVERY PHOTOGRAPH IS ALEX'S OWN, from his site's gallery. None is stock
   and none is generated. Three Facebook-size frames were enlarged 2x with a
   super-resolution model (scripts/upscale-photo.py): same frame, same
   content, more pixels.

   ⟨verify⟩ marks anything Alex has to confirm before noindex comes off.
   The full list is in README.md.
   ───────────────────────────────────────────────────────────────────── */

const PHONE_E164 = "+12188511452";
const PHONE_DISPLAY = "218-851-1452";

export const sms = (body: string) => `sms:${PHONE_E164}?&body=${encodeURIComponent(body)}`;

export type Photo = { base: string; alt: string; caption?: string };
export type Quote = { text: string; by: string; source: string };
export type Qa = { q: string; a: string };

/* Verbatim from the Client Reviews block on their own home page, with the
   source each one carries there. Spelling and punctuation are the
   customers'. Carlos Orel's is two consecutive sentences from a longer
   review; the rest are complete. No star rating is shown anywhere, because
   none of these carries one.
   ⟨verify⟩ Alex's OK to carry them over (Avery: carry, flag). */
const R = {
  jacki: {
    text: "My new garage door looks fantastic! Alex installed a quality product quickly, did excellent work, and offered competitive pricing!",
    by: "Jacki Morgel",
    source: "Customer review",
  },
  carlos: {
    text: "What really stood out was his honesty; he didn’t try to upsell unnecessary services or parts, which is rare these days. Instead, he focused on exactly what needed to be fixed and kept the pricing very reasonable.",
    by: "Carlos Orel",
    source: "Customer review",
  },
  teresa: {
    text: "Have Alex out from Absolute Garage Door! So amazing!!! Was surprised at how quiet and under budget and expertise he provided! 10/10!!! Absolute Garage Door THANK YOU",
    by: "Teresa Anderson",
    source: "Nextdoor review",
  },
  danielle: {
    text: "Alex at Absolute Garage Door helped us figure out exactly what kind of garage door and opener to get that fit our needs and our budget. He was efficient, thorough, knowledgable, and very friendly. Hands down would recommend Absolute Garage Door to anyone!",
    by: "Danielle Henagin",
    source: "Nextdoor review",
  },
  michael: {
    text: "Amazing company and people to work with. Best in Brainard area for sure!",
    by: "Michael Ingram",
    source: "Nextdoor review",
  },
  cheryl: {
    text: "Alex is ‘absolute’-ly amazing! It didn’t take him long to fix up the horrible screech when closing my garage door! I called him late yesterday afternoon and he was here first thing this morning! Very professional, knowledgeable and a wonderful person! I highly recommend Alex at Absolute Garage Door LLC.",
    by: "Cheryl Buchholz Shouse",
    source: "Facebook review",
  },
} satisfies Record<string, Quote>;

export const site = {
  name: "Absolute Garage Door LLC",
  shortName: "Absolute Garage Door",
  /* ⟨verify⟩ registered entity. Their site writes it both with and without
     the comma. The legal pages need the exact name on the state filing. */
  legalEntity: "Absolute Garage Door LLC",
  owner: "Alex Grondin",
  ownerFirst: "Alex",
  tagline: "Absolute service. Absolute quality.",
  url: "https://www.absolutegaragedoormn.com",
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: `tel:${PHONE_E164}`,
  phoneE164: PHONE_E164,
  /* ⟨verify⟩ that this number takes texts. Avery approved building the
     Text button; Alex confirms before launch. */
  textEnabled: true,
  email: "aggds2025@gmail.com",
  town: "Baxter, MN",
  area: "Brainerd Lakes Area",
  areaLong: "the Brainerd Lakes Area and surrounding communities",
  state: "Minnesota",
  /* ⟨verify⟩ hours. Not on their site. Left out of the page and the schema
     until Alex gives them. */
  hours: null as string | null,
  description:
    "Garage door installation, repair and maintenance in Baxter and the Brainerd Lakes Area. Owner-operated by Alex Grondin. Fully insured. Free quotes.",
  legal: { lastUpdated: "November 28, 2026", state: "Minnesota" },

  nav: [
    { label: "Residential", href: "/residential/" },
    { label: "Commercial", href: "/commercial/" },
    { label: "Repairs", href: "/repair/" },
    { label: "Openers", href: "/openers/" },
    { label: "Our work", href: "/gallery/" },
    { label: "About", href: "/about/" },
  ],

  /* the slim line above the header on desktop. Every word is on their site. */
  topline: { left: "Baxter, MN · Serving the Brainerd Lakes Area", right: ["Fully insured", "Free quotes"] },

  cta: {
    quote: "Get a free quote",
    quoteHref: "/contact/",
    call: `Call ${PHONE_DISPLAY}`,
    text: "Text Alex",
    textBody: "Hi Alex, I'd like a quote on a garage door.",
  },

  brands: {
    doors: ["Clopay", "Hörmann", "Garaga"],
    openers: ["LiftMaster", "Chamberlain"],
  },

  hero: {
    eyebrow: "Garage doors · Baxter & the Brainerd Lakes Area",
    headline: "Garage door service you can",
    headlineAccent: "count on.",
    body: "New doors, repairs and tune-ups for homes and businesses. Alex Grondin owns the company and does the work himself.",
    photo: {
      base: "shop-carriage-doors-2x",
      alt: "Two woodgrain carriage-style garage doors on a navy steel garage, installed by Absolute Garage Door",
      caption: "Carriage-style doors, installed by Alex",
    },
    quote: {
      text: "I called him late yesterday afternoon and he was here first thing this morning!",
      by: R.cheryl.by,
      source: R.cheryl.source,
    },
  },

  /* CREDIBILITY. Four facts, each one stated on their own site, set as
     type. No icons, no invented numbers. */
  trust: {
    label: "Owner-operated in Baxter, Minnesota",
    statement: "You call Alex. Alex shows up.",
    body: "Absolute Garage Door is owned and run by Alex Grondin. He does the work himself. Ask him about the warranty on your job.",
    facts: [
      { title: "Fully insured", text: "On every job, at a home or a business." },
      { title: "Free quotes", text: "Ask and Alex will price it." },
      { title: "American-made products", text: "Quality doors and parts, made in America." },
      { title: "Certified for rolling steel", text: "The doors that coil up above the opening." },
    ],
    brandsLabel: "Doors and openers we install",
  },

  services: {
    headline: "What do you need done?",
    lede: "Four kinds of work. Pick the one that sounds like your door.",
    items: [
      {
        slug: "residential",
        href: "/residential/",
        title: "Residential doors",
        line: "A new garage door for your home, picked to fit the house and the budget.",
        photo: { base: "garage-two-white-doors", alt: "Two new white raised-panel garage doors on a grey garage" },
      },
      {
        slug: "repair",
        href: "/repair/",
        title: "Repairs and tune-ups",
        line: "Broken springs, slipped cables, doors off the track, loud doors.",
        photo: { base: "spring-after", alt: "A new spring installed above a garage door" },
      },
      {
        slug: "commercial",
        href: "/commercial/",
        title: "Commercial doors",
        line: "Overhead and rolling steel doors for shops, farms and plants. Gate openers too.",
        photo: { base: "commercial-white-door-snow", alt: "A large white commercial overhead door on a navy steel building" },
      },
      {
        slug: "openers",
        href: "/openers/",
        title: "Openers",
        line: "Quiet LiftMaster openers you can run from your phone. Repaired or replaced.",
        photo: { base: "garage-interior-door-and-opener", alt: "Inside a garage: a white door with its opener and light overhead" },
      },
    ],
  },

  /* WHY CHOOSE. Not claims any door company could make: each reason is
     either on their site or in a named customer's own words. */
  why: {
    headline: "Why choose Absolute Garage Door?",
    lede: "Ask the people who already did.",
    photo: { base: "woodgrain-door-steel-building", alt: "A new woodgrain overhead door with a row of windows on a blue steel building" },
    reasons: [
      {
        title: "The owner does the work",
        text: "Alex answers the phone, quotes the job and shows up himself.",
      },
      {
        title: "He fixes what needs fixing",
        text: "And only that.",
        quote: { text: "…he didn’t try to upsell unnecessary services or parts, which is rare these days.", by: R.carlos.by },
      },
      {
        title: "He shows up",
        text: "Here is one customer's morning.",
        quote: { text: "I called him late yesterday afternoon and he was here first thing this morning!", by: R.cheryl.by },
      },
      {
        title: "He helps you choose",
        text: "The door and opener that fit the house and the budget.",
        quote: { text: "…helped us figure out exactly what kind of garage door and opener to get that fit our needs and our budget.", by: R.danielle.by },
      },
    ],
    link: { label: "More about Alex", href: "/about/" },
  },

  /* THE ONE THING ONLY THEY CAN SHOW.
     Six symptoms in the words a customer uses, each answered with one plain
     sentence and, where one exists, a photograph of Alex's own repair.
     ⟨verify⟩ every answer with Alex. They are the usual causes, written as
     a best guess, and the visible note under the tool says so. */
  finder: {
    headline: "What's your door doing?",
    lede: "Pick what you're seeing. You get a plain answer and a fast way to reach Alex.",
    note: "A best guess from the usual causes. Alex confirms it when he sees the door.",
    items: [
      {
        id: "wont-open",
        label: "It won't open",
        answer: "That's usually a broken spring.",
        detail: "The spring does the lifting. When one breaks, often with a loud bang, the opener can't raise the door. Leave it shut and don't force it.",
        fix: "Spring replacement",
        text: "Hi Alex, my garage door won't open. I think it's the spring. Can you take a look?",
        photo: { base: "spring-after", alt: "A new garage door spring Alex installed" },
        caption: "A new spring, fitted by Alex.",
      },
      {
        id: "crooked",
        label: "It's crooked or off the track",
        answer: "A cable has slipped or a roller is out.",
        detail: "Stop using it. A door hanging crooked can drop.",
        fix: "Door repair",
        text: "Hi Alex, my garage door is crooked or off the track. Can you come look at it?",
        photo: { base: "door-off-track", alt: "A garage door hanging crooked inside a garage before repair" },
        caption: "A door off its track. One of Alex's repair calls.",
      },
      {
        id: "loud",
        label: "It's loud",
        answer: "It needs a lube and tune.",
        detail: "Grinding, popping or a screech means dry rollers and hinges, or a part wearing out. A lube and tune usually quiets it.",
        fix: "Lube and tune",
        text: "Hi Alex, my garage door is really loud. Can I book a lube and tune?",
        quote: {
          text: "It didn’t take him long to fix up the horrible screech when closing my garage door!",
          by: R.cheryl.by,
          source: R.cheryl.source,
        },
      },
      {
        id: "opener",
        label: "The opener does nothing",
        answer: "Start with the remote battery.",
        detail: "If a fresh battery doesn't help, or the motor hums and the door stays put, the opener needs repair or replacing.",
        fix: "Opener repair or replacement",
        text: "Hi Alex, my garage door opener isn't working. Can you take a look?",
        photo: { base: "garage-interior-door-and-opener", alt: "A garage door opener with its light on above a white door" },
        caption: "The opener sits overhead and pulls the door along its rail.",
      },
      {
        id: "wont-close",
        label: "It won't close",
        answer: "Check the two small sensors by the floor.",
        detail: "They watch the opening. If something blocks one or it gets bumped, the door goes back up. Clear the path and wipe the lenses. Still doing it? Call.",
        fix: "Full door inspection",
        text: "Hi Alex, my garage door won't close. It keeps going back up. Can you help?",
        diagram: "sensors",
        caption: "Two sensors, a few inches off the floor, one each side.",
      },
      {
        id: "draft",
        label: "Cold air or daylight around it",
        answer: "The weather seal is worn.",
        detail: "The seal along the sides and bottom keeps out wind, water and mice. Alex replaces worn seal.",
        fix: "Weather seals",
        text: "Hi Alex, I've got a draft around my garage door. Can you quote new weather seal?",
        photo: { base: "weather-seal-corner", alt: "New brown weather seal fitted around the corner of a garage door" },
        caption: "New weather seal on a door frame.",
      },
    ],
  },

  /* ⟨verify⟩ "Alex's own jobs": true of every frame taken from his gallery. */
  work: {
    headline: "Recent work",
    lede: "Alex's own jobs around the Brainerd Lakes Area. No stock photos.",
    link: { label: "See all our work", href: "/gallery/" },
    /* order is the layout: a tall lead, a wide one, then five more */
    tiles: [
      { base: "rolling-steel-door-brick", variant: "p", alt: "A dark rolling steel door in a brick loading bay", caption: "Rolling steel" },
      { base: "pole-barn-three-doors-2x", variant: "c43", alt: "Three dark overhead doors on a red pole barn", caption: "Pole barn, three doors" },
      { base: "walnut-door-brick-2x", variant: "c43", alt: "A walnut woodgrain garage door with a row of windows on a brick house", caption: "Woodgrain with glass" },
      { base: "shop-two-dark-doors", variant: "c43", alt: "Two dark overhead doors with windows on a brown steel shop", caption: "Shop doors" },
      { base: "shop-wide-white-door", variant: "c43", alt: "A wide white overhead door on a white steel shop", caption: "Wide shop door" },
      { base: "gate-operator", variant: "c43", alt: "A LiftMaster gate operator at a chain-link gate", caption: "Gate opener" },
      { base: "brown-raised-panel-door", variant: "c43", alt: "A brown raised-panel double garage door", caption: "Raised-panel door" },
    ],
  },

  reviews: {
    headline: "What customers say",
    lede: "Their words, as they wrote them.",
    list: [R.carlos, R.cheryl, R.jacki, R.danielle, R.teresa, R.michael],
  },

  closing: {
    headline: "Ready to get started?",
    body: "Tell Alex about your door. The quote is free.",
    photo: { base: "view-out-open-shop-door", alt: "Looking out through an open overhead door at snow-covered fields" },
  },

  /* ───────────────────────── inner pages ───────────────────────── */

  residential: {
    title: "Residential garage doors",
    metaTitle: "Residential Garage Doors in Baxter & Brainerd Lakes",
    metaDescription:
      "New garage doors for homes around Baxter and the Brainerd Lakes Area. Clopay, Hörmann and Garaga, installed by owner Alex Grondin. Free quotes.",
    lede: "Alex helps you pick a door that fits your home and your budget. Then he installs it himself.",
    plate: { base: "garage-two-white-doors", alt: "Two new white garage doors on a grey garage with a cedar shake gable" },
    styles: {
      heading: "Doors Alex has installed",
      lede: "Three looks, all from his own jobs.",
      items: [
        { base: "shop-carriage-doors-2x", alt: "Two woodgrain carriage-style doors on a navy steel garage", caption: "Carriage-style, woodgrain steel" },
        { base: "walnut-door-brick-2x", alt: "A walnut woodgrain door with a row of windows on a brick house", caption: "Woodgrain with a row of glass" },
        { base: "almond-raised-panel-door", alt: "An almond raised-panel double garage door", caption: "Raised panel, double wide" },
      ],
    },
    included: {
      heading: "What we do for homes",
      items: [
        "New door installation",
        "Door repairs",
        "Spring replacements",
        "Opener replacements",
        "Lube and tunes",
        "Annual maintenance plan",
        "Weather seals",
        "Full door inspections",
      ],
    },
    brands: {
      heading: "Doors we install",
      body: "We work closest with Clopay, Hörmann and Garaga. Don't see the one you want? Ask.",
    },
    know: {
      heading: "Good to know before you pick",
      items: [
        { term: "Insulated doors", text: "An insulated door keeps an attached garage warmer in winter and runs quieter." },
        { term: "Windows", text: "A row of glass brings in daylight. You choose how much of the garage people can see." },
        { term: "Woodgrain steel", text: "It looks like wood from the street and cleans up like steel." },
      ],
    },
    /* ⟨verify⟩ the steps with Alex */
    steps: {
      heading: "How it works",
      items: [
        { title: "Reach out", text: "Call, text or send the form." },
        { title: "Free quote", text: "Alex looks at the opening and prices the door." },
        { title: "Install", text: "He installs it and tests it with you." },
      ],
    },
    quote: R.jacki,
    faq: [
      { q: "Is the quote free?", a: "Yes. Call, text or send the form and Alex will price it." },
      { q: "Which door brands do you install?", a: "Clopay, Hörmann and Garaga are the ones we work with most. If you want another, ask." },
      { q: "Can you fix my door instead of replacing it?", a: "Often, yes. Alex repairs doors too, and he will tell you which makes sense." },
      { q: "Are you insured?", a: "Yes. Absolute Garage Door is fully insured." },
      { q: "What area do you cover?", a: "The Brainerd Lakes Area and surrounding communities. Not sure about your town? Ask." },
    ],
  },

  commercial: {
    title: "Commercial garage doors",
    metaTitle: "Commercial & Rolling Steel Doors, Brainerd Lakes Area",
    metaDescription:
      "Overhead doors, rolling steel doors and gate openers for shops, farms and plants around Baxter and Brainerd. Certified for rolling steel. Fully insured.",
    lede: "Overhead doors, rolling steel and gate openers for shops, farms and plants. When a door is down, work stops. Alex gets it moving again.",
    plate: { base: "commercial-white-door-snow", alt: "A large white commercial overhead door with a row of windows" },
    work: {
      heading: "The doors we work on",
      items: [
        {
          title: "Overhead sectional doors",
          text: "Shop and pole barn doors, new or repaired, in the size and color the building needs.",
          photo: { base: "pole-barn-three-doors-2x", alt: "Three dark overhead doors on a red pole barn" },
        },
        {
          title: "Rolling steel doors",
          text: "Alex is certified for rolling steel doors, the kind that coil up above the opening.",
          photo: { base: "rolling-steel-door-brick", alt: "A dark rolling steel door in a brick loading bay" },
        },
        {
          title: "Gate openers",
          text: "Gate operators installed and serviced, with the safety systems that go with them.",
          photo: { base: "gate-operator", alt: "A LiftMaster gate operator mounted at a chain-link gate" },
        },
      ],
    },
    included: {
      heading: "Everything we do for businesses",
      items: [
        "Overhead sectional doors",
        "Rolling steel doors",
        "Gate openers",
        "Safety systems",
        "Spring replacements",
        "Opener replacements",
        "Lube and tunes",
        "Annual maintenance plan",
        "Weather seals",
        "Full door inspections",
      ],
    },
    plan: {
      heading: "Keep them running",
      body: "An annual maintenance plan is a yearly visit for the doors you depend on. Ask Alex what it covers for your building.",
      photo: { base: "tall-industrial-door", alt: "A tall sectional dock door inside a steel plant" },
    },
    safety: {
      term: "Safety systems",
      text: "Sensors and edges that stop a door or gate before it closes on a person or a truck.",
    },
    /* ⟨verify⟩ the steps with Alex */
    steps: {
      heading: "How it works",
      items: [
        { title: "Tell us", text: "Call or text with what the door is doing." },
        { title: "Quote", text: "Alex comes out, finds the cause and prices the fix." },
        { title: "Back to work", text: "He does the job and checks the door with you." },
      ],
    },
    faq: [
      { q: "Do you work on rolling steel doors?", a: "Yes. Alex is certified for rolling steel doors." },
      { q: "Can you service our gate opener?", a: "Yes. Gate openers are part of our commercial work." },
      { q: "Do you offer a maintenance plan?", a: "Yes, an annual maintenance plan. Ask Alex what it covers for your doors." },
      { q: "Are you insured?", a: "Yes. Absolute Garage Door is fully insured." },
    ],
  },

  repair: {
    title: "Garage door repair and maintenance",
    metaTitle: "Garage Door Repair & Spring Replacement, Baxter MN",
    metaDescription:
      "Broken spring, door off the track, loud door or dead opener? Alex Grondin repairs garage doors across the Brainerd Lakes Area. Honest pricing, free quotes.",
    lede: "Most door problems come down to a few parts. Tell Alex what it's doing and he'll tell you straight what it needs.",
    plate: { base: "door-off-track", alt: "A garage door hanging off its track, before Alex repaired it" },
    included: {
      heading: "What we fix and maintain",
      items: [
        "Spring replacements",
        "Cables, rollers and tracks",
        "Opener repairs",
        "Lube and tunes",
        "Weather seals",
        "Full door inspections",
        "Annual maintenance plan",
      ],
    },
    pair: {
      heading: "A spring, before and after",
      before: { base: "spring-before", alt: "A broken garage door spring with a gap in the coil", label: "Before", caption: "Broken. You can see the gap in the coil." },
      after: { base: "spring-after", alt: "The new garage door spring after replacement", label: "After", caption: "New spring on, door back in service." },
    },
    safety: {
      heading: "Please don't adjust springs or cables yourself",
      body: "They hold the full weight of the door and they are under heavy tension. Leave the door where it is and call.",
    },
    tune: {
      heading: "Tune-ups and weather seal",
      body: "A lube and tune is routine care: the moving parts get lubricated and adjusted so the door runs smoother and quieter. Worn weather seal gets replaced, like the corner shown here.",
      photo: { base: "weather-seal-corner", alt: "New weather seal fitted around the corner of a garage door" },
    },
    faq: [
      { q: "Can I use the door with a broken spring?", a: "No. Leave it closed. The opener is not built to lift the full weight of the door on its own." },
      { q: "My door is loud. Does it need replacing?", a: "Usually not. A loud door mostly needs a lube and tune." },
      { q: "How often should a door be serviced?", a: "Once a year is a good rule for a door you use every day. That is what the annual maintenance plan covers." },
      { q: "Do you replace weather seal?", a: "Yes, along the sides and the bottom." },
      { q: "Is the quote free?", a: "Yes. Call, text or send the form and Alex will quote it." },
    ],
    quotes: [R.carlos, R.cheryl],
  },

  openers: {
    title: "Garage door openers",
    metaTitle: "Garage Door Openers & LiftMaster Installs, Baxter MN",
    metaDescription:
      "LiftMaster garage door openers installed, repaired and replaced around Baxter and the Brainerd Lakes Area. Quiet, safe, and you can run them from your phone.",
    lede: "A good opener is quiet and safe. Most new ones also work from your phone. Alex installs LiftMaster and tells you which one fits your door.",
    plate: { base: "garage-interior-door-and-opener", alt: "A garage door opener with its light on, above a white door" },
    included: {
      heading: "What we do with openers",
      items: ["New opener installation", "Opener replacements", "Opener repairs", "Gate openers for businesses"],
    },
    know: {
      heading: "What a new LiftMaster gives you",
      items: [
        { term: "Phone control", text: "Open, close and check the door from anywhere with the myQ app." },
        { term: "Quiet motor", text: "A strong motor that runs quiet." },
        { term: "Auto reverse", text: "The door goes back up if something is in the way." },
      ],
    },
    tiers: {
      heading: "Three levels to choose from",
      body: "LiftMaster openers come in Standard, Premium and Premium Plus. Alex walks you through what each one adds, so you pay for what you'll use.",
      names: ["Standard", "Premium", "Premium Plus"],
    },
    /* ⟨verify⟩ the steps with Alex */
    steps: {
      heading: "How it works",
      items: [
        { title: "Tell us", text: "What you have now and what it's doing." },
        { title: "Quote", text: "A repair or a replacement, whichever makes sense." },
        { title: "Install", text: "He fits it, sets up your remotes and shows you the app." },
      ],
    },
    quotes: [R.danielle, R.teresa],
    /* same claim as the commercial page, in the same words */
    gate: {
      heading: "Gate openers too",
      body: "Alex installs and services gate operators for businesses, with the safety systems that go with them.",
      link: "See commercial work",
      photo: { base: "gate-operator-post", alt: "A LiftMaster gate operator on a post beside a chain-link gate" },
    },
    faq: [
      { q: "Which openers do you install?", a: "LiftMaster. We also work with Chamberlain." },
      { q: "Can I open the door from my phone?", a: "Yes, with a LiftMaster opener and the myQ app." },
      { q: "Do you repair openers or only replace them?", a: "Both. Alex will tell you which makes sense." },
      { q: "Do you work on gate openers?", a: "Yes, for businesses. See the commercial page." },
    ],
  },

  about: {
    title: "About Absolute Garage Door",
    metaTitle: "About Alex Grondin & Absolute Garage Door LLC",
    metaDescription:
      "Absolute Garage Door LLC is owned and operated by Alex Grondin in Baxter, Minnesota. American-made doors, honest pricing, fully insured.",
    lede: "Owned and operated by Alex Grondin in Baxter, Minnesota.",
    plate: { base: "shop-two-dark-doors", alt: "A steel shop building with two dark overhead doors, installed by Absolute Garage Door" },
    /* Their own About page, cut to plain words. Nothing added. */
    body: [
      "Your garage door is one of the first lines keeping your family and your belongings safe. So we use quality, American-made products that stand up to whatever life throws at them.",
      "We install, repair and maintain doors for homes and businesses. Every job gets the same attention to detail, at a fair price.",
      "We stand behind the work with warranties, because we want customers for life.",
    ],
    /* ⟨verify⟩ Alex's OK to reuse this photograph. It is on his current
       About page with this caption, word for word. */
    photo: { base: "alex-grondin-family", alt: "Alex Grondin with his wife and son on his shoulders, outdoors in the fall" },
    photoCaption: "Alex Grondin, owner of Absolute Garage Door, with his family.",
    commitments: {
      heading: "What you can hold us to",
      items: [
        { term: "A free quote", text: "Call, text or send the form and Alex will price it." },
        { term: "Fully insured", text: "On every job, home or business." },
        { term: "American-made products", text: "Built to stand up to whatever life throws at them." },
        { term: "Warranties", text: "Ask Alex what covers your job." },
        { term: "Honest pricing", text: "We fix what needs fixing." },
      ],
    },
  },

  gallery: {
    title: "Our work",
    metaTitle: "Garage Door Work Around Baxter & Brainerd Lakes",
    metaDescription:
      "Real jobs by Absolute Garage Door LLC: new residential doors, shop and pole barn doors, rolling steel and gate openers around the Brainerd Lakes Area.",
    lede: "Homes, shops and plants around the Brainerd Lakes Area. These are Alex's own jobs.",
    photos: [
      { base: "shop-carriage-doors", alt: "Two woodgrain carriage-style doors on a navy steel garage", caption: "Carriage-style doors" },
      { base: "garage-two-white-doors-tall", alt: "Two white raised-panel doors on a grey garage, Baxter", caption: "New doors, Baxter" },
      { base: "pole-barn-three-doors", alt: "Three dark overhead doors on a red pole barn", caption: "Pole barn, three doors" },
      { base: "walnut-door-brick", alt: "A walnut woodgrain door with windows on a brick house", caption: "Woodgrain with glass" },
      { base: "rolling-steel-door-brick", alt: "A dark rolling steel door in a brick loading bay", caption: "Rolling steel" },
      { base: "commercial-white-door-snow", alt: "A large white overhead door on a navy steel building", caption: "Commercial overhead door" },
      { base: "woodgrain-door-steel-building", alt: "A woodgrain overhead door on a blue steel building", caption: "Woodgrain on steel" },
      { base: "shop-two-dark-doors", alt: "Two dark overhead doors with windows on a brown steel shop", caption: "Shop doors" },
      { base: "tall-industrial-door", alt: "A very tall sectional door inside a steel plant", caption: "Tall dock door" },
      { base: "garage-two-white-doors", alt: "Two white raised-panel doors on a grey garage", caption: "Raised-panel doors" },
      { base: "shop-wide-white-door", alt: "A wide white overhead door on a white steel shop", caption: "Wide shop door" },
      { base: "rolling-steel-door-bollards", alt: "A rolling steel door with yellow safety bollards", caption: "Rolling steel, dock" },
      { base: "almond-raised-panel-door", alt: "An almond raised-panel double garage door", caption: "Double door" },
      { base: "gate-operator", alt: "A LiftMaster gate operator at a chain-link gate", caption: "Gate opener" },
      { base: "commercial-door-four-windows", alt: "A white commercial door with four windows", caption: "Commercial door" },
      { base: "brown-raised-panel-door", alt: "A brown raised-panel double garage door", caption: "Raised-panel door" },
      { base: "rolling-steel-door-plant", alt: "A rolling steel door inside an industrial plant", caption: "Rolling steel, plant" },
      { base: "commercial-dock-door", alt: "A white dock door on a navy steel building", caption: "Dock door" },
      { base: "shop-grey-door", alt: "A grey overhead door with a row of small windows", caption: "Grey shop door" },
      { base: "rolling-shutter", alt: "A rolling shutter on a small steel building", caption: "Rolling shutter" },
      { base: "garage-interior-door-and-opener", alt: "A white garage door and opener seen from inside", caption: "Door and opener" },
    ],
  },

  contact: {
    title: "Request a free quote",
    metaTitle: "Contact Absolute Garage Door LLC · Free Quotes",
    metaDescription:
      "Request a free garage door quote in Baxter and the Brainerd Lakes Area. Call or text Alex at 218-851-1452 or send the form.",
    lede: "Tell us what you need. Alex will call or text you back.",
    areaNote: "We serve the Brainerd Lakes Area and surrounding communities. Not sure we cover your town? Ask.",
    /* How the form delivers. The site is a static export on Vercel, so
       there is no server to post to.
         "compose"   writes the request into the visitor's own text or email
                     app. Nothing to configure, nothing to rot. The default.
         "endpoint"  POSTs JSON to formEndpoint: a CRM webhook or a form
                     service. Set both and the form becomes a normal one,
                     with the TCPA consent line.
         "netlify"   Netlify Forms, if the site ever moves there.
       In every mode it never claims a request was sent when it was not. */
    formMode: "compose" as "compose" | "endpoint" | "netlify",
    formEndpoint: "",
    formName: "quote",
    services: [
      "New residential door",
      "Repair",
      "Opener",
      "Commercial door",
      "Maintenance plan",
      "Something else",
    ],
    /* ?need=<finder id> preselects the service and seeds the message */
    needs: {
      "wont-open": { service: "Repair", message: "My garage door won't open. I think it's the spring." },
      crooked: { service: "Repair", message: "My garage door is crooked or off the track." },
      loud: { service: "Repair", message: "My garage door is loud. I'd like a lube and tune." },
      opener: { service: "Opener", message: "My garage door opener isn't working." },
      "wont-close": { service: "Repair", message: "My garage door won't close. It keeps going back up." },
      draft: { service: "Repair", message: "I have a draft around my garage door. I'd like new weather seal." },
    } as Record<string, { service: string; message: string }>,
    next: {
      heading: "What happens next",
      items: [
        { title: "Alex reads it", text: "Your request goes straight to him." },
        { title: "He gets in touch", text: "A call or a text to ask a couple of questions." },
        { title: "You get a quote", text: "Free, before any work." },
      ],
    },
  },
} as const;

export type Site = typeof site;

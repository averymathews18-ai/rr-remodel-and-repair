/* ─────────────────────────────────────────────────────────────────────────
   ABSOLUTE GARAGE DOOR LLC · the one content file. Nothing is hardcoded in
   a component. Change a fact here and it changes everywhere.

   VOICE (set by the client brief of 2026-11-29)
   Professional, confident, straightforward. The company speaks as
   "Absolute Garage Door" and "we". Headings and calls to action are in
   title case. No slogans, no wordplay, no exclamation marks.

   The owner's personal involvement is the differentiator, so he is named
   where the client's copy names him (About, and once on Residential) and
   not repeated beyond that. Customer reviews are quoted exactly as
   written, names included, wherever they appear.

   Display headlines and buttons are set in capitals by the stylesheet.
   The strings here stay in ordinary case.

   WHAT IS VERIFIED (source: their own live site, absolutegaragedoormn.com,
   read 2026-11-28, plus the supplied rebrand package)
    1. Owner-operated by Alex Grondin, Baxter MN, serving the Brainerd
       Lakes Area and surrounding communities.
    2. Fully insured. Free quotes. Warranties are offered; no terms are
       published, so none are stated here.
    3. Certified for rolling steel doors. No certifying body is named.
    4. Their service list: installation, repairs, spring and opener
       replacement, Lube & Tunes, Annual Maintenance Plan, Weather Seals,
       Full Door Inspections, gate operators, safety systems.
    5. Brands they name: Clopay, Hörmann, Garaga, LiftMaster, Chamberlain.
       Their site says "quality, American made products". Garaga is made in
       Canada, so the claim is carried only as "American-made options".
    6. Six customer reviews, with the source each one carries.

   Nothing else is claimed: no years in business, no response times, no
   guarantees, no ratings.

   EVERY PHOTOGRAPH BUT ONE IS THE COMPANY'S OWN, from its site's gallery.
   The exception is the home hero, an image supplied by the agency; see the
   note on it below. Nothing in the gallery or the project sections is stock
   or generated. Three Facebook-size frames were enlarged 2x
   with a super-resolution model (scripts/upscale-photo.py): same frame,
   same content, more pixels.

   ⟨verify⟩ marks anything the owner has to confirm before noindex comes
   off. The full list is in README.md.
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
  /* named on the About page and in structured data, nowhere else */
  owner: "Alex Grondin",
  descriptor: "Garage Door Installation, Repair & Maintenance",
  serviceLine: "Serving Baxter, the Brainerd Lakes Area, and surrounding communities.",
  url: "https://www.absolutegaragedoormn.com",
  phoneDisplay: PHONE_DISPLAY,
  phoneHref: `tel:${PHONE_E164}`,
  phoneE164: PHONE_E164,
  /* ⟨verify⟩ that this number takes texts before launch. */
  textEnabled: true,
  email: "aggds2025@gmail.com",
  town: "Baxter, MN",
  area: "Brainerd Lakes Area",
  areaLong: "the Brainerd Lakes Area and surrounding communities",
  state: "Minnesota",
  /* ⟨verify⟩ hours. Not on their site. Left out of the page and the schema
     until confirmed. */
  hours: null as string | null,
  description:
    "Garage door installation, repair, and maintenance for homes and businesses in Baxter, Minnesota, and the Brainerd Lakes Area. Fully insured. Free estimates.",
  legal: { lastUpdated: "November 29, 2026", state: "Minnesota" },

  nav: [
    { label: "Residential", href: "/residential/" },
    { label: "Commercial", href: "/commercial/" },
    { label: "Repair", href: "/repair/" },
    { label: "Openers", href: "/openers/" },
    { label: "Our Work", href: "/gallery/" },
    { label: "About", href: "/about/" },
  ],
  /* The phone menu lists these after the six above. The desktop bar has no
     room for a seventh link at 1152px, so there the slim line above the
     header is the link to the service area instead. */
  navMore: [{ label: "Service Area", href: "/service-area/" }],

  /* the slim line above the header on desktop; the left part links to the
     service area page */
  topline: { left: "Baxter, MN · Serving the Brainerd Lakes Area", leftHref: "/service-area/", right: ["Fully Insured", "Free Estimates"] },

  /* one sentence and one link to the service area page, used under the
     services on Home and beside the questions on each service page */
  areaLine: "Serving Baxter and the Brainerd Lakes Area.",
  areaLink: { label: "View Our Service Area", href: "/service-area/" },

  /* ONE SET OF CALLS TO ACTION for the whole site */
  cta: {
    quote: "Request a Free Estimate",
    quoteShort: "Free Estimate",
    quoteHref: "/contact/",
    /* page-specific wording of the same action; each opens the form with
       its service already selected */
    commercial: { label: "Request a Commercial Estimate", href: "/contact/?need=commercial" },
    service: { label: "Request Service", href: "/contact/?need=service" },
    opener: { label: "Request an Opener Estimate", href: "/contact/?need=opener-estimate" },
    openerShort: { label: "Request an Estimate", href: "/contact/?need=opener-estimate" },
    maintenance: { label: "Discuss Maintenance Options", href: "/contact/?need=maintenance" },
    email: "Email Us",
    call: `Call ${PHONE_DISPLAY}`,
    callLabel: "Call Today",
    text: "Text Us",
    textBody: "Hello, I would like to request a free estimate for a garage door.",
    contact: "Contact Us",
    schedule: "Schedule Service",
    services: "Explore Our Services",
    projects: "View Completed Projects",
  },

  brands: {
    doors: ["Clopay", "Hörmann", "Garaga"],
    openers: ["LiftMaster", "Chamberlain"],
  },

  hero: {
    eyebrow: "Baxter, Minnesota · Brainerd Lakes Area",
    headline: "Garage Doors Done Right.",
    headlineAccent: "Service You Can Count On.",
    body: "From a new garage door that transforms your home to a repair that gets your business back to work, Absolute Garage Door provides dependable solutions, quality workmanship, and straightforward service throughout the Brainerd Lakes Area.",
    /* SUPPLIED IMAGE (Avery, 2026-11-30), not one of the company's job
       photographs. It is not captioned or described as their work, and it
       appears nowhere but here. The logo that was composited onto it was
       removed (scripts/remove-hero-logo.py); the site's own logo sits over
       the picture in the header instead.
       DECIDED (Avery, 2026-11-30): it stays uncaptioned. Do not add one. */
    photo: {
      base: "hero-woodgrain-door",
      alt: "A woodgrain garage door with a row of windows on a brick home",
    },
    /* four of the five trust facts sit along the foot of the picture; the
       fifth, rolling steel, gets its own feature in the section below */
    facts: [
      { title: "Locally Owned and Operated", text: "Direct, personal service." },
      { title: "Fully Insured", text: "Residential and commercial coverage." },
      { title: "Free Estimates", text: "Clear and without obligation." },
      { title: "Quality Products", text: "Established brands, with American-made options." },
    ],
  },

  /* CREDIBILITY. The statement, and the one fact that sets the company
     apart for commercial customers. No certifying body is named, because
     their site names none. */
  trust: {
    label: "Locally Owned and Operated",
    statement: "Personalized Service. Professional Workmanship.",
    body: "As a locally operated business, Absolute Garage Door provides direct, attentive service from the initial consultation through project completion. Every job receives careful attention, honest recommendations, and quality workmanship.",
    rolling: {
      label: "Commercial",
      title: "Rolling Steel Certified",
      text: "Absolute Garage Door is certified for rolling steel doors and provides installation, repair, and maintenance for commercial and industrial buildings.",
      link: { label: "Explore Commercial Overhead Doors", href: "/commercial/" },
      photo: { base: "rolling-steel-door-bollards", alt: "A rolling steel door at a loading dock with yellow safety bollards" },
    },
    brandsLabel: "Brands we install and service",
  },

  services: {
    headline: "Garage Door Services",
    lede: "Complete garage door solutions for residential and commercial properties.",
    items: [
      {
        slug: "residential",
        href: "/residential/",
        title: "Residential Garage Doors",
        line: "New garage door installation and replacement, with options to complement your home's style, performance, and budget.",
        go: "Explore Residential",
        photo: { base: "garage-two-white-doors", alt: "Two new white raised-panel garage doors on a grey garage" },
      },
      {
        slug: "repair",
        href: "/repair/",
        title: "Repair & Maintenance",
        line: "Garage door repairs, spring replacements, cables, tracks, openers, weather seals, and routine maintenance.",
        go: "Explore Repair",
        photo: { base: "spring-after", alt: "A new spring installed above a garage door" },
      },
      {
        slug: "commercial",
        href: "/commercial/",
        title: "Commercial Overhead Doors",
        line: "Sectional overhead doors, rolling steel systems, commercial gate operators, and maintenance.",
        go: "Explore Commercial",
        photo: { base: "commercial-white-door-snow", alt: "A large white commercial overhead door on a navy steel building" },
      },
      {
        slug: "openers",
        href: "/openers/",
        title: "Garage Door Openers",
        line: "LiftMaster and Chamberlain opener installation, replacement, and repair.",
        go: "Explore Openers",
        photo: { base: "garage-interior-door-and-opener", alt: "Inside a garage: a white door with its opener and light overhead" },
      },
    ],
  },

  /* THE APPROACH. Four principles, each one on their site, and one
     customer review quoted in full beside them. */
  why: {
    headline: "A Straightforward Approach to Quality Service",
    lede: "The standards we bring to every home and every facility.",
    photo: { base: "woodgrain-door-steel-building", alt: "A new woodgrain overhead door with a row of windows on a blue steel building" },
    reasons: [
      { title: "Direct, Personal Service", text: "You work directly with a locally owned company from the first call through project completion." },
      { title: "Honest Recommendations", text: "We recommend the repair or product your door needs, without unnecessary parts or services." },
      { title: "Dependable Follow-Through", text: "Clear communication about scheduling and what to expect." },
      { title: "Guidance on the Right Product", text: "Help comparing doors and openers that suit your property and budget." },
    ],
    quote: R.carlos,
    link: { label: "About Our Company", href: "/about/" },
  },

  /* THE PROBLEM GUIDE. Six common problems, each with its likely cause and
     a next step. On the home page it is a troubleshooting aid; on the
     repair page it is the "Common Garage Door Problems" section.
     ⟨verify⟩ every answer with the owner. They are the usual causes, and
     the visible note under the guide says an inspection confirms them. */
  finder: {
    home: {
      headline: "Troubleshoot a Garage Door Problem",
      lede: "Select the issue you are experiencing to see the likely cause and the recommended next step.",
    },
    repair: {
      headline: "Common Garage Door Problems",
      lede: "Select a problem to see the likely cause and how it is typically resolved.",
    },
    note: "This guide describes common causes only. An on-site inspection is needed to confirm the problem.",
    textLink: "Send a text instead",
    items: [
      {
        id: "wont-open",
        label: "Garage door won't open",
        answer: "The most likely cause is a broken spring.",
        detail: "Springs support the weight of the door during operation. When one breaks, the opener cannot lift the door on its own. Keep the door closed and do not force it open.",
        fix: "Spring Replacement",
        text: "Hello, my garage door will not open and the spring may be broken. I would like to schedule service.",
        photo: { base: "spring-after", alt: "A new garage door spring after installation" },
        caption: "A new spring installed above the door.",
      },
      {
        id: "crooked",
        label: "Door is uneven or off track",
        answer: "A cable has likely slipped, or a roller has left the track.",
        detail: "Stop using the door. An uneven door can bind or drop, and it should be inspected before it is operated again.",
        fix: "Cable and Track Repair",
        text: "Hello, my garage door is uneven or off its track. I would like to schedule service.",
        photo: { base: "door-off-track", alt: "A garage door hanging unevenly inside a garage before repair" },
        caption: "A garage door off its track, before repair.",
      },
      {
        id: "loud",
        label: "Excessive noise during operation",
        answer: "The door likely needs lubrication and adjustment.",
        detail: "Grinding, popping, or squealing usually points to dry rollers and hinges or a worn component. A tune-up resolves most noise problems.",
        fix: "Lubrication and Tune-Up",
        text: "Hello, my garage door is very noisy when it operates. I would like to schedule a tune-up.",
        quote: {
          text: "It didn’t take him long to fix up the horrible screech when closing my garage door!",
          by: R.cheryl.by,
          source: R.cheryl.source,
        },
      },
      {
        id: "opener",
        label: "Garage door opener is unresponsive",
        answer: "Start by replacing the remote battery.",
        detail: "If a new battery does not help, or the motor runs and the door does not move, the opener should be inspected for repair or replacement.",
        fix: "Opener Repair or Replacement",
        text: "Hello, my garage door opener is not responding. I would like to schedule service.",
        photo: { base: "garage-interior-door-and-opener", alt: "A garage door opener with its light on above a white door" },
        caption: "The opener is mounted overhead and moves the door along its rail.",
      },
      {
        id: "wont-close",
        label: "Door won't close completely",
        answer: "Check the safety sensors near the floor.",
        detail: "The sensors monitor the door opening. If one is blocked or out of alignment, the door reverses. Clear the opening and clean the lenses. If the door still reverses, contact us for an inspection.",
        fix: "Full Door Inspection",
        text: "Hello, my garage door will not close completely. It reverses before reaching the floor. I would like to schedule service.",
        diagram: "sensors",
        caption: "Safety sensors are mounted a few inches above the floor on each side of the door.",
      },
      {
        id: "draft",
        label: "Damaged or worn weather seals",
        answer: "The weather seal should be replaced.",
        detail: "The seal along the sides and bottom of the door keeps out wind, water, and pests. We replace worn or damaged seals.",
        fix: "Weather Seal Replacement",
        text: "Hello, the weather seal around my garage door is worn. I would like an estimate for replacement.",
        photo: { base: "weather-seal-corner", alt: "New brown weather seal fitted around the corner of a garage door" },
        caption: "New weather seal installed on a door frame.",
      },
    ],
  },

  work: {
    headline: "Recent Projects",
    lede: "A selection of completed residential and commercial garage door projects.",
    link: { label: "View Completed Projects", href: "/gallery/" },
    /* order is the layout: a tall lead, a wide one, then five more */
    tiles: [
      { base: "rolling-steel-door-brick", variant: "p", alt: "A dark rolling steel door in a brick loading bay", caption: "Commercial Rolling Steel Door" },
      { base: "pole-barn-three-doors-2x", variant: "c43", alt: "Three dark overhead doors on a red pole barn", caption: "Pole Barn Overhead Doors" },
      { base: "walnut-door-brick-2x", variant: "c43", alt: "A walnut woodgrain garage door with a row of windows on a brick house", caption: "Woodgrain Door with Windows" },
      { base: "shop-two-dark-doors", variant: "c43", alt: "Two dark overhead doors with windows on a brown steel shop", caption: "Shop Overhead Doors" },
      { base: "shop-wide-white-door", variant: "c43", alt: "A wide white overhead door on a white steel shop", caption: "Commercial Overhead Door" },
      { base: "gate-operator", variant: "c43", alt: "A LiftMaster gate operator at a chain-link gate", caption: "Commercial Gate Operator" },
      { base: "brown-raised-panel-door", variant: "c43", alt: "A brown raised-panel double garage door", caption: "Raised-Panel Garage Door" },
    ],
  },

  reviews: {
    headline: "Customer Reviews",
    lede: "Unedited feedback from Absolute Garage Door customers.",
    featured: R.danielle,
    list: [R.cheryl, R.jacki, R.teresa, R.michael],
  },

  /* the band that ends every route. Each page passes its own words; these
     are the home page's. */
  closing: {
    headline: "Let's Get Your Garage Door Project Started.",
    body: "Whether you're planning a new installation, need a repair, or want to discuss a commercial door system, we're ready to help.",
    photo: { base: "view-out-open-shop-door", alt: "Looking out through an open overhead door at snow-covered fields" },
  },

  faqHeading: "Frequently Asked Questions",
  faqNote: "Have another question?",

  /* ───────────────────────── inner pages ───────────────────────── */

  residential: {
    crumb: "Residential",
    eyebrow: "Residential Garage Door Installation & Replacement",
    title: "A Garage Door That Fits Your Home. And Your Budget.",
    serviceName: "Residential garage door installation and replacement",
    metaTitle: "Residential Garage Door Installation | Baxter & Brainerd, MN",
    metaDescription:
      "Residential garage door installation and replacement in Baxter, Minnesota, and the Brainerd Lakes Area. Clopay, Hörmann, and Garaga doors. Free estimates.",
    /* the client's copy; the one place outside About that names the owner */
    lede: "Choose a garage door that complements your home, performs reliably, and fits your needs. Alex helps you compare options and handles the installation with personal attention from start to finish.",
    plate: { base: "garage-two-white-doors", alt: "Two new white garage doors on a grey garage with a cedar shake gable" },
    styles: {
      heading: "Find the Right Door for Your Home",
      lede: "Choose from a variety of garage door styles, finishes, and configurations. We work with established manufacturers to provide dependable products and professional installation.",
      items: [
        { base: "shop-carriage-doors-2x", alt: "Two woodgrain carriage-style doors on a navy steel garage", caption: "Carriage-Style Woodgrain Steel" },
        { base: "walnut-door-brick-2x", alt: "A walnut woodgrain door with a row of windows on a brick house", caption: "Woodgrain with Window Panels" },
        { base: "almond-raised-panel-door", alt: "An almond raised-panel double garage door", caption: "Raised-Panel Double Door" },
      ],
    },
    brands: {
      heading: "Manufacturers",
      body: "We install residential doors from Clopay, Hörmann, and Garaga. Ask about other manufacturers.",
    },
    know: {
      heading: "Options to Consider",
      items: [
        { term: "Insulation", text: "An insulated door helps keep an attached garage warmer in winter and operates more quietly." },
        { term: "Windows", text: "Window panels bring natural light into the garage. Glass style and placement determine how much of the interior is visible." },
        { term: "Woodgrain Steel", text: "Provides the look of wood with the easier upkeep of steel." },
      ],
    },
    included: {
      heading: "Residential Garage Door Services",
      items: [
        "New garage door installation",
        "Garage door repair",
        "Spring replacement",
        "Opener replacement",
        "Lubrication and tune-ups",
        "Annual maintenance plans",
        "Weather seal replacement",
        "Full door inspections",
      ],
    },
    /* ⟨verify⟩ the steps with the owner */
    steps: {
      heading: "How It Works",
      items: [
        { title: "Consultation", text: "Discuss your preferences, measurements, and project requirements." },
        { title: "Estimate", text: "Review available options and receive a clear, no-obligation estimate." },
        { title: "Installation", text: "Professional installation with attention to fit, function, and finish." },
      ],
    },
    quote: R.jacki,
    faq: [
      { q: "Do you provide free estimates?", a: "Yes. Estimates for new garage doors are free and carry no obligation." },
      { q: "Which garage door brands do you install?", a: "We install residential doors from Clopay, Hörmann, and Garaga. If you prefer another manufacturer, ask about availability." },
      { q: "Can my existing door be repaired instead of replaced?", a: "In many cases, yes. We inspect the door and recommend repair when it is the practical option." },
      { q: "Is Absolute Garage Door insured?", a: "Yes. Absolute Garage Door LLC is fully insured." },
      { q: "What areas do you serve?", a: "We are based in Baxter, Minnesota, and serve the Brainerd Lakes Area and surrounding communities. Contact us to confirm service at your address." },
    ],
    faqHeading: "Residential Garage Door Questions",
    closing: {
      headline: "Ready for a Better Garage Door?",
      body: "Tell us about your home and what you're looking for. We'll help you find an option that fits.",
    },
  },

  commercial: {
    crumb: "Commercial",
    eyebrow: "Commercial Overhead & Rolling Steel Doors",
    title: "Commercial Overhead Doors Built Around Your Operation.",
    serviceName: "Commercial overhead door, rolling steel door, and gate operator service",
    metaTitle: "Commercial Overhead & Rolling Steel Doors | Brainerd Lakes, MN",
    metaDescription:
      "Commercial overhead doors, rolling steel doors, and gate operators installed, repaired, and maintained in Baxter and the Brainerd Lakes Area. Fully insured.",
    lede: "From sectional overhead doors to rolling steel systems and commercial gate operators, Absolute Garage Door helps businesses throughout the Brainerd Lakes Area keep their properties operating safely and reliably.",
    plate: { base: "commercial-white-door-snow", alt: "A large white commercial overhead door with a row of windows" },
    work: {
      heading: "Commercial Door Systems & Services",
      items: [
        {
          title: "Sectional Overhead Doors",
          text: "Installation and repair of sectional overhead doors for shops, agricultural buildings, and industrial facilities, sized and finished to suit the building.",
          photo: { base: "pole-barn-three-doors-2x", alt: "Three dark overhead doors on a red pole barn" },
        },
        {
          title: "Rolling Steel Doors",
          text: "Installation and service of rolling steel doors, which coil above the opening.",
          badge: "Rolling Steel Certified",
          photo: { base: "rolling-steel-door-brick", alt: "A dark rolling steel door in a brick loading bay" },
        },
        {
          title: "Commercial Gate Operators",
          text: "Gate operators installed and serviced, together with the safety systems that accompany them.",
          photo: { base: "gate-operator", alt: "A LiftMaster gate operator mounted at a chain-link gate" },
        },
      ],
    },
    included: {
      heading: "Commercial Services",
      items: [
        "Sectional overhead doors",
        "Rolling steel doors",
        "Gate operators",
        "Safety systems",
        "Spring replacement",
        "Opener replacement",
        "Lubrication and tune-ups",
        "Annual maintenance plans",
        "Weather seal replacement",
        "Full door inspections",
      ],
    },
    /* the certification, as their site states it. No certifying body is
       named there, so none is named here. */
    rolling: {
      label: "Certification",
      heading: "Rolling Steel Certified",
      body: "Absolute Garage Door is certified for rolling steel doors. We install, repair, and maintain rolling steel systems for commercial and industrial buildings. Contact us to discuss your project.",
      photo: { base: "rolling-steel-door-plant", alt: "A rolling steel door inside an industrial plant" },
    },
    plan: {
      heading: "Commercial Maintenance",
      body: "Routine maintenance helps identify wear, maintain proper operation, and reduce the likelihood of unexpected equipment issues. Ask about annual maintenance options for your facility.",
      photo: { base: "tall-industrial-door", alt: "A tall sectional dock door inside a steel plant" },
    },
    safety: {
      term: "Safety Systems",
      text: "Sensors and safety edges stop a door or gate when a person or vehicle is in its path.",
    },
    /* ⟨verify⟩ the steps with the owner */
    steps: {
      heading: "Our Commercial Service Process",
      items: [
        { title: "Initial Contact", text: "Describe the door system and the issue or project." },
        { title: "Assessment", text: "We inspect the door on site and provide a clear estimate." },
        { title: "Service", text: "The work is completed and the door is tested for proper operation." },
      ],
    },
    faq: [
      { q: "Do you service rolling steel doors?", a: "Yes. Absolute Garage Door is certified for rolling steel doors and provides installation, repair, and maintenance." },
      { q: "Do you service commercial gate operators?", a: "Yes. Gate operator installation and service are part of our commercial work." },
      { q: "Do you offer maintenance plans for commercial doors?", a: "Yes. Annual maintenance options are available. Contact us to discuss what is appropriate for your facility." },
      { q: "Are estimates free for commercial projects?", a: "Yes. Contact us with the details of your project to request an estimate." },
    ],
    faqHeading: "Commercial Door Questions",
    closing: {
      headline: "Keep Your Commercial Doors Working for Your Business.",
      body: "Contact Absolute Garage Door to discuss installation, repair, or maintenance for your facility.",
    },
  },

  repair: {
    crumb: "Repair",
    eyebrow: "Garage Door Repair & Maintenance",
    title: "Garage Door Trouble? Let's Find the Problem.",
    serviceName: "Garage door repair and maintenance",
    metaTitle: "Garage Door Repair & Springs | Baxter & Brainerd, MN",
    metaDescription:
      "Garage door repair in Baxter, Minnesota, and the Brainerd Lakes Area: spring replacement, off-track doors, opener repair, and maintenance. Free estimates.",
    lede: "From broken springs and damaged cables to noisy operation and doors that won't close, Absolute Garage Door provides straightforward repair and maintenance service throughout the Brainerd Lakes Area.",
    plate: { base: "door-off-track", alt: "A garage door hanging off its track before repair" },
    included: {
      heading: "Repair & Maintenance Services",
      items: [
        "Spring replacement",
        "Cable, roller, and track repair",
        "Opener repair",
        "Lubrication and tune-ups",
        "Weather seal replacement",
        "Full door inspections",
        "Annual maintenance plans",
      ],
    },
    pair: {
      heading: "Spring Replacement",
      body: "Garage door springs support the weight of the door during operation. When a spring breaks, the door may become difficult or unsafe to operate. Spring replacement should be handled by a qualified professional due to the tension involved.",
      before: { base: "spring-before", alt: "A broken garage door spring with a gap in the coil", label: "Before", caption: "A broken spring, with a visible gap in the coil." },
      after: { base: "spring-after", alt: "The new garage door spring after replacement", label: "After", caption: "The replacement spring installed and the door returned to service." },
    },
    safety: {
      label: "Safety Notice",
      heading: "Please Don't Adjust Springs or Cables Yourself.",
      body: "Springs and cables hold the full weight of the door and operate under heavy tension. They can cause serious injury. Leave the door where it is and contact us.",
    },
    tune: {
      heading: "Garage Door Maintenance",
      body: "Regular maintenance helps keep your garage door operating smoothly. Services include lubrication, adjustment, inspection of moving components, and replacement of worn weather seals.",
      photo: { base: "weather-seal-corner", alt: "New weather seal fitted around the corner of a garage door" },
    },
    faq: [
      { q: "Is it safe to operate a door with a broken spring?", a: "No. Keep the door closed. The opener is not designed to lift the full weight of the door without the spring." },
      { q: "Does a noisy garage door need to be replaced?", a: "Usually not. Most noise is resolved with lubrication and adjustment." },
      { q: "How often should a garage door be serviced?", a: "Annual service is a good guideline for a door in daily use. An annual maintenance plan covers this visit." },
      { q: "Do you replace weather seals?", a: "Yes. We replace worn seals along the sides and bottom of the door." },
      { q: "Is there a charge for a repair estimate?", a: "No. Repair estimates are free." },
    ],
    faqHeading: "Garage Door Repair Questions",
    quotes: [R.carlos, R.cheryl],
    closing: {
      headline: "Let's Get Your Garage Door Working Properly Again.",
      body: "Call, text, or request service online. Repair estimates are free.",
    },
  },

  openers: {
    crumb: "Openers",
    eyebrow: "Garage Door Opener Installation & Repair",
    title: "Quieter Operation. Smarter Control. Better Convenience.",
    serviceName: "Garage door opener installation, repair, and replacement",
    metaTitle: "Garage Door Opener Installation & Repair | Brainerd Lakes, MN",
    metaDescription:
      "Garage door opener installation, repair, and replacement in Baxter and the Brainerd Lakes Area. LiftMaster and Chamberlain opener systems. Free estimates.",
    lede: "Whether you need a new opener, a replacement, or help with the one you already have, Absolute Garage Door works with LiftMaster and Chamberlain systems to help find the right solution for your door.",
    plate: { base: "garage-interior-door-and-opener", alt: "A garage door opener with its light on, above a white door" },
    /* residential openers and commercial gate operators are different
       equipment, so they are listed apart */
    included: {
      heading: "Opener Services",
      groups: [
        { label: "Residential Garage Door Openers", items: ["New opener installation", "Opener replacement", "Opener repair"] },
        { label: "Commercial", items: ["Gate operators for businesses"] },
      ],
    },
    /* ⟨verify⟩ features by model with the owner. Each line is qualified so
       it is true of the range, not of every unit. */
    know: {
      heading: "Modern Features. Reliable Performance.",
      items: [
        { term: "Smartphone Access", text: "Open, close, and check your door from your phone. Requires the myQ app and a compatible LiftMaster model." },
        { term: "Quiet Operation", text: "Quiet models are available, which helps when the garage is attached to the home." },
        { term: "Safety and Auto-Reverse", text: "Safety sensors reverse the door when something is in its path." },
      ],
    },
    tiers: {
      heading: "Choosing the Right Garage Door Opener",
      body: "LiftMaster offers several opener models with different features and capabilities. We'll help you compare available options and select a system that suits your garage door, preferences, and budget.",
      label: "LiftMaster",
      names: ["Standard", "Premium", "Premium Plus"],
      /* no models, prices or specifications are listed: none are verified */
      note: "Features differ by level. Ask which one suits your door and how you use it.",
      also: "Chamberlain opener systems are also installed and serviced.",
      brandsLabel: "Opener brands",
    },
    /* ⟨verify⟩ the steps with the owner */
    steps: {
      heading: "From Review to Installation",
      items: [
        { title: "Review", text: "Tell us about your current opener and how the door is working." },
        { title: "Recommendation", text: "We recommend repair or replacement and provide a clear estimate." },
        { title: "Installation & Setup", text: "We install the opener, program the remotes, and review the app with you." },
      ],
    },
    quotes: [R.danielle, R.teresa],
    gate: {
      heading: "Gate Operators for Commercial Properties",
      body: "Absolute Garage Door also installs and services gate operators for commercial properties, including the related safety systems.",
      link: "Explore Commercial Services",
      photo: { base: "gate-operator-post", alt: "A LiftMaster gate operator on a post beside a chain-link gate" },
    },
    faq: [
      { q: "Which garage door opener brands do you install?", a: "We install, service, and replace LiftMaster and Chamberlain opener systems." },
      { q: "Can I operate my garage door from my phone?", a: "Yes, with a compatible LiftMaster opener and the myQ app." },
      { q: "Should my opener be repaired or replaced?", a: "It depends on the age and condition of the unit. We inspect the opener and recommend the practical option." },
      { q: "Do you service gate operators?", a: "Yes, for commercial properties. See our commercial services for details." },
    ],
    faqHeading: "Garage Door Opener Questions",
    closing: {
      headline: "Find the Right Opener for Your Garage Door.",
      body: "Contact us to compare opener options and request a free estimate.",
    },
  },

  /* The one page that introduces the owner. Body copy is the client's. */
  about: {
    crumb: "About",
    eyebrow: "About Absolute Garage Door",
    title: "Locally Owned. Personally Invested in Every Job.",
    metaTitle: "About Absolute Garage Door LLC | Baxter, Minnesota",
    metaDescription:
      "Absolute Garage Door LLC is a locally owned garage door company in Baxter, Minnesota, serving the Brainerd Lakes Area with installation, repair, and service.",
    lede: "Absolute Garage Door was built around a simple idea: customers deserve honest recommendations, quality workmanship, and a person they can count on throughout the process.",
    /* beside the company story, a completed project */
    storyPhoto: { base: "shop-two-dark-doors", alt: "A steel shop building with two dark overhead doors, installed by Absolute Garage Door" },
    heading: "Our Company",
    /* ⟨verify⟩ "Founded by": their site says owned and operated. */
    body: [
      "Absolute Garage Door was established to provide homeowners and businesses throughout the Brainerd Lakes Area with dependable garage door services and quality workmanship.",
      "Founded by Alex Grondin, the company is built around straightforward communication, honest recommendations, and attention to detail. From selecting the right garage door to completing repairs and ongoing maintenance, every project is approached with the goal of delivering reliable results and a positive customer experience.",
      "We believe customers deserve clear answers, fair pricing, and work they can feel confident about. That commitment guides every project, regardless of size.",
    ],
    /* ⟨verify⟩ the owner's OK to reuse this photograph. It is on his
       current About page with this caption. */
    photo: { base: "alex-grondin-family", alt: "Alex Grondin with his wife and son on his shoulders, outdoors in the fall" },
    photoCaption: "Alex Grondin, owner of Absolute Garage Door, with his family.",
    commitments: {
      heading: "What Sets Us Apart",
      items: [
        { term: "Personalized Service", text: "Direct communication and attention throughout your project." },
        { term: "Honest Recommendations", text: "Solutions based on your needs, without unnecessary products or services." },
        { term: "Quality Products", text: "Established manufacturers and dependable components." },
        { term: "Professional Workmanship", text: "Careful installation, repair, and maintenance." },
        { term: "Customer Commitment", text: "A focus on reliable service and long-term customer relationships." },
      ],
    },
    /* both on their site; no warranty terms are published, so none are given */
    quote: R.michael,
    assurance: "Absolute Garage Door LLC is fully insured. Warranty coverage varies by product and service, so ask for details with your estimate.",
    closing: {
      headline: "Let's Talk About Your Project.",
      body: "Contact us for straightforward recommendations and a free estimate.",
    },
  },

  gallery: {
    crumb: "Our Work",
    eyebrow: "Completed Garage Door Projects",
    title: "Our Work",
    metaTitle: "Garage Door Project Photos | Baxter & Brainerd Lakes, MN",
    metaDescription:
      "Completed residential and commercial garage door projects in the Brainerd Lakes Area: new door installations, overhead doors, rolling steel doors, and more.",
    lede: "From residential garage door installations to commercial overhead and rolling steel systems, explore completed projects by Absolute Garage Door throughout the Brainerd Lakes Area.",
    plate: { base: "pole-barn-three-doors-2x", alt: "Three dark overhead doors on a red pole barn" },
    listLabel: "Completed project photographs",
    /* filters. A rolling steel door or a gate operator is commercial work
       too, so those photographs answer to both. */
    filters: [
      { id: "all", label: "All Projects" },
      { id: "residential", label: "Residential" },
      { id: "commercial", label: "Commercial" },
      { id: "rolling", label: "Rolling Steel" },
      { id: "gate", label: "Gate Operators" },
    ],
    photos: [
      { base: "shop-carriage-doors", tags: ["residential"], alt: "Two woodgrain carriage-style doors on a navy steel garage", caption: "Residential Carriage-Style Doors" },
      { base: "garage-two-white-doors-tall", tags: ["residential"], alt: "Two white raised-panel doors on a grey garage, Baxter", caption: "Residential Garage Door Installation" },
      { base: "pole-barn-three-doors", tags: ["commercial"], alt: "Three dark overhead doors on a red pole barn", caption: "Pole Barn Overhead Doors" },
      { base: "walnut-door-brick", tags: ["residential"], alt: "A walnut woodgrain door with windows on a brick house", caption: "Woodgrain Door with Windows" },
      { base: "rolling-steel-door-brick", tags: ["commercial", "rolling"], alt: "A dark rolling steel door in a brick loading bay", caption: "Commercial Rolling Steel Door" },
      { base: "commercial-white-door-snow", tags: ["commercial"], alt: "A large white overhead door on a navy steel building", caption: "Commercial Overhead Door" },
      { base: "woodgrain-door-steel-building", tags: ["commercial"], alt: "A woodgrain overhead door on a blue steel building", caption: "Woodgrain Overhead Door" },
      { base: "shop-two-dark-doors", tags: ["commercial"], alt: "Two dark overhead doors with windows on a brown steel shop", caption: "Shop Overhead Doors" },
      { base: "tall-industrial-door", tags: ["commercial"], alt: "A very tall sectional door inside a steel plant", caption: "Industrial Sectional Door" },
      { base: "garage-two-white-doors", tags: ["residential"], alt: "Two white raised-panel doors on a grey garage", caption: "Raised-Panel Garage Doors" },
      { base: "shop-wide-white-door", tags: ["commercial"], alt: "A wide white overhead door on a white steel shop", caption: "Wide Commercial Overhead Door" },
      { base: "rolling-steel-door-bollards", tags: ["commercial", "rolling"], alt: "A rolling steel door with yellow safety bollards", caption: "Rolling Steel Dock Door" },
      { base: "almond-raised-panel-door", tags: ["residential"], alt: "An almond raised-panel double garage door", caption: "Double Garage Door Installation" },
      { base: "gate-operator", tags: ["commercial", "gate"], alt: "A LiftMaster gate operator at a chain-link gate", caption: "Commercial Gate Operator" },
      { base: "commercial-door-four-windows", tags: ["commercial"], alt: "A white commercial door with four windows", caption: "Commercial Door with Windows" },
      { base: "brown-raised-panel-door", tags: ["residential"], alt: "A brown raised-panel double garage door", caption: "Raised-Panel Double Door" },
      { base: "rolling-steel-door-plant", tags: ["commercial", "rolling"], alt: "A rolling steel door inside an industrial plant", caption: "Industrial Rolling Steel Door" },
      { base: "commercial-dock-door", tags: ["commercial"], alt: "A white dock door on a navy steel building", caption: "Commercial Dock Door Installation" },
      { base: "shop-grey-door", tags: ["commercial"], alt: "A grey overhead door with a row of small windows", caption: "Overhead Door with Windows" },
      { base: "rolling-shutter", tags: ["commercial", "rolling"], alt: "A rolling shutter on a small steel building", caption: "Rolling Shutter Door" },
      { base: "garage-interior-door-and-opener", tags: ["residential"], alt: "A white garage door and opener seen from inside", caption: "Garage Door and Opener" },
      { base: "gate-operator-post", tags: ["commercial", "gate"], alt: "A LiftMaster gate operator on a post beside a chain-link gate", caption: "Gate Operator Installation" },
    ],
    closing: {
      headline: "Planning Your Own Garage Door Project?",
      body: "Tell us what you're looking to accomplish. We'll help you determine the right next step.",
    },
  },

  contact: {
    crumb: "Contact",
    eyebrow: "Contact Absolute Garage Door",
    title: "Request a Free Estimate",
    metaTitle: "Contact Absolute Garage Door | Free Estimates in Baxter, MN",
    metaDescription:
      "Request a free garage door estimate in Baxter, Minnesota, and the Brainerd Lakes Area. Call 218-851-1452 or send your project details online.",
    lede: "Share a few details about your project, and we'll follow up to discuss your estimate.",
    plate: { base: "view-out-open-shop-door", alt: "Looking out through an open overhead door at snow-covered fields" },
    directHeading: "Contact Us Directly",
    location: "Baxter, Minnesota",
    areaNote: "Serving the Brainerd Lakes Area and surrounding communities. Contact us to confirm service at your address.",
    areaLink: { label: "View Our Service Area", href: "/service-area/" },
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
    formName: "estimate",
    services: [
      "Residential garage door installation",
      "Garage door repair",
      "Garage door opener",
      "Commercial door service",
      "Maintenance",
      "Other",
    ],
    /* ?need=<problem id> preselects the service and seeds the message */
    needs: {
      "wont-open": { service: "Garage door repair", message: "My garage door will not open. The spring may be broken." },
      crooked: { service: "Garage door repair", message: "My garage door is uneven or off its track." },
      loud: { service: "Garage door repair", message: "My garage door is very noisy. I would like to schedule a tune-up." },
      opener: { service: "Garage door opener", message: "My garage door opener is not responding." },
      "wont-close": { service: "Garage door repair", message: "My garage door will not close completely. It reverses before reaching the floor." },
      draft: { service: "Garage door repair", message: "The weather seal around my garage door is worn and needs to be replaced." },
      /* page-specific estimate buttons: the service is selected, the message is left to the visitor */
      commercial: { service: "Commercial door service", message: "" },
      service: { service: "Garage door repair", message: "" },
      "opener-estimate": { service: "Garage door opener", message: "" },
      maintenance: { service: "Maintenance", message: "" },
    } as Record<string, { service: string; message: string }>,
    next: {
      heading: "What to Expect",
      items: [
        { title: "Send Your Request", text: "Provide your contact information and a brief description of the project." },
        { title: "Follow-Up", text: "We contact you to review the details and answer your questions." },
        { title: "Free Estimate", text: "You receive a clear estimate before any work begins." },
      ],
    },
  },

  /* SERVICE AREA. One page for the whole area, on purpose: no per-town
     pages. Their site says "the Brainerd Lakes Area and surrounding
     communities" and names no towns; Baxter is where the company is, and
     one gallery photograph is labelled Baxter.
     The list below is the communities that make up the Brainerd Lakes
     Area. It is shown as the region the company says it serves, and the
     page says service is confirmed for each address.
     ⟨verify⟩ the list with the owner. Add or remove a town here and
     nowhere else. None of these is in the structured data until he has. */
  serviceArea: {
    crumb: "Service Area",
    eyebrow: "Garage Door Service Area",
    title: "Serving Baxter and the Brainerd Lakes Area.",
    metaTitle: "Garage Door Service Area | Baxter & Brainerd Lakes, MN",
    metaDescription:
      "Absolute Garage Door LLC is based in Baxter, Minnesota, and provides garage door installation, repair, and maintenance throughout the Brainerd Lakes Area.",
    lede: "Absolute Garage Door is based in Baxter, Minnesota, and works with homeowners and businesses throughout the Brainerd Lakes Area and surrounding communities.",
    plate: { base: "shop-wide-white-door", alt: "A wide white overhead door on a white steel shop building" },
    base: {
      heading: "Based in Baxter, Minnesota",
      body: [
        "Absolute Garage Door is locally owned and operated. Working from Baxter keeps the company close to the homes and businesses it serves across the Brainerd Lakes Area.",
        "Residential and commercial customers receive the same direct, attentive service wherever they are in the area. Estimates are free, and the company is fully insured.",
      ],
      link: { label: "About Our Company", href: "/about/" },
      photo: {
        base: "garage-two-white-doors-tall",
        alt: "Two new white raised-panel garage doors on a grey garage in Baxter",
        caption: "Residential garage door installation in Baxter.",
      },
    },
    towns: {
      heading: "Communities in Our Service Area",
      /* The county line is geography, not a promise: every town listed is in
         Crow Wing County except Lake Shore, East Gull Lake and Pillager,
         which are in Cass County. */
      lede: "The Brainerd Lakes Area includes the communities below, in Crow Wing County and neighboring Cass County. Service is confirmed for each address when you contact us.",
      home: "Baxter",
      homeLabel: "Based here",
      list: ["Baxter", "Brainerd", "Nisswa", "Pequot Lakes", "Breezy Point", "Crosslake", "Merrifield", "Lake Shore", "East Gull Lake", "Pillager", "Crosby", "Deerwood"],
      note: "Don't see your community? We also work in surrounding communities. Contact us to confirm service at your address.",
    },
    services: {
      heading: "Garage Door Services Throughout the Brainerd Lakes Area",
      lede: "Installation, repair, and maintenance for residential and commercial customers across our service area.",
    },
    /* three of the company's own gallery photographs, and the way into the
       rest. The gallery already describes its projects as completed
       throughout the Brainerd Lakes Area; no photograph is given a town it
       does not carry. */
    projects: {
      heading: "Completed Projects in the Brainerd Lakes Area",
      lede: "Residential and commercial garage door work by Absolute Garage Door.",
      items: [
        { base: "pole-barn-three-doors-2x", alt: "Three dark overhead doors on a red pole barn", caption: "Pole Barn Overhead Doors" },
        { base: "walnut-door-brick-2x", alt: "A walnut woodgrain garage door with a row of windows on a brick house", caption: "Woodgrain Door with Windows" },
        { base: "rolling-steel-door-brick", alt: "A dark rolling steel door in a brick loading bay", caption: "Commercial Rolling Steel Door" },
      ],
      link: { label: "View Completed Projects", href: "/gallery/" },
    },
    faqHeading: "Service Area Questions",
    faq: [
      { q: "What areas does Absolute Garage Door serve?", a: "We are based in Baxter, Minnesota, and serve the Brainerd Lakes Area and surrounding communities." },
      { q: "Where is Absolute Garage Door located?", a: "Absolute Garage Door is based in Baxter, Minnesota. We travel to homes and businesses throughout the Brainerd Lakes Area." },
      { q: "My community is not listed. Can you still help?", a: "Possibly. Contact us with your address and we will confirm whether we serve your location." },
      { q: "How do I confirm that you serve my address?", a: `Call ${PHONE_DISPLAY} or include your address with an estimate request, and we will confirm whether we serve your location.` },
      { q: "Do you work with both homes and businesses across the area?", a: "Yes. Residential garage doors, commercial overhead doors, rolling steel doors, and gate operators are all part of our work in the Brainerd Lakes Area." },
      { q: "Are estimates free throughout the service area?", a: "Yes. Estimates are free for residential and commercial customers." },
    ],
    closing: {
      headline: "Not Sure If We Serve Your Area?",
      body: "Call or send us your address. We'll confirm service and discuss your free estimate.",
    },
  },

  notFound: {
    title: "Page Not Found",
    lede: "The page you requested is not available. Use the menu to continue, or call us for assistance.",
  },
} as const;

export type Site = typeof site;

import { site } from "@/lib/site";
import { imgUrl } from "./ui/Img";

/* LocalBusiness JSON-LD.

   HONESTY RULES, do not relax these:
   - No street address. Absolute is a service-area business working out of
     Baxter; the town and state are true, a street line is not ours to
     publish. Add it only if Alex wants it shown, copied from his Google
     Business Profile to the character.
   - No openingHours. Not on their site, not confirmed.
   - No aggregateRating and no review markup. No rating is evidenced.
   Everything below is on their own website. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    legalName: site.legalEntity,
    url: site.url,
    telephone: site.phoneE164,
    email: site.email,
    description: site.description,
    slogan: site.tagline,
    image: `${site.url}${imgUrl("shop-carriage-doors", "c43")}`,
    logo: `${site.url}${imgUrl("logo-horizontal", "l")}`,
    founder: { "@type": "Person", name: site.owner },
    address: { "@type": "PostalAddress", addressLocality: "Baxter", addressRegion: "MN", addressCountry: "US" },
    areaServed: [
      { "@type": "City", name: "Baxter, Minnesota" },
      { "@type": "City", name: "Brainerd, Minnesota" },
      { "@type": "AdministrativeArea", name: "Brainerd Lakes Area, Minnesota" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Garage door services",
      itemListElement: site.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.line, url: `${site.url}${s.href}` },
      })),
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqData({ items }: { items: readonly { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CrumbData({ name, path }: { name: string; path: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name, item: `${site.url}${path}` },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

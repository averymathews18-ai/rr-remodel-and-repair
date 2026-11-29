import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Know, Steps, Split, QuoteCards, Faq, Related } from "@/components/blocks";
import { GoLink } from "@/components/ui/Cta";
import { SectionHead } from "@/components/ui/Heading";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData, ServiceData } from "@/components/StructuredData";

const p = site.openers;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/openers/" });

/* OPENERS covers what current systems offer, how to choose between
   models, two customers on their experience, and the process. */
export default function Openers() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb={p.crumb} />

      <section className="band-white sect">
        <div className="wrap grid gap-y-16">
          <Know id="op-know" heading={p.know.heading} items={p.know.items} />
          <div data-rise className="grid gap-x-14 gap-y-8 nav:grid-cols-12 nav:items-center">
            <div className="nav:col-span-6">
              <SectionHead id="op-tiers" title={p.tiers.heading} lede={p.tiers.body} />
              <p className="mt-4 text-graphite">{p.tiers.also}</p>
            </div>
            <ol className="grid grid-cols-3 border-y border-bone nav:col-span-6">
              {p.tiers.names.map((n, i) => (
                <li key={n} className={`py-7 text-center ${i > 0 ? "border-l border-bone" : ""}`}>
                  <span className="t-label block text-green-ink">{p.tiers.label}</span>
                  <span className="mt-2 block font-display text-lg font-[720] tracking-[-0.01em] text-ink sm:text-2xl">{n}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap grid gap-y-14">
          <QuoteCards quotes={p.quotes} />
          <Included id="op-included" heading={p.included.heading} items={p.included.items} />
          <Split photo={p.gate.photo} flip>
            <SectionHead id="op-gate" title={p.gate.heading} />
            <p className="t-lede measure mt-5 text-graphite">{p.gate.body}</p>
            <GoLink href="/commercial/" className="mt-6">{p.gate.link}</GoLink>
          </Split>
        </div>
      </section>

      <section className="band-ink sect">
        <div className="wrap">
          <Steps id="op-steps" heading={p.steps.heading} items={p.steps.items} />
        </div>
      </section>

      <section className="band-white sect">
        <div className="wrap">
          <Faq id="op-faq" heading={p.faqHeading} items={p.faq} />
        </div>
      </section>

      <Related exclude="openers" />
      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/openers/" />
      <ServiceData name={p.serviceName} description={p.metaDescription} path="/openers/" />
      <FaqData items={p.faq} />
    </>
  );
}

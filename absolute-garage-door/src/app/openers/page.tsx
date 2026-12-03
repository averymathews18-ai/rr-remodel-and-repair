import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Know, Steps, Split, QuoteCards, Faq, Related } from "@/components/blocks";
import { Nut } from "@/components/ui/Nut";
import { SectionHead } from "@/components/ui/Heading";
import { GoLink } from "@/components/ui/Cta";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData, ServiceData } from "@/components/StructuredData";

const p = site.openers;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/openers/" });

/* OPENERS helps someone decide. What current systems offer, the three
   levels side by side with no invented specifications, the two brands,
   two customers, the services with home openers and commercial gate
   operators kept apart, the gate operator feature, and the process. */
export default function Openers() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} plate={p.plate} crumb={p.crumb} cta={site.cta.opener} />

      <section className="band-white sect">
        <div className="wrap grid gap-y-16">
          <Know id="op-know" heading={p.know.heading} items={p.know.items} />

          <div data-rise className="grid gap-x-14 gap-y-8 nav:grid-cols-12 nav:items-start">
            <div className="nav:col-span-5">
              <SectionHead id="op-tiers" title={p.tiers.heading} lede={p.tiers.body} />
            </div>
            <div className="nav:col-span-7">
              <ol className="grid grid-cols-3 items-end gap-2 sm:gap-3">
                {p.tiers.names.map((n, i) => (
                  <li
                    key={n}
                    className={`flex flex-col justify-end border-t-4 px-3 pb-4 sm:px-5 sm:pb-5 ${
                      i === 0 ? "h-28 border-bone bg-paper sm:h-32" : i === 1 ? "h-36 border-green-ink bg-paper sm:h-40" : "h-44 border-green bg-ink sm:h-48"
                    }`}
                  >
                    <span className={`t-label block ${i === 2 ? "text-green" : "text-green-ink"}`}>{p.tiers.label}</span>
                    <span className={`mt-1.5 block font-display text-[1.0625rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-2xl ${i === 2 ? "text-white" : "text-ink"}`}>{n}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-graphite">{p.tiers.note}</p>
              <dl className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-bone pt-5">
                <dt className="t-label text-graphite">{p.tiers.brandsLabel}</dt>
                {site.brands.openers.map((b) => (
                  <dd key={b} className="font-display text-xl font-extrabold tracking-[-0.02em] text-slate">{b}</dd>
                ))}
              </dl>
              <p className="mt-3 text-graphite">{p.tiers.also}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap grid gap-y-14">
          <QuoteCards quotes={p.quotes} />

          <div data-rise>
            <SectionHead id="op-included" title={p.included.heading} />
            <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {p.included.groups.map((g) => (
                <div key={g.label}>
                  <h3 className="t-label border-b border-bone pb-3 text-green-ink">{g.label}</h3>
                  <ul>
                    {g.items.map((it) => (
                      <li key={it} className="flex min-h-[3.5rem] items-center gap-3.5 border-b border-bone py-3 text-[1.0625rem] font-semibold text-ink">
                        <Nut className="text-[0.95em]" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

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
      <ClosingBand headline={p.closing.headline} body={p.closing.body} primary={site.cta.openerShort} />
      <CrumbData name={p.crumb} path="/openers/" />
      <ServiceData name={p.serviceName} description={p.metaDescription} path="/openers/" />
      <FaqData items={p.faq} />
    </>
  );
}

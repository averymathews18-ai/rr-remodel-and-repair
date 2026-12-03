import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Steps, Split, Faq, Related } from "@/components/blocks";
import { Img } from "@/components/ui/Img";
import { SectionHead } from "@/components/ui/Heading";
import { QuoteButton, CallButton } from "@/components/ui/Cta";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData, ServiceData } from "@/components/StructuredData";

const p = site.commercial;
const cta = site.cta.commercial;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/commercial/" });

/* COMMERCIAL speaks to the people who run a building. Three door systems,
   each with a photograph of a completed project; the rolling steel
   certification as its own feature; maintenance; the full service list;
   the process; the questions a facility asks. */
export default function Commercial() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} plate={p.plate} crumb={p.crumb} cta={cta} />

      <section className="band-white sect">
        <div className="wrap">
          <SectionHead id="com-work" title={p.work.heading} />
          <div className="mt-10 grid gap-y-14 nav:mt-14 nav:gap-y-20">
            {p.work.items.map((w, i) => (
              <Split key={w.title} photo={w.photo} flip={i % 2 === 1}>
                <p className="t-label text-green-ink">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h2 mt-3 text-[1.625rem] nav:text-[2.125rem]">{w.title}</h3>
                <p className="t-lede measure mt-4 text-graphite">{w.text}</p>
                {"badge" in w ? (
                  <p className="mt-5 inline-flex items-center gap-2.5 bg-ink px-4 py-2.5 font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.06em] text-white">
                    <span aria-hidden className="h-2 w-2 bg-green" />
                    {w.badge}
                  </p>
                ) : null}
              </Split>
            ))}
          </div>
        </div>
      </section>

      <section className="on-photo relative isolate overflow-clip bg-ink" aria-labelledby="com-rolling">
        <Img
          base={p.rolling.photo.base}
          variant="c43"
          sizes="(min-width: 72rem) 50vw, 100vw"
          alt={p.rolling.photo.alt}
          className="h-56 w-full object-cover sm:h-72 nav:absolute nav:inset-y-0 nav:right-0 nav:-z-10 nav:h-full nav:w-1/2"
        />
        <span aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 bg-gradient-to-r from-ink via-ink/40 to-transparent nav:block" />
        <div className="wrap">
          <div data-rise className="py-11 sm:py-14 nav:max-w-[39rem] nav:py-24">
            <span aria-hidden className="kicker" />
            <p className="t-label mt-4 text-mist">{p.rolling.label}</p>
            <h2 id="com-rolling" className="t-hero mt-3 text-white nav:text-[clamp(2.25rem,3.3vw,3.125rem)]">{p.rolling.heading}</h2>
            <p className="t-lede mt-5 text-mist">{p.rolling.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <QuoteButton label={cta.label} href={cta.href} className="sm:ml-2" />
              <CallButton />
            </div>
          </div>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap grid gap-y-16">
          <Split photo={p.plan.photo}>
            <SectionHead id="com-plan" title={p.plan.heading} />
            <p className="t-lede measure mt-5 text-graphite">{p.plan.body}</p>
            <dl className="mt-6 border-t border-bone pt-5">
              <dt className="t-h3 text-ink">{p.safety.term}</dt>
              <dd className="mt-1.5 max-w-md leading-relaxed">{p.safety.text}</dd>
            </dl>
            <QuoteButton label={site.cta.maintenance.label} href={site.cta.maintenance.href} className="mt-8 sm:ml-2" />
          </Split>
          <Included id="com-included" heading={p.included.heading} items={p.included.items} />
        </div>
      </section>

      <section className="band-ink sect">
        <div className="wrap">
          <Steps id="com-steps" heading={p.steps.heading} items={p.steps.items} />
        </div>
      </section>

      <section className="band-white sect">
        <div className="wrap">
          <Faq id="com-faq" heading={p.faqHeading} items={p.faq} />
        </div>
      </section>

      <Related exclude="commercial" />
      <ClosingBand headline={p.closing.headline} body={p.closing.body} primary={cta} />
      <CrumbData name={p.crumb} path="/commercial/" />
      <ServiceData name={p.serviceName} description={p.metaDescription} path="/commercial/" />
      <FaqData items={p.faq} />
    </>
  );
}

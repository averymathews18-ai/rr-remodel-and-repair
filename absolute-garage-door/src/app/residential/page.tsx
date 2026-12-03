import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Know, Steps, PhotoTrio, QuoteCards, Faq, Related } from "@/components/blocks";
import { SectionHead } from "@/components/ui/Heading";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData, ServiceData } from "@/components/StructuredData";

const p = site.residential;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/residential/" });

/* RESIDENTIAL leads with looks: three installed doors, then the options
   worth weighing before choosing, then the process. */
export default function Residential() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} plate={p.plate} crumb={p.crumb} />

      <section className="band-white sect">
        <div className="wrap">
          <div className="flex flex-col gap-x-16 gap-y-5 nav:flex-row nav:items-end nav:justify-between">
            <SectionHead id="res-styles" title={p.styles.heading} lede={p.styles.lede} />
            <p className="max-w-sm text-graphite">
              <span className="font-bold text-ink">{p.brands.heading}.</span> {p.brands.body}
            </p>
          </div>
          <div className="mt-10">
            <PhotoTrio photos={p.styles.items} />
          </div>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap grid gap-y-16">
          <Know id="res-know" heading={p.know.heading} items={p.know.items} />
          <Included id="res-included" heading={p.included.heading} items={p.included.items} />
        </div>
      </section>

      <section className="band-ink sect">
        <div className="wrap grid gap-y-14">
          <Steps id="res-steps" heading={p.steps.heading} items={p.steps.items} />
          <QuoteCards quotes={[p.quote]} />
        </div>
      </section>

      <section className="band-white sect">
        <div className="wrap">
          <Faq id="res-faq" heading={p.faqHeading} items={p.faq} />
        </div>
      </section>

      <Related exclude="residential" />
      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/residential/" />
      <ServiceData name={p.serviceName} description={p.metaDescription} path="/residential/" />
      <FaqData items={p.faq} />
    </>
  );
}

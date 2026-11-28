import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Know, Steps, PullQuote, Related } from "@/components/blocks";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";
import { SectionHead } from "@/components/ui/Heading";

const p = site.openers;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/openers/" });

export default function Openers() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb="Openers" />
      <section className="band-paper sect">
        <div className="wrap grid gap-y-14">
          <Know id="op-know" heading={p.know.heading} items={p.know.items} />
          <div className="grid gap-x-12 gap-y-10 nav:grid-cols-2">
            <div>
              <SectionHead id="op-tiers" title={p.tiers.heading} lede={p.tiers.body} />
              <p className="mt-4 text-graphite">We also work with {site.brands.openers[1]}.</p>
            </div>
            <PullQuote quote={p.quote} />
          </div>
          <Included id="op-included" heading={p.included.heading} items={p.included.items} />
        </div>
      </section>
      <section className="band-ink sect">
        <div className="wrap">
          <Steps id="op-steps" heading={p.steps.heading} items={p.steps.items} />
        </div>
      </section>
      <Related exclude="openers" />
      <ClosingBand />
      <CrumbData name="Garage door openers" path="/openers/" />
    </>
  );
}

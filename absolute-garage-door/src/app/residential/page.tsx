import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Know, Steps, PhotoRow, PullQuote, Related } from "@/components/blocks";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.residential;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/residential/" });

export default function Residential() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb="Residential" />
      <section className="band-paper sect">
        <div className="wrap grid gap-y-14">
          <Included id="res-included" heading={p.included.heading} items={p.included.items} />
          <PhotoRow photos={p.photos} />
          <div>
            <Know id="res-know" heading={p.know.heading} items={p.know.items} />
          </div>
        </div>
      </section>
      <section className="band-ink sect">
        <div className="wrap grid gap-y-12">
          <Steps id="res-steps" heading={p.steps.heading} items={p.steps.items} />
          <div className="grid gap-x-12 gap-y-8 nav:grid-cols-2">
            <div>
              <h2 className="t-h3 text-white">{p.brands.heading}</h2>
              <p className="t-lede measure mt-2">{p.brands.body}</p>
            </div>
            <PullQuote quote={p.quote} />
          </div>
        </div>
      </section>
      <Related exclude="residential" />
      <ClosingBand />
      <CrumbData name="Residential garage doors" path="/residential/" />
    </>
  );
}

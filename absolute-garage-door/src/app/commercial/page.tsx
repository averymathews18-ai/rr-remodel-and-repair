import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Know, Steps, PhotoRow, Related } from "@/components/blocks";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.commercial;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/commercial/" });

export default function Commercial() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb="Commercial" />
      <section className="band-paper sect">
        <div className="wrap grid gap-y-14">
          <Know id="com-know" heading={p.know.heading} items={p.know.items} />
          <PhotoRow photos={p.photos} />
          <Included id="com-included" heading={p.included.heading} items={p.included.items} />
        </div>
      </section>
      <section className="band-ink sect">
        <div className="wrap">
          <Steps id="com-steps" heading={p.steps.heading} items={p.steps.items} />
        </div>
      </section>
      <Related exclude="commercial" />
      <ClosingBand body="Tell us what the door is doing. The quote is free." />
      <CrumbData name="Commercial garage doors" path="/commercial/" />
    </>
  );
}

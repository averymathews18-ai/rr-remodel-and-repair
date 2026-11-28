import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, BeforeAfter, Faq, PullQuote, Related } from "@/components/blocks";
import { Finder } from "@/components/home/Finder";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData } from "@/components/StructuredData";
import { SectionHead } from "@/components/ui/Heading";

const p = site.repair;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/repair/" });

export default function Repair() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb="Repairs" />
      <Finder />
      <section className="band-ink sect">
        <div className="wrap grid gap-y-12">
          <BeforeAfter id="rep-pair" heading={p.pair.heading} before={p.pair.before} after={p.pair.after} />
          <div className="grid gap-x-12 gap-y-8 nav:grid-cols-2">
            <div>
              <SectionHead id="rep-safety" as="h3" title={p.safety.heading} />
              <p className="t-lede measure mt-4">{p.safety.body}</p>
            </div>
            <PullQuote quote={p.quote} />
          </div>
        </div>
      </section>
      <section className="band-paper sect">
        <div className="wrap grid gap-y-14">
          <Included id="rep-included" heading={p.included.heading} items={p.included.items} />
          <Faq id="rep-faq" items={p.faq} />
        </div>
      </section>
      <Related exclude="repair" />
      <ClosingBand />
      <CrumbData name="Garage door repair" path="/repair/" />
      <FaqData items={p.faq} />
    </>
  );
}

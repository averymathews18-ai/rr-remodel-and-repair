import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, BeforeAfter, Split, QuoteCards, Faq, Related } from "@/components/blocks";
import { Finder } from "@/components/home/Finder";
import { SectionHead } from "@/components/ui/Heading";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData, ServiceData } from "@/components/StructuredData";

const p = site.repair;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/repair/" });

/* REPAIR is for someone whose door is not working now. So the problem
   guide comes first, straight under the phone number: select the problem,
   see the likely cause, schedule service. Detail and proof follow. */
export default function Repair() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb={p.crumb} />
      <Finder page="repair" />

      <section className="band-ink sect">
        <div className="wrap grid gap-y-14">
          <BeforeAfter id="rep-pair" heading={p.pair.heading} body={p.pair.body} before={p.pair.before} after={p.pair.after} />
          <div data-rise className="border-l-4 border-green pl-5 sm:pl-7">
            <h3 className="t-h3 text-white sm:text-2xl">{p.safety.heading}</h3>
            <p className="t-lede measure mt-3">{p.safety.body}</p>
          </div>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap grid gap-y-16">
          <Split photo={p.tune.photo}>
            <SectionHead id="rep-tune" title={p.tune.heading} />
            <p className="t-lede measure mt-5 text-graphite">{p.tune.body}</p>
          </Split>
          <Included id="rep-included" heading={p.included.heading} items={p.included.items} />
          <QuoteCards quotes={p.quotes} />
        </div>
      </section>

      <section className="band-white sect">
        <div className="wrap">
          <Faq id="rep-faq" heading={p.faqHeading} items={p.faq} />
        </div>
      </section>

      <Related exclude="repair" />
      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/repair/" />
      <ServiceData name={p.serviceName} description={p.metaDescription} path="/repair/" />
      <FaqData items={p.faq} />
    </>
  );
}

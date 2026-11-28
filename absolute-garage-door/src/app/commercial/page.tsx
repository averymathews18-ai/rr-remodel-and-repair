import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Included, Steps, Split, Faq, Related } from "@/components/blocks";
import { SectionHead } from "@/components/ui/Heading";
import { QuoteButton } from "@/components/ui/Cta";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData, ServiceData } from "@/components/StructuredData";

const p = site.commercial;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/commercial/" });

/* COMMERCIAL is built around the three kinds of door a business has, each
   with a photograph of one he has worked on, then the plan that keeps them
   running. */
export default function Commercial() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb="Commercial" />

      <section className="band-white sect">
        <div className="wrap">
          <SectionHead id="com-work" title={p.work.heading} />
          <div className="mt-10 grid gap-y-14 nav:mt-14 nav:gap-y-20">
            {p.work.items.map((w, i) => (
              <Split key={w.title} photo={w.photo} flip={i % 2 === 1}>
                <p className="t-label text-green-ink">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h2 mt-3 text-[1.75rem] nav:text-[2.25rem]">{w.title}</h3>
                <p className="t-lede measure mt-4 text-graphite">{w.text}</p>
              </Split>
            ))}
          </div>
        </div>
      </section>

      <section className="band-ink sect">
        <div className="wrap">
          <Split photo={p.plan.photo} flip>
            <SectionHead id="com-plan" title={p.plan.heading} />
            <p className="t-lede measure mt-5">{p.plan.body}</p>
            <dl className="mt-7 border-t border-steel pt-5">
              <dt className="t-h3 text-white">{p.safety.term}</dt>
              <dd className="mt-1.5 max-w-md leading-relaxed">{p.safety.text}</dd>
            </dl>
            <QuoteButton label="Ask about a plan" className="mt-8 sm:ml-2" />
          </Split>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap grid gap-y-16">
          <Included id="com-included" heading={p.included.heading} items={p.included.items} />
          <Steps id="com-steps" heading={p.steps.heading} items={p.steps.items} />
        </div>
      </section>

      <section className="band-white sect">
        <div className="wrap">
          <Faq id="com-faq" items={p.faq} />
        </div>
      </section>

      <Related exclude="commercial" />
      <ClosingBand body="Tell Alex what the door is doing. The quote is free." />
      <CrumbData name={p.title} path="/commercial/" />
      <ServiceData name="Commercial overhead and rolling steel doors" description={p.metaDescription} path="/commercial/" />
      <FaqData items={p.faq} />
    </>
  );
}

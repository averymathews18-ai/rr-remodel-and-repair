import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Split, Faq, PhotoTrio } from "@/components/blocks";
import { GoLink } from "@/components/ui/Cta";
import { Nut } from "@/components/ui/Nut";
import { SectionHead } from "@/components/ui/Heading";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData, FaqData } from "@/components/StructuredData";

const p = site.serviceArea;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/service-area/" });

/* SERVICE AREA. One page for the whole area. Where the company is based,
   with the one photograph that is labelled with a place; the communities
   that make up the region it serves; the four services, each a link; three
   of the company's own project photographs with the way into the gallery;
   and the questions someone outside Baxter asks. Nothing here promises a town
   the company has not named: the page says service is confirmed for each
   address. */
export default function ServiceArea() {
  const { towns } = p;
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} plate={p.plate} crumb={p.crumb} />

      <section className="band-white sect">
        <div className="wrap">
          <Split photo={p.base.photo}>
            <SectionHead id="area-base" title={p.base.heading} />
            <div className="mt-6 space-y-4">
              {p.base.body.map((para) => (
                <p key={para} className="t-lede measure text-graphite">{para}</p>
              ))}
            </div>
            <GoLink href={p.base.link.href} className="mt-6">{p.base.link.label}</GoLink>
          </Split>
        </div>
      </section>

      <section className="band-ink sect">
        <div className="wrap grid gap-x-14 gap-y-8 nav:grid-cols-12">
          <div data-rise className="nav:col-span-4">
            <SectionHead id="area-towns" title={towns.heading} lede={towns.lede} />
          </div>
          <div data-rise style={{ "--d": "90ms" } as React.CSSProperties} className="nav:col-span-8">
            <ul className="grid grid-cols-2 gap-x-8 border-t border-steel sm:grid-cols-3">
              {towns.list.map((t) => (
                <li key={t} className="flex min-h-[3.75rem] items-center gap-3 border-b border-steel py-3">
                  <Nut className="shrink-0 text-[0.95em]" />
                  <span>
                    <span className="block font-display text-[1.0625rem] font-extrabold leading-tight tracking-[-0.015em] text-white">{t}</span>
                    {t === towns.home ? <span className="t-label mt-1 block text-[0.6875rem] text-green">{towns.homeLabel}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl border-l-4 border-green pl-5 leading-relaxed">{towns.note}</p>
          </div>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap">
          <SectionHead id="area-services" title={p.services.heading} lede={p.services.lede} />
          <ul className="mt-8 grid gap-x-12 border-t border-bone sm:grid-cols-2">
            {site.services.items.map((s) => (
              <li key={s.href} className="border-b border-bone">
                <Link prefetch={false} href={s.href} className="group flex items-start justify-between gap-5 py-5">
                  <span>
                    <span className="t-h3 block text-ink transition-colors duration-150 group-hover:text-green-ink">{s.title}</span>
                    <span className="mt-1.5 block leading-relaxed text-graphite">{s.line}</span>
                  </span>
                  <ArrowRight aria-hidden size={20} strokeWidth={2.6} className="mt-1 shrink-0 text-green-ink transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band-white sect">
        <div className="wrap">
          <SectionHead id="area-projects" title={p.projects.heading} lede={p.projects.lede} />
          <div className="mt-10">
            <PhotoTrio photos={p.projects.items} />
          </div>
          <GoLink href={p.projects.link.href} className="mt-8">{p.projects.link.label}</GoLink>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap">
          <Faq id="area-faq" heading={p.faqHeading} items={p.faq} area={false} />
        </div>
      </section>

      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/service-area/" />
      <FaqData items={p.faq} />
    </>
  );
}

import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Split, QuoteCards } from "@/components/blocks";
import { SectionHead } from "@/components/ui/Heading";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.about;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/about/" });

/* ABOUT builds trust through the person behind the company. The hero is
   his own family photograph, shown whole. Then the company's story beside
   a completed project, the five principles set as a ruled list, the plain
   statement on insurance and warranty, and one customer on the company. */
export default function About() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} portrait={{ photo: p.photo, caption: p.photoCaption }} crumb={p.crumb} />

      <section className="band-white sect">
        <div className="wrap">
          <Split photo={p.storyPhoto} flip>
            <SectionHead id="about-story" title={p.heading} />
            <div className="mt-6 space-y-4">
              {p.body.map((para) => (
                <p key={para} className="t-lede measure text-graphite">{para}</p>
              ))}
            </div>
          </Split>
        </div>
      </section>

      <section className="band-ink sect">
        <div className="wrap grid gap-x-14 gap-y-8 nav:grid-cols-12">
          <div data-rise className="nav:col-span-4">
            <SectionHead id="about-apart" title={p.commitments.heading} />
            <p className="mt-6 border-l-4 border-green pl-5 leading-relaxed">{p.assurance}</p>
          </div>
          <ol data-rise style={{ "--d": "90ms" } as React.CSSProperties} className="border-t border-steel nav:col-span-8">
            {p.commitments.items.map((it, i) => (
              <li key={it.term} className="grid gap-x-8 gap-y-1 border-b border-steel py-5 sm:grid-cols-[3rem_15rem_1fr] sm:items-baseline">
                <span aria-hidden className="font-display text-sm font-extrabold tracking-[0.06em] text-green">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-h3 text-white">{it.term}</h3>
                <p className="leading-relaxed">{it.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band-paper sect">
        <div className="wrap">
          <h2 className="sr-only">A customer review</h2>
          <QuoteCards quotes={[p.quote]} />
        </div>
      </section>

      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/about/" />
    </>
  );
}

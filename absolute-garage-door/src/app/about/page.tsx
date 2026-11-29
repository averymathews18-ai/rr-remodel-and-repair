import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Know, QuoteCards } from "@/components/blocks";
import { Img } from "@/components/ui/Img";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.about;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/about/" });

export default function About() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb={p.crumb} />
      <section className="band-white sect">
        <div className="wrap grid items-center gap-x-16 gap-y-10 nav:grid-cols-12">
          <figure data-rise className="nav:col-span-5">
            <Img
              base={p.photo.base}
              variant="sq"
              sizes="(min-width: 72rem) 480px, (min-width: 40rem) 480px, calc(100vw - 2.5rem)"
              alt={p.photo.alt}
              className="aspect-square w-full max-w-[30rem] object-cover"
            />
            <figcaption className="mt-3 text-[0.9375rem] text-graphite">{p.photoCaption}</figcaption>
          </figure>
          <div data-rise style={{ "--d": "90ms" } as React.CSSProperties} className="nav:col-span-7">
            <h2 className="t-h2">{p.heading}</h2>
            <div className="mt-6 space-y-4">
              {p.body.map((para) => (
                <p key={para} className="t-lede measure text-graphite">{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="band-ink sect">
        <div className="wrap">
          <Know id="about-hold" heading={p.commitments.heading} items={p.commitments.items} />
          <p data-rise className="mt-8 max-w-2xl border-l-4 border-green pl-5 leading-relaxed">{p.assurance}</p>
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

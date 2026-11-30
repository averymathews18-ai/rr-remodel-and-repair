import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero } from "@/components/blocks";
import { Img } from "@/components/ui/Img";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.gallery;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/gallery/" });

/* Every frame here came off the company's own site. Nothing generated,
   nothing stock, natural aspect so a tall dock door stays tall. */
export default function Gallery() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} plate={p.plate} crumb={p.crumb} />
      <section className="band-ink pb-16 sm:pb-24">
        <h2 className="sr-only">{p.listLabel}</h2>
        <ul className="wrap masonry">
          {p.photos.map((ph, i) => (
            <li key={ph.base} className="group">
              <figure>
                <div className="zoom">
                  <Img
                    base={ph.base}
                    variant="t"
                    sizes="(min-width: 82rem) 400px, (min-width: 64rem) 31vw, 48vw"
                    alt={ph.alt}
                    className="h-auto w-full"
                    eager={i < 3}
                  />
                </div>
                <figcaption className="pt-1.5 text-sm text-mist sm:pt-2 sm:text-[0.9375rem]">{ph.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/gallery/" />
    </>
  );
}

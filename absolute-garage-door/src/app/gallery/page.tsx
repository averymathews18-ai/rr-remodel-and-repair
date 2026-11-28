import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero } from "@/components/blocks";
import { Img } from "@/components/ui/Img";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.gallery;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/gallery/" });

/* Every frame here came off Alex's own site. Nothing generated, nothing
   stock, natural aspect so a tall dock door stays tall. */
export default function Gallery() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} crumb="Our work" />
      <section className="band-ink pb-16 sm:pb-24">
        <h2 className="sr-only">Photos of finished jobs</h2>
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
      <ClosingBand headline="Want yours on this page?" />
      <CrumbData name="Our work" path="/gallery/" />
    </>
  );
}

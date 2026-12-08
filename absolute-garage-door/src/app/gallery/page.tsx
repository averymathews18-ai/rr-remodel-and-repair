import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero } from "@/components/blocks";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.gallery;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/gallery/" });

/* Every frame here came off the company's own site. Nothing generated,
   nothing stock, each at its own proportions. */
export default function Gallery() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} plate={p.plate} crumb={p.crumb} />
      <section className="band-ink pb-16 pt-2 sm:pb-24 sm:pt-4">
        <h2 className="sr-only">{p.listLabel}</h2>
        <GalleryGrid />
      </section>
      <ClosingBand headline={p.closing.headline} body={p.closing.body} />
      <CrumbData name={p.crumb} path="/gallery/" />
    </>
  );
}

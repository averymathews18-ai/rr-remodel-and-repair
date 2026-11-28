import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Know } from "@/components/blocks";
import { Img } from "@/components/ui/Img";
import { Reviews } from "@/components/home/Reviews";
import { ClosingBand } from "@/components/ClosingBand";
import { CrumbData } from "@/components/StructuredData";

const p = site.about;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/about/" });

export default function About() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} crumb="About" />
      <section className="band-paper sect">
        <div className="wrap grid items-start gap-x-12 gap-y-10 nav:grid-cols-12">
          <figure className="nav:col-span-5">
            <Img
              base={p.photo.base}
              variant="sq"
              sizes="(min-width: 72rem) 480px, (min-width: 40rem) 480px, calc(100vw - 2.5rem)"
              alt={p.photo.alt}
              className="aspect-square w-full max-w-[30rem] object-cover"
              priority
            />
            <figcaption className="mt-3 text-[0.9375rem] text-graphite">{p.photoCaption}</figcaption>
          </figure>
          <div className="nav:col-span-7">
            <h2 className="t-h2 text-ink">{site.tagline}</h2>
            <div className="mt-6 space-y-4">
              {p.body.map((para) => (
                <p key={para} className="t-lede measure">{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="band-ink sect">
        <div className="wrap">
          <Know id="about-hold" heading={p.commitments.heading} items={p.commitments.items} />
        </div>
      </section>
      <Reviews />
      <ClosingBand />
      <CrumbData name="About" path="/about/" />
    </>
  );
}

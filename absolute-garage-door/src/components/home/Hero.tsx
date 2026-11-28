import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { QuoteButton, CallButton } from "../ui/Cta";

/* THE HERO. One large photograph of Alex's own work and one sentence.

   Desktop: the picture takes the right of the band, edge to edge and top to
   bottom, cut on its left by the wordmark's own lean. The words sit on
   solid ink beside it, so nothing has to be scrimmed to be read. One
   customer's line overlaps the foot of the picture.

   Phone: the picture sits whole and wide above the words. No lean, no crop
   chosen by accident, the call to action still above the fold. */
export function Hero() {
  const { hero } = site;
  return (
    <section className="band-ink relative overflow-clip">
      <div className="lead-photo relative h-[58vw] max-h-[24rem] min-h-[14rem] nav:absolute nav:inset-y-0 nav:right-0 nav:h-auto nav:max-h-none nav:w-[58%]">
        <div className="lean">
          <Img
            base={hero.photo.base}
            variant="h"
            sizes="(min-width: 72rem) 58vw, 100vw"
            alt={hero.photo.alt}
            className="h-full w-full object-cover object-[50%_58%]"
            priority
          />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink to-transparent nav:hidden" />
        </div>
        <p className="absolute bottom-5 right-[var(--pad)] hidden bg-ink/80 px-3 py-1.5 text-[0.8125rem] font-semibold text-white nav:block">
          {hero.photo.caption}
        </p>
      </div>

      <div className="wrap relative">
        <div className="pb-10 pt-6 sm:pb-12 sm:pt-8 nav:flex nav:min-h-[min(43rem,calc(100svh-7.5rem))] nav:w-[47%] nav:flex-col nav:justify-center nav:py-20">
          <p className="t-label text-fog">{hero.eyebrow}</p>
          <h1 className="t-hero mt-4 text-white">
            {hero.headline} <span className="text-green">{hero.headlineAccent}</span>
          </h1>
          <p className="t-lede mt-5 max-w-[30rem] text-mist">{hero.body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <QuoteButton className="sm:ml-2" />
            <CallButton />
          </div>
          <figure className="mt-10 hidden max-w-[29rem] border-l-2 border-green pl-5 sm:block">
            <blockquote className="text-[1.0625rem] font-medium leading-snug text-white">“{hero.quote.text}”</blockquote>
            <figcaption className="mt-2 text-sm text-fog">
              {hero.quote.by} · {hero.quote.source}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

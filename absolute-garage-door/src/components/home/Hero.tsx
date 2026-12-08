import { site } from "@/lib/site";
import { srcSetOf, dimsOf, imgUrl } from "../ui/Img";
import { Nut } from "../ui/Nut";
import { QuoteButton, CallButton } from "../ui/Cta";

/* THE HOME HERO. One photograph, edge to edge, with the header and the
   logo sitting on top of it.

   Desktop: the picture fills the whole band and runs up under the
   navigation. A dark ground is poured in from the left, where the words
   are, and thins out before the door, so the door keeps its full colour.
   Four trust facts sit in a bar along the foot of the picture.

   Phone: the picture comes first, wide enough to show the whole house, and
   dissolves into ink. The headline starts on the dissolve. */
const step = (i: number) => ({ style: { "--i": i } as React.CSSProperties });

/* Two crops of the one picture. A phone shows it in a 5:4 box, so it gets a
   5:4 file sized for that box; everything wider gets the 16:9. Each is
   preloaded only where it is used. */
const PHONE = "(max-width: 39.99rem)";
const WIDER = "(min-width: 40rem)";

export function Hero() {
  const { hero } = site;
  return (
    <section className="hero on-photo">
      <div className="hero-photo relative h-[76vw] max-h-[30rem] nav:absolute nav:inset-0 nav:h-auto nav:max-h-none">
        <link rel="preload" as="image" imageSrcSet={srcSetOf(hero.photo.base, "hp")} imageSizes="68vw" media={PHONE} fetchPriority="high" />
        <link rel="preload" as="image" imageSrcSet={srcSetOf(hero.photo.base, "h")} imageSizes="100vw" media={WIDER} fetchPriority="high" />
        <picture>
          <source media={PHONE} srcSet={srcSetOf(hero.photo.base, "hp")} sizes="68vw" />
          <img
            src={imgUrl(hero.photo.base, "h")}
            srcSet={srcSetOf(hero.photo.base, "h")}
            sizes="100vw"
            alt={hero.photo.alt}
            {...{ width: dimsOf(hero.photo.base, "h").w, height: dimsOf(hero.photo.base, "h").h }}
            className="h-full w-full object-cover object-[60%_50%]"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
        </picture>
        <span aria-hidden className="hero-top" />
        <span aria-hidden className="hero-foot nav:hidden" />
        <span aria-hidden className="hero-left hidden nav:block" />
      </div>

      <div className="wrap relative">
        <div className="hero-in -mt-16 pb-7 sm:-mt-24 sm:pb-9 nav:mt-0 nav:flex nav:min-h-[clamp(38rem,calc(100svh-2.25rem),47rem)] nav:max-w-[43rem] nav:flex-col nav:justify-center nav:pb-[8.75rem] nav:pt-[calc(var(--header-h)+1.5rem)]">
          <div {...step(0)}>
            <span aria-hidden className="kicker" />
          </div>
          {/* ONE <h1>: where the company is, then the headline. The place line
              looks as it did; it now counts as part of the page's heading. */}
          <h1 className="mt-4">
            <span {...step(0)} className="t-label block text-white">
              {hero.eyebrow}
              <span className="sr-only">: </span>
            </span>
            <span {...step(1)} className="t-hero mt-4 block text-white">{hero.headline} </span>
            <span {...step(1)} className="t-hero block text-green">{hero.headlineAccent}</span>
          </h1>
          <p {...step(2)} className="mt-5 max-w-[35rem] text-[1.0625rem] leading-relaxed text-white/90 nav:text-lg nav:leading-relaxed">{hero.body}</p>
          <div {...step(3)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <QuoteButton className="sm:ml-2" />
            <CallButton />
          </div>
        </div>
      </div>

      <div className="relative border-t border-steel bg-ink nav:absolute nav:inset-x-0 nav:bottom-0 nav:border-white/15 nav:bg-ink/80 nav:backdrop-blur-md">
        <dl className="wrap grid grid-cols-2 gap-x-6 nav:grid-cols-4 nav:gap-x-10">
          {hero.facts.map((f, i) => (
            <div key={f.title} className={`flex items-start gap-3 py-3.5 sm:py-4 nav:py-5 ${i > 1 ? "border-t border-steel nav:border-t-0" : ""}`}>
              <Nut className="mt-[0.2em] shrink-0 text-[1.1em]" />
              <div>
                <dt className="font-display text-[0.9375rem] font-extrabold leading-tight tracking-[-0.01em] text-white nav:text-base">{f.title}</dt>
                <dd className="mt-1 hidden text-sm leading-snug text-mist sm:block">{f.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

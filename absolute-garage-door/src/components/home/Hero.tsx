import { site } from "@/lib/site";
import { srcSetOf, dimsOf, imgUrl } from "../ui/Img";
import { Nut } from "../ui/Nut";
import { QuoteButton, CallButton } from "../ui/Cta";

/* THE HOME HERO. One photograph, edge to edge, with the header and the
   logo sitting on top of it.

   Desktop: the picture fills the whole band and runs up under the
   navigation. A dark ground is poured in from the left, where the words
   are, and thins out before the door, so the door keeps its full colour.
   Four facts sit in a bar along the foot of the picture.

   Phone: the picture comes first, wide enough to show the whole house, and
   dissolves into ink. The headline starts on the dissolve. */
const step = (i: number) => ({ style: { "--i": i } as React.CSSProperties });

/* Two crops of the one picture. A phone shows it in a 5:4 box, so it gets a
   5:4 file sized for that box; everything wider gets the 16:9. Each is
   preloaded only where it is used. */
const PHONE = "(max-width: 39.99rem)";
const WIDER = "(min-width: 40rem)";

export function Hero() {
  const { hero, trust } = site;
  return (
    <section className="hero on-photo">
      <div className="hero-photo relative h-[80vw] max-h-[32rem] nav:absolute nav:inset-0 nav:h-auto nav:max-h-none">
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
        <div className="hero-in -mt-16 pb-9 sm:-mt-24 nav:mt-0 nav:flex nav:min-h-[clamp(41rem,calc(100svh-2.25rem),52rem)] nav:max-w-[39rem] nav:flex-col nav:justify-center nav:pb-[9.75rem] nav:pt-[calc(var(--header-h)+2.5rem)]">
          <div {...step(0)}>
            <span aria-hidden className="kicker" />
            <p className="t-label mt-4 text-white">{hero.eyebrow}</p>
          </div>
          <h1 {...step(1)} className="t-hero mt-4 text-white nav:text-[clamp(3.25rem,4.7vw,4.75rem)]">
            {hero.headline} <span className="text-green min-[23.5rem]:whitespace-nowrap">{hero.headlineAccent}</span>
          </h1>
          <p {...step(2)} className="t-lede mt-5 max-w-[32rem] text-white">{hero.body}</p>
          <p {...step(3)} className="mt-4 max-w-[32rem] leading-relaxed text-mist">{hero.intro}</p>
          <div {...step(4)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <QuoteButton className="sm:ml-2" />
            <CallButton />
          </div>
        </div>
      </div>

      <div className="relative border-t border-steel bg-ink nav:absolute nav:inset-x-0 nav:bottom-0 nav:border-white/15 nav:bg-ink/80 nav:backdrop-blur-md">
        <dl className="wrap grid grid-cols-2 gap-x-6 nav:grid-cols-4 nav:gap-x-10">
          {trust.facts.map((f, i) => (
            <div key={f.title} className={`flex items-start gap-3 py-4 nav:py-6 ${i > 1 ? "border-t border-steel nav:border-t-0" : ""}`}>
              <Nut className="mt-[0.2em] shrink-0 text-[1.1em]" />
              <div>
                <dt className="font-display text-[0.9375rem] font-[700] leading-tight tracking-[-0.01em] text-white nav:text-[1.0625rem]">{f.title}</dt>
                <dd className="mt-1 text-sm leading-snug text-mist">{f.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import Link from "next/link";
import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { Nut } from "../ui/Nut";
import { QuoteButton, CallButton } from "../ui/Cta";

/* TEMPLATE BREAK 1: the hero is not one photograph with words floated on
   it. It is three plates of Alex's real jobs, cut on the wordmark's own
   lean (18°), each one a door into that part of the site. The type sits on
   solid ink beside them and never on a picture, so it reads at full
   contrast on every screen without a scrim to tune. */
export function Hero() {
  const { hero } = site;
  return (
    <section className="band-ink overflow-clip">
      <div className="wrap grid gap-x-8 nav:grid-cols-12">
        <div className="pb-9 pt-9 sm:pb-11 sm:pt-12 nav:col-span-6 nav:self-center nav:py-20">
          <p className="t-label text-fog">{hero.eyebrow}</p>
          <h1 className="t-hero mt-4 text-white">
            {hero.headline.join(" ")} <span className="text-green">{hero.headlineAccent}</span>
          </h1>
          <p className="t-lede mt-5 max-w-[30rem] text-mist">{hero.body}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <QuoteButton className="sm:ml-2" />
            <CallButton />
          </div>
          <figure className="mt-9 hidden max-w-[30rem] border-l-2 border-steel pl-4 sm:block">
            <blockquote className="text-[1.0625rem] leading-snug text-white">“{hero.quote.text}”</blockquote>
            <figcaption className="mt-2 text-sm text-fog">
              {hero.quote.by}, {hero.quote.source}
            </figcaption>
          </figure>
        </div>

        <div className="tri-box min-w-0 nav:col-span-6">
          <div className="tri">
            {hero.plates.map((p, i) => (
              <Link prefetch={false} key={p.href} href={p.href} className="plate group">
                <Img
                  base={p.base}
                  variant="p"
                  sizes="(min-width: 72rem) 30vw, (min-width: 40rem) 44vw, 46vw"
                  alt={p.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  priority={i === 0}
                  eager={i > 0}
                />
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/55 to-transparent" />
                <span className="absolute bottom-3 left-3 flex items-center gap-2 text-[0.8125rem] font-bold text-white sm:bottom-4 sm:left-4 sm:text-base nav:bottom-5 nav:left-5 nav:text-lg">
                  <Nut go className="text-[0.95em]" />
                  {p.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

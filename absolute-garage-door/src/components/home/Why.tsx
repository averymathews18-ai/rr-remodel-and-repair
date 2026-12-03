import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { SectionHead } from "../ui/Heading";
import { GoLink } from "../ui/Cta";

/* THE APPROACH. A split: one tall photograph of a completed door with the
   knight seated on its corner, the four principles set as a ruled list,
   and one customer's review quoted in full. A phone gets the words alone:
   it has just scrolled four photographs and more follow. */
export function Why() {
  const { why } = site;
  return (
    <section className="band-ink sect overflow-clip" aria-labelledby="why-h">
      <div className="wrap grid items-center gap-x-16 gap-y-12 nav:grid-cols-12">
        <figure data-rise className="relative mx-auto hidden w-full max-w-[26rem] sm:block nav:col-span-5 nav:mx-0 nav:max-w-none">
          <Img
            base={why.photo.base}
            variant="p"
            sizes="(min-width: 72rem) 480px, (min-width: 40rem) 416px, 90vw"
            alt={why.photo.alt}
            className="seat aspect-[4/5] w-full object-cover"
          />
          <Img
            base="knight"
            variant="l"
            sizes="(min-width: 72rem) 176px, 112px"
            alt=""
            className="absolute -bottom-7 -right-3 h-auto w-28 drop-shadow-[0_18px_22px_rgba(0,0,0,0.6)] sm:-right-8 nav:-bottom-10 nav:-right-12 nav:w-44"
          />
        </figure>

        <div className="nav:col-span-7">
          <SectionHead id="why-h" title={why.headline} lede={why.lede} />
          <ol className="mt-7 grid gap-x-10 border-t border-steel sm:grid-cols-2 nav:mt-9">
            {why.reasons.map((r, i) => (
              <li key={r.title} data-rise style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties} className="flex gap-4 border-b border-steel py-4 sm:py-5">
                <span aria-hidden className="font-display text-sm font-extrabold tracking-[0.06em] text-green">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="t-h3 text-white">{r.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-mist">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <figure data-rise className="mt-8 border-l-4 border-green pl-5 sm:pl-7">
            <blockquote className="text-[1.0625rem] leading-relaxed text-white sm:text-lg sm:leading-relaxed">“{why.quote.text}”</blockquote>
            <figcaption className="mt-3 text-[0.9375rem]">
              <span className="font-bold text-white">{why.quote.by}</span>
              <span className="text-fog"> · {why.quote.source}</span>
            </figcaption>
          </figure>
          <GoLink href={why.link.href} className="mt-6">{why.link.label}</GoLink>
        </div>
      </div>
    </section>
  );
}

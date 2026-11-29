import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { SectionHead } from "../ui/Heading";
import { GoLink } from "../ui/Cta";

/* WHY CHOOSE. A split: one tall photograph of his work with the knight
   seated on its corner, and four reasons. A phone gets the reasons alone:
   it has just scrolled four photographs and five more follow. Three of the four are carried by
   a named customer's own words, so none of it is a claim any door company
   could print. */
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
          <ol className="mt-8 grid gap-x-10 border-t border-steel sm:grid-cols-2 nav:mt-10">
            {why.reasons.map((r, i) => (
              <li key={r.title} data-rise style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties} className="border-b border-steel py-5 sm:py-6">
                <p className="t-label hidden text-green sm:block">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h3 text-white sm:mt-2.5">{r.title}</h3>
                <p className="mt-1.5 text-mist">{r.text}</p>
                {"quote" in r ? (
                  <figure className="mt-3">
                    <blockquote className="text-[0.9375rem] leading-snug text-white">“{r.quote.text}”</blockquote>
                    <figcaption className="mt-1.5 text-sm text-fog">{r.quote.by}</figcaption>
                  </figure>
                ) : null}
              </li>
            ))}
          </ol>
          <GoLink href={why.link.href} className="mt-7">{why.link.label}</GoLink>
        </div>
      </div>
    </section>
  );
}

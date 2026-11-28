import Link from "next/link";
import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { Nut } from "../ui/Nut";
import { SectionHead } from "../ui/Heading";

/* TEMPLATE BREAK 2: not three (or four) matching cards in a row. One job
   leads at full size and the other three are an index beside it, 7 against
   5, so the block has a shape. */
export function Services() {
  const [lead, ...rest] = site.services;
  return (
    <section className="band-paper sect" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead id="services-h" title="What we do" />
        <div className="mt-8 grid gap-x-8 gap-y-2 sm:mt-10 nav:grid-cols-12">
          <Link prefetch={false} href={lead.href} className="group block bg-ink nav:col-span-7">
            <Img
              base={lead.photo.base}
              variant="c43"
              sizes="(min-width: 72rem) 680px, calc(100vw - 2.5rem)"
              alt={lead.photo.alt}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex items-start justify-between gap-6 p-5 sm:p-7">
              <div>
                <h3 className="t-h3 text-white">{lead.title}</h3>
                <p className="mt-2 max-w-[34rem] text-mist">{lead.line}</p>
              </div>
              <Nut go className="mt-1 text-xl [--nut:var(--color-green)]" />
            </div>
          </Link>

          <ul className="nav:col-span-5">
            {rest.map((s) => (
              <li key={s.href} className="border-b border-bone first:border-t nav:first:border-t-0">
                <Link prefetch={false} href={s.href} className="group grid grid-cols-[6.5rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[9rem_1fr_auto] sm:gap-5 sm:py-5">
                  <Img
                    base={s.photo.base}
                    variant="c43"
                    sizes="(min-width: 40rem) 144px, 104px"
                    alt={s.photo.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="t-h3 text-ink">{s.title}</h3>
                    <p className="mt-1 text-[0.9375rem] leading-snug text-graphite sm:text-base">{s.line}</p>
                  </div>
                  <Nut go className="text-lg" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

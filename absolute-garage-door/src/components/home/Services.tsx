import Link from "next/link";
import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "../ui/Heading";
import { GoLink } from "../ui/Cta";

/* Four kinds of work as four photographs, not four matching cards. The
   tiles run 7 and 5, then 5 and 7, so the block has a rhythm, and each one
   is the door into its own page. On a phone they are a tidy two by two. */
const span = ["nav:col-span-7", "nav:col-span-5", "nav:col-span-5", "nav:col-span-7"];
const sizes = [
  "(min-width: 72rem) 700px, 50vw",
  "(min-width: 72rem) 500px, 50vw",
  "(min-width: 72rem) 500px, 50vw",
  "(min-width: 72rem) 700px, 50vw",
];

export function Services() {
  const { services } = site;
  return (
    <section className="band-paper sect" aria-labelledby="services-h">
      <div className="wrap">
        <SectionHead id="services-h" title={services.headline} lede={services.lede} />
        <ul className="mt-7 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-3 nav:mt-12 nav:grid-cols-12 nav:gap-4">
          {services.items.map((s, i) => (
            <li key={s.href} data-rise style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties} className={span[i]}>
              <Link
                prefetch={false}
                href={s.href}
                className="on-photo group relative block aspect-square overflow-hidden bg-ink sm:aspect-[4/3] nav:aspect-auto nav:h-[25rem]"
              >
                <div className="zoom absolute inset-0">
                  <Img base={s.photo.base} variant="c43" sizes={sizes[i]} alt={s.photo.alt} className="h-full w-full object-cover" />
                </div>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-3 sm:p-6 nav:p-8">
                  <div>
                    <h3 className="t-h3 text-white max-sm:text-[clamp(0.9375rem,4.6vw,1.1875rem)] nav:text-[1.5rem]">{s.title}</h3>
                    <p className="mt-2 hidden max-w-md leading-snug text-mist sm:block">{s.line}</p>
                    <span className="mt-2 inline-flex items-center gap-2 font-display text-[0.75rem] font-extrabold uppercase tracking-[0.06em] text-white sm:mt-4 sm:text-[0.8125rem]">
                      <span className="sm:hidden">Explore</span>
                      <span className="hidden sm:inline">{s.go}</span>
                      <ArrowRight aria-hidden size={16} strokeWidth={2.8} className="text-green transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap items-center gap-x-4 text-graphite sm:mt-8">
          {site.areaLine}
          <GoLink href={site.areaLink.href}>{site.areaLink.label}</GoLink>
        </p>
      </div>
    </section>
  );
}

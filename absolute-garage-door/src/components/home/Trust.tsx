import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { Img } from "../ui/Img";

/* TRUST. The company's statement on the left. On the right, the one
   credential that matters most to a commercial customer, given its own
   panel and a photograph of the work: rolling steel. The other four facts
   are in the bar at the foot of the hero, directly above.

   Then the brands, set as plain names. No manufacturer logos are used:
   none were supplied, and a redrawn logo would be an inaccurate one. */
export function Trust() {
  const { trust, brands } = site;
  const names = [...brands.doors, ...brands.openers];
  const r = trust.rolling;
  return (
    <section className="band-white" aria-labelledby="trust-h">
      <div className="wrap grid gap-x-14 gap-y-7 py-10 sm:gap-y-9 sm:py-16 nav:grid-cols-12 nav:items-center nav:py-24">
        <div data-rise className="nav:col-span-6">
          <p className="t-label text-green-ink">{trust.label}</p>
          <h2 id="trust-h" className="t-h2 mt-4">
            {trust.statement.split(/(?<=\.)\s+/).map((line) => (
              <span key={line} className="block">{line} </span>
            ))}
          </h2>
          <p className="t-lede measure mt-5 text-graphite">{trust.body}</p>
        </div>

        <Link
          prefetch={false}
          href={r.link.href}
          data-rise
          style={{ "--d": "90ms" } as React.CSSProperties}
          className="band-ink group grid overflow-hidden sm:grid-cols-[42%_1fr] nav:col-span-6"
        >
          <div className="zoom relative hidden sm:block sm:min-h-[17rem]">
            <Img
              base={r.photo.base}
              variant="c43"
              sizes="(min-width: 72rem) 260px, (min-width: 40rem) 40vw, calc(100vw - 2.5rem)"
              alt={r.photo.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center border-l-4 border-green p-5 sm:border-l-0 sm:p-8">
            <p className="t-label text-green">{r.label}</p>
            <h3 className="mt-3 font-display text-2xl font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-white sm:text-[1.75rem]">{r.title}</h3>
            <p className="mt-3 leading-relaxed text-mist">{r.text}</p>
            <span className="mt-5 inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.05em] text-white">
              {r.link.label}
              <ArrowRight aria-hidden size={18} strokeWidth={2.6} className="text-green transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>

      <div className="border-t border-bone">
        <div className="wrap flex flex-col gap-x-10 gap-y-3 py-5 sm:py-6 nav:flex-row nav:items-center">
          <p className="t-label shrink-0 text-graphite">{trust.brandsLabel}</p>
          <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-1.5 font-display text-[1.0625rem] font-extrabold tracking-[-0.02em] text-slate sm:text-xl">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

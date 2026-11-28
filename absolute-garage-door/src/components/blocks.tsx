import Link from "next/link";
import { site } from "@/lib/site";
import type { Photo } from "@/lib/site";
import { Img } from "./ui/Img";
import { Nut } from "./ui/Nut";
import { SectionHead } from "./ui/Heading";
import { QuoteButton, CallButton, TextButton } from "./ui/Cta";

/* The parts every inner page is made from. Each service page puts them in
   its own order with its own facts, so no two pages are the same page with
   the nouns swapped. */

export function PageHero({
  title,
  lede,
  plate,
  crumb,
  direct = false,
}: {
  title: string;
  lede: string;
  plate?: Photo;
  crumb: string;
  /** on the contact page the form is right below, so the hero offers the phone instead */
  direct?: boolean;
}) {
  return (
    <section className="band-ink overflow-clip">
      <div className={`wrap grid items-center gap-x-10 gap-y-8 pt-8 sm:pt-12 ${plate ? "nav:grid-cols-12 nav:py-14" : "pb-12 nav:py-16"}`}>
        <div className={plate ? "nav:col-span-6" : "max-w-3xl"}>
          <nav aria-label="Breadcrumb" className="text-sm text-fog">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link prefetch={false} href="/" className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-mist">{crumb}</li>
            </ol>
          </nav>
          <h1 className="t-hero mt-3 text-white">{title}</h1>
          <p className="t-lede mt-5 max-w-[34rem] text-mist">{lede}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {direct ? null : <QuoteButton className="sm:ml-2" />}
            <CallButton />
            {direct ? <TextButton /> : null}
          </div>
        </div>
        {plate ? (
          <div className="min-w-0 nav:col-span-6">
            <div className="lean-l relative mr-[calc(var(--edge)*-1)]">
              <Img
                base={plate.base}
                variant="c43"
                sizes="(min-width: 72rem) 52vw, calc(100vw - 1.25rem)"
                alt={plate.alt}
                className="absolute inset-0 h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Included({ heading, items, id }: { heading: string; items: readonly string[]; id: string }) {
  return (
    <div>
      <SectionHead id={id} title={heading} />
      <ul className="mt-7 grid gap-x-10 border-t border-bone sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex min-h-[3.25rem] items-center gap-3 border-b border-bone py-3 text-[1.0625rem] font-semibold text-ink">
            <Nut className="text-[0.95em]" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Know({ heading, items, id }: { heading: string; items: readonly { term: string; text: string }[]; id: string }) {
  return (
    <div>
      <SectionHead id={id} title={heading} />
      <dl className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.term}>
            <dt className="t-h3 text-[color:var(--head)]">{it.term}</dt>
            <dd className="mt-2 leading-relaxed">{it.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Steps({ heading, items, id }: { heading: string; items: readonly string[]; id: string }) {
  return (
    <div>
      <SectionHead id={id} title={heading} />
      <ol className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-3">
        {items.map((it, i) => (
          <li key={it} className="border-t-2 border-[color:var(--nut)] pt-4">
            <span className="font-display text-3xl font-extrabold text-[color:var(--head)]">{i + 1}</span>
            <p className="mt-2 text-[1.0625rem] leading-relaxed">{it}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function PhotoRow({ photos }: { photos: readonly Photo[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-3 sm:gap-3">
      {photos.map((p) => (
        <li key={p.base}>
          <Img
            base={p.base}
            variant="c43"
            sizes="(min-width: 80rem) 395px, (min-width: 40rem) 33vw, calc(100vw - 2.5rem)"
            alt={p.alt}
            className="aspect-[4/3] w-full object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

export function PullQuote({ quote }: { quote: { text: string; by: string; source: string } }) {
  return (
    <figure className="max-w-3xl border-l-4 border-[color:var(--nut)] pl-5 sm:pl-7">
      <blockquote className="text-[1.3125rem] font-semibold leading-snug text-[color:var(--head)] sm:text-2xl">“{quote.text}”</blockquote>
      <figcaption className="mt-3">
        <span className="font-bold text-[color:var(--head)]">{quote.by}</span>
        <span> · {quote.source}</span>
      </figcaption>
    </figure>
  );
}

export function Faq({ items, id, heading = "Questions people ask" }: { items: readonly { q: string; a: string }[]; id: string; heading?: string }) {
  return (
    <div>
      <SectionHead id={id} title={heading} />
      <ul className="mt-7 max-w-3xl border-t border-bone">
        {items.map((f) => (
          <li key={f.q} className="border-b border-bone">
            <details className="group">
              <summary className="flex min-h-[3.5rem] list-none items-center justify-between gap-4 py-3 text-[1.0625rem] font-bold text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <Nut className="shrink-0 -rotate-[60deg] text-lg group-open:rotate-0" />
              </summary>
              <p className="pb-5 leading-relaxed">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Related({ exclude }: { exclude: string }) {
  const others = site.services.filter((s) => s.slug !== exclude);
  return (
    <nav aria-label="Other services" className="band-white border-y border-bone">
      <ul className="wrap grid sm:grid-cols-3">
        {others.map((s, i) => (
          <li key={s.href} className={`border-bone ${i > 0 ? "border-t sm:border-l sm:border-t-0" : ""}`}>
            <Link prefetch={false} href={s.href} className={`group flex min-h-[4.5rem] items-center justify-between gap-4 py-4 text-lg font-bold text-ink ${i > 0 ? "sm:pl-6" : ""} sm:pr-6`}>
              {s.title}
              <Nut go className="text-lg" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function BeforeAfter({
  heading,
  before,
  after,
  id,
}: {
  heading: string;
  id: string;
  before: Photo & { label: string; caption: string };
  after: Photo & { label: string; caption: string };
}) {
  return (
    <div>
      <SectionHead id={id} title={heading} />
      <div className="mt-7 grid gap-5">
        {[before, after].map((p) => (
          <figure key={p.base}>
            <Img
              base={p.base}
              variant="s"
              sizes="(min-width: 80rem) 1184px, calc(100vw - 2.5rem)"
              alt={p.alt}
              className="aspect-[10/3] w-full object-cover"
            />
            <figcaption className="mt-2 flex flex-wrap items-baseline gap-x-3">
              <span className="t-label text-[color:var(--nut)]">{p.label}</span>
              <span>{p.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

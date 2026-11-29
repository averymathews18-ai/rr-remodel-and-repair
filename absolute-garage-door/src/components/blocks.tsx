import Link from "next/link";
import { site } from "@/lib/site";
import type { Photo, Quote, Qa } from "@/lib/site";
import { Img } from "./ui/Img";
import { Nut } from "./ui/Nut";
import { SectionHead } from "./ui/Heading";
import { QuoteButton, CallButton, TextButton } from "./ui/Cta";

/* The parts the inner pages are made from. Each service page puts them in
   its own order around its own facts and photographs, so no two pages are
   the same page with the nouns swapped. */

const rise = (ms = 0) => ({ "data-rise": "", style: { "--d": `${ms}ms` } as React.CSSProperties });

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
    <section className="band-ink relative overflow-clip">
      {plate ? (
        <div className="lead-photo relative h-[54vw] max-h-[21rem] min-h-[13rem] nav:absolute nav:inset-y-0 nav:right-0 nav:h-auto nav:max-h-none nav:w-[52%]">
          <div className="lean">
            <Img
              base={plate.base}
              variant="c43"
              sizes="(min-width: 72rem) 52vw, (max-width: 40rem) 92vw, 100vw"
              alt={plate.alt}
              className="h-full w-full object-cover"
              priority
            />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink to-transparent nav:hidden" />
          </div>
        </div>
      ) : null}
      <div className="wrap relative">
        <div className={plate ? "pb-10 pt-5 sm:pt-7 nav:flex nav:min-h-[31rem] nav:w-[51%] nav:flex-col nav:justify-center nav:py-16" : "max-w-3xl pb-12 pt-7 nav:py-20"}>
          <nav aria-label="Breadcrumb" className="text-sm text-fog">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link prefetch={false} href="/" className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-mist">{crumb}</li>
            </ol>
          </nav>
          <h1 className="t-hero mt-2 text-white nav:text-[3.5rem]">{title}</h1>
          <p className="t-lede mt-5 max-w-[32rem] text-mist">{lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {direct ? null : <QuoteButton className="sm:ml-2" />}
            <CallButton />
            {direct ? <TextButton /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* a checked list of what is done, in their own service words */
export function Included({ heading, items, id }: { heading: string; items: readonly string[]; id: string }) {
  return (
    <div {...rise()}>
      <SectionHead id={id} title={heading} />
      <ul className="mt-8 grid gap-x-12 border-t border-[color:var(--rule)] sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex min-h-[3.5rem] items-center gap-3.5 border-b border-[color:var(--rule)] py-3 text-[1.0625rem] font-semibold text-[color:var(--head)]">
            <Nut className="text-[0.95em]" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* three things worth knowing, as plain definitions */
export function Know({ heading, items, id }: { heading: string; items: readonly { term: string; text: string }[]; id: string }) {
  return (
    <div {...rise()}>
      <SectionHead id={id} title={heading} />
      <dl className="mt-8 grid gap-x-10 gap-y-0 border-t border-[color:var(--rule)] sm:grid-cols-3 sm:border-t-0">
        {items.map((it) => (
          <div key={it.term} className="border-b border-[color:var(--rule)] py-6 sm:border-b-0 sm:border-t-2 sm:border-[color:var(--nut)] sm:py-5">
            <dt className="t-h3 text-[color:var(--head)]">{it.term}</dt>
            <dd className="mt-2 leading-relaxed">{it.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Steps({ heading, items, id }: { heading: string; items: readonly { title: string; text: string }[]; id: string }) {
  return (
    <div {...rise()}>
      <SectionHead id={id} title={heading} />
      <ol className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.title} className="flex gap-5 sm:block">
            <span className="font-display text-[2.75rem] font-[760] leading-none tracking-[-0.03em] text-[color:var(--nut)] sm:text-[3.5rem]">{i + 1}</span>
            <div className="sm:mt-4 sm:border-t sm:border-[color:var(--rule)] sm:pt-4">
              <h3 className="t-h3 text-[color:var(--head)]">{it.title}</h3>
              <p className="mt-1.5 leading-relaxed">{it.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* three photographs with what each one is */
export function PhotoTrio({ photos }: { photos: readonly Photo[] }) {
  return (
    <ul className="grid gap-x-4 gap-y-6 sm:grid-cols-3">
      {photos.map((p, i) => (
        <li key={p.base} {...rise(i * 90)} className="group">
          <figure>
            <div className="zoom">
              <Img
                base={p.base}
                variant="c43"
                sizes="(min-width: 82rem) 400px, (min-width: 40rem) 33vw, calc(100vw - 2.5rem)"
                alt={p.alt}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            {p.caption ? <figcaption className="mt-3 font-semibold text-[color:var(--head)]">{p.caption}</figcaption> : null}
          </figure>
        </li>
      ))}
    </ul>
  );
}

/* a photograph beside a short block of words; `flip` puts the words first */
export function Split({
  photo,
  variant = "c43",
  flip = false,
  children,
}: {
  photo: Photo;
  variant?: "c43" | "p";
  flip?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-x-14 gap-y-7 nav:grid-cols-12">
      <figure {...rise()} className={`group nav:col-span-6 ${flip ? "nav:order-2" : ""}`}>
        <div className="zoom">
          <Img
            base={photo.base}
            variant={variant}
            sizes="(min-width: 82rem) 610px, (min-width: 72rem) 46vw, calc(100vw - 2.5rem)"
            alt={photo.alt}
            className={`${variant === "p" ? "aspect-[4/5]" : "aspect-[4/3]"} w-full object-cover`}
          />
        </div>
      </figure>
      <div {...rise(90)} className="nav:col-span-6">{children}</div>
    </div>
  );
}

export function QuoteCards({ quotes }: { quotes: readonly Quote[] }) {
  if (quotes.length === 1) {
    const q = quotes[0];
    return (
      <figure {...rise()} className="max-w-3xl border-l-4 border-[color:var(--nut)] pl-5 sm:pl-8">
        <blockquote className="font-display text-[1.375rem] font-[640] leading-snug tracking-[-0.015em] text-[color:var(--head)] sm:text-[1.75rem]">“{q.text}”</blockquote>
        <figcaption className="mt-4">
          <span className="font-bold text-[color:var(--head)]">{q.by}</span>
          <span className="text-[color:var(--soft)]"> · {q.source}</span>
        </figcaption>
      </figure>
    );
  }
  return (
    <ul className={`grid gap-4 ${quotes.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {quotes.map((q, i) => (
        <li key={q.by} {...rise(i * 90)} className="card band-white p-6 nav:p-8">
          <figure className="flex h-full flex-col justify-between gap-6">
            <blockquote className="text-[1.0625rem] leading-relaxed text-ink sm:text-lg">“{q.text}”</blockquote>
            <figcaption className="border-t-2 border-green-ink pt-3">
              <span className="block font-bold text-ink">{q.by}</span>
              <span className="text-[0.9375rem] text-graphite">{q.source}</span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items, id, heading = site.faqHeading }: { items: readonly Qa[]; id: string; heading?: string }) {
  return (
    <div className="grid gap-x-14 gap-y-7 nav:grid-cols-12">
      <div {...rise()} className="nav:col-span-4">
        <SectionHead id={id} title={heading} />
        <p className="mt-4 text-[color:var(--soft)]">
          {site.faqNote} <a className="font-semibold text-[color:var(--head)] underline underline-offset-4" href={site.phoneHref}>Call {site.phoneDisplay}</a>.
        </p>
      </div>
      <ul {...rise(90)} className="border-t border-[color:var(--rule)] nav:col-span-8">
        {items.map((f) => (
          <li key={f.q} className="border-b border-[color:var(--rule)]">
            <details className="qa group">
              <summary className="flex min-h-[4rem] list-none items-center justify-between gap-5 py-4 text-[1.0625rem] font-bold text-[color:var(--head)] [&::-webkit-details-marker]:hidden sm:text-lg">
                {f.q}
                <Nut className="shrink-0 text-xl" />
              </summary>
              <p className="max-w-2xl pb-6 text-[1.0625rem] leading-relaxed">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Related({ exclude }: { exclude: string }) {
  const others = site.services.items.filter((s) => s.slug !== exclude);
  return (
    <nav aria-label="Other services" className="band-white border-y border-bone">
      <ul className="wrap grid sm:grid-cols-3">
        {others.map((s, i) => (
          <li key={s.href} className={`border-bone ${i > 0 ? "border-t sm:border-l sm:border-t-0" : ""}`}>
            <Link
              prefetch={false}
              href={s.href}
              className={`group flex min-h-[5rem] items-center justify-between gap-4 py-4 font-display text-lg font-[690] tracking-[-0.01em] text-ink transition-colors duration-150 hover:text-green-ink ${i > 0 ? "sm:pl-7" : ""} sm:pr-7`}
            >
              {s.title}
              <Nut go className="text-xl" />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function BeforeAfter({
  heading,
  body,
  before,
  after,
  id,
}: {
  heading: string;
  body?: string;
  id: string;
  before: Photo & { label: string; caption: string };
  after: Photo & { label: string; caption: string };
}) {
  return (
    <div>
      <SectionHead id={id} title={heading} />
      {body ? <p className="t-lede mt-5 max-w-3xl">{body}</p> : null}
      <div className="mt-8 grid gap-6">
        {[before, after].map((p, i) => (
          <figure key={p.base} {...rise(i * 90)}>
            <Img
              base={p.base}
              variant="s"
              sizes="(min-width: 82rem) 1216px, calc(100vw - 2.5rem)"
              alt={p.alt}
              className="aspect-[10/3] w-full object-cover"
            />
            <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3">
              <span className="t-label text-[color:var(--nut)]">{p.label}</span>
              <span>{p.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

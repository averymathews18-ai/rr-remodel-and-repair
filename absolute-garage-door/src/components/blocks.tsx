import Link from "next/link";
import { site } from "@/lib/site";
import type { Photo, Quote, Qa } from "@/lib/site";
import { Img } from "./ui/Img";
import { Nut } from "./ui/Nut";
import { SectionHead } from "./ui/Heading";
import { QuoteButton, CallButton, TextButton, EmailButton, GoLink } from "./ui/Cta";

/* The parts the inner pages are made from. Each service page puts them in
   its own order around its own facts and photographs, so no two pages are
   the same page with the nouns swapped. */

const rise = (ms = 0) => ({ "data-rise": "", style: { "--d": `${ms}ms` } as React.CSSProperties });

/* THE PAGE HERO. The page's own photograph fills the right of the band
   and dissolves into ink toward the words, with the header on top of it.
   The words sit low, the way a caption sits under a picture: where you
   are, a short green bar on the wordmark's lean, what the page is about,
   the headline, one paragraph and the two ways to get in touch.

   About swaps the plate for a framed photograph of the owner and his
   family, shown whole. On a phone a plate comes first and dissolves
   downward, and the words start on the dissolve. */
const step = (i: number) => ({ style: { "--i": i } as React.CSSProperties });

export function PageHero({
  title,
  lede,
  eyebrow,
  plate,
  plateVariant = "c43",
  portrait,
  crumb,
  cta,
  direct = false,
}: {
  title: string;
  lede: string;
  /** what the page is about, in the words people search for */
  eyebrow?: string;
  plate?: Photo;
  plateVariant?: "c43" | "w";
  /** a framed photograph shown whole, instead of a plate */
  portrait?: { photo: Photo; caption: string };
  crumb: string;
  /** the page's own wording of the primary action */
  cta?: { label: string; href: string };
  /** on the contact page the form is right below, so the hero offers call, text and email instead */
  direct?: boolean;
}) {
  return (
    <section className="hero on-photo">
      {plate ? (
        <div className="hero-photo relative h-[62vw] max-h-[25rem] nav:absolute nav:inset-y-0 nav:right-0 nav:h-auto nav:max-h-none nav:w-[64%]">
          <Img
            base={plate.base}
            variant={plateVariant}
            sizes="(min-width: 72rem) 64vw, (max-width: 40rem) 92vw, 100vw"
            alt={plate.alt}
            className="hero-fade h-full w-full object-cover"
            priority
          />
          <span aria-hidden className="hero-top" />
          <span aria-hidden className="hero-foot nav:hidden" />
        </div>
      ) : null}
      <div className={`wrap relative ${portrait ? "nav:grid nav:grid-cols-12 nav:items-end nav:gap-x-14" : ""}`}>
        <div
          className={`hero-in pb-10 nav:flex nav:flex-col nav:justify-end nav:pb-16 nav:pt-[calc(var(--header-h)+3rem)] ${
            plate ? "-mt-14 sm:-mt-20 nav:mt-0 nav:min-h-[35rem] nav:max-w-[40rem]" : "pt-[calc(var(--header-h)+1.75rem)]"
          } ${portrait ? "nav:col-span-7 nav:min-h-[35rem]" : ""} ${!plate && !portrait ? "nav:min-h-[24rem] nav:max-w-[44rem]" : ""}`}
        >
          <nav {...step(0)} aria-label="Breadcrumb" className="text-sm text-mist">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link prefetch={false} href="/" className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-semibold text-white">{crumb}</li>
            </ol>
          </nav>
          <span {...step(1)} aria-hidden className="kicker mt-3" />
          {/* ONE <h1> holding two lines: the label, which says what the page
              is about in the words people search for, and the headline. They
              look exactly as they did as two elements; a search engine and a
              screen reader now read them as the page's one heading. */}
          <h1 className={eyebrow ? "mt-4" : "mt-5"}>
            {eyebrow ? (
              <span {...step(1)} className="t-label block text-mist">
                {eyebrow}
                <span className="sr-only">: </span>
              </span>
            ) : null}
            <span {...step(2)} className={`t-hero block text-white nav:text-[clamp(2.5rem,3.5vw,3.25rem)] ${eyebrow ? "mt-3" : ""}`}>{title}</span>
          </h1>
          <p {...step(3)} className="t-lede mt-5 max-w-[34rem] text-mist">{lede}</p>
          <div {...step(4)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            {direct ? null : <QuoteButton label={cta?.label} href={cta?.href} className="sm:ml-2" />}
            <CallButton />
            {direct ? <TextButton /> : null}
            {direct ? <EmailButton /> : null}
          </div>
        </div>
        {portrait ? (
          <figure {...step(3)} className="hero-in pb-10 nav:col-span-5 nav:pb-16">
            <div className="relative mx-auto max-w-[26rem] nav:mx-0 nav:ml-auto">
              <span aria-hidden className="absolute -left-3 -top-3 h-16 w-16 border-l-4 border-t-4 border-green" />
              <Img
                base={portrait.photo.base}
                variant="sq"
                sizes="(min-width: 40rem) 416px, 50vw"
                alt={portrait.photo.alt}
                className="relative aspect-square w-full object-cover"
                priority
              />
            </div>
            <figcaption className="mx-auto mt-3 max-w-[26rem] text-[0.9375rem] text-mist nav:mx-0 nav:ml-auto">{portrait.caption}</figcaption>
          </figure>
        ) : null}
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
            <span className="font-display text-[2.25rem] font-extrabold leading-none tracking-[-0.03em] text-[color:var(--nut)] sm:text-[2.75rem]">{String(i + 1).padStart(2, "0")}</span>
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
        {photo.caption ? <figcaption className="mt-3 text-[0.9375rem] text-[color:var(--soft)]">{photo.caption}</figcaption> : null}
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

export function Faq({
  items,
  id,
  heading = site.faqHeading,
  area = true,
}: {
  items: readonly Qa[];
  id: string;
  heading?: string;
  /** also point to the service area page; off on that page itself */
  area?: boolean;
}) {
  return (
    <div className="grid gap-x-14 gap-y-7 nav:grid-cols-12">
      <div {...rise()} className="nav:col-span-4">
        <SectionHead id={id} title={heading} />
        <p className="mt-4 text-[color:var(--soft)]">
          {site.faqNote} <a className="font-semibold text-[color:var(--head)] underline underline-offset-4" href={site.phoneHref}>Call {site.phoneDisplay}</a>.
        </p>
        {area ? (
          <p className="mt-4 text-[color:var(--soft)]">
            {site.areaLine}
            <GoLink href={site.areaLink.href} className="flex w-fit">{site.areaLink.label}</GoLink>
          </p>
        ) : null}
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

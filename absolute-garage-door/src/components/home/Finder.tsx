"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { site, sms } from "@/lib/site";
import { Img } from "../ui/Img";
import { Nut } from "../ui/Nut";
import { SectionHead } from "../ui/Heading";

/* THE PROBLEM GUIDE.
   Six common garage door problems. Each answers with its likely cause and,
   where one exists, the company's own photograph of that repair. Every
   answer ends in a next step: Schedule Service (the form, with the problem
   already filled in), the phone number, or a text.

   It is a guide, not a diagnosis, and the visible note says so. */

type Item = (typeof site.finder.items)[number];

/* On a phone the six choices come first and the answer opens when one is
   tapped, so nobody scrolls past an answer to a question they did not ask.
   The stylesheet does the hiding (no flash before the script runs); this
   only keeps aria-pressed honest. */
const PHONE = "(max-width: 39.99rem)";
const watchPhone = (cb: () => void) => {
  const m = window.matchMedia(PHONE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

function SensorsDrawing() {
  /* A code drawing, because there is no photograph of this one. Heavy line
     for the opening, fine line for the door, green only for the beam. */
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Drawing of a garage door opening with a safety sensor low on each side and a beam between them" className="h-full w-full">
      <path d="M22 252h356" stroke="#9aa3ab" strokeWidth="3" />
      <path d="M72 252V52h256v200" fill="none" stroke="#c7ccd1" strokeWidth="5" strokeLinejoin="miter" />
      <path d="M75 82h250M75 110h250M75 138h250" stroke="#55606a" strokeWidth="1.5" />
      <path d="M75 140h250" stroke="#9aa3ab" strokeWidth="3" />
      <rect x="54" y="218" width="16" height="22" fill="#101316" stroke="#c7ccd1" strokeWidth="2.5" />
      <rect x="330" y="218" width="16" height="22" fill="#101316" stroke="#c7ccd1" strokeWidth="2.5" />
      <path d="M78 229h244" stroke="#5ef903" strokeWidth="3" strokeDasharray="9 7" />
      <circle cx="62" cy="229" r="3.5" fill="#5ef903" />
      <circle cx="338" cy="229" r="3.5" fill="#5ef903" />
    </svg>
  );
}

function Media({ item }: { item: Item }) {
  if ("photo" in item) {
    return (
      <figure>
        <Img
          base={item.photo.base}
          variant="c43"
          sizes="(min-width: 72rem) 340px, (min-width: 40rem) 42vw, calc(100vw - 5rem)"
          alt={item.photo.alt}
          className="aspect-[4/3] w-full object-cover"
        />
        <figcaption className="mt-2 text-sm text-graphite">{item.caption}</figcaption>
      </figure>
    );
  }
  if ("diagram" in item) {
    return (
      <figure>
        <div className="aspect-[4/3] w-full bg-ink p-5">
          <SensorsDrawing />
        </div>
        <figcaption className="mt-2 text-sm text-graphite">{item.caption}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="flex aspect-[4/3] w-full flex-col justify-center bg-ink p-6 sm:p-7">
      <blockquote className="text-lg font-semibold leading-snug text-white">“{item.quote.text}”</blockquote>
      <figcaption className="mt-3 text-sm text-fog">
        {item.quote.by}, {item.quote.source}
      </figcaption>
    </figure>
  );
}

export function Finder({ headingLevel = "h2", page = "home" }: { headingLevel?: "h2" | "h3"; page?: "home" | "repair" }) {
  const { finder } = site;
  const head = finder[page];
  const [id, setId] = useState<string>(finder.items[0].id);
  const [touched, setTouched] = useState(false);
  const phone = useSyncExternalStore(watchPhone, () => window.matchMedia(PHONE).matches, () => false);
  const item = finder.items.find((i) => i.id === id) ?? finder.items[0];
  const shut = phone && !touched;

  function pick(next: string) {
    setId(next);
    setTouched(true);
    if (phone) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => document.getElementById("finder-result")?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" }));
    }
  }

  return (
    <section id="finder" data-touched={touched ? "" : undefined} className="band-white sect" aria-labelledby="finder-h">
      <div className="wrap grid gap-x-10 gap-y-8 nav:grid-cols-12">
        <div className="nav:col-span-5">
          <SectionHead id="finder-h" as={headingLevel} title={head.headline} lede={head.lede} />
          <ul className="mt-7 grid grid-cols-1 border-t border-bone sm:grid-cols-2 nav:grid-cols-1">
            {finder.items.map((opt) => (
              <li key={opt.id} className="border-b border-bone sm:odd:border-r nav:odd:border-r-0">
                <button
                  type="button"
                  aria-pressed={opt.id === id && !shut}
                  aria-controls="finder-result"
                  onClick={() => pick(opt.id)}
                  className={`pick flex min-h-[3.25rem] w-full items-center gap-3 px-3 text-left text-[1.0625rem] font-semibold transition-colors duration-150 ${opt.id === id ? "is-on" : ""}`}
                >
                  <Nut className="text-[1.05em]" />
                  {opt.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="finder-out nav:col-span-7">
          <div id="finder-result" aria-live="polite" className="card band-white grid gap-x-7 gap-y-5 p-5 sm:grid-cols-[46%_1fr] sm:p-7">
            <Media key={item.id} item={item} />
            <div>
              <p className="t-label text-green-ink">{item.fix}</p>
              <p className="t-h3 mt-2 text-[1.375rem] text-ink sm:text-2xl">{item.answer}</p>
              <p className="mt-3 leading-relaxed">{item.detail}</p>
              <div className="mt-5 flex flex-col gap-3">
                <Link prefetch={false} href={`/contact/?need=${item.id}`} className="btn-quote sm:ml-2 sm:self-start">
                  {site.cta.schedule}
                  <Nut go />
                </Link>
                <a href={site.phoneHref} className="btn-line sm:self-start">
                  <Phone aria-hidden size={18} strokeWidth={2.4} />
                  {site.cta.call}
                </a>
                {site.textEnabled ? (
                  <a href={sms(item.text)} className="link-go self-start text-ink">
                    {finder.textLink}
                    <Nut go />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm text-graphite">{finder.note}</p>
        </div>
      </div>
    </section>
  );
}

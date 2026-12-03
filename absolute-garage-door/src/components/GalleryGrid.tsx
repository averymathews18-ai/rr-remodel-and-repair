"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { site } from "@/lib/site";
import { Img, srcSetOf, imgUrl } from "./ui/Img";

/* THE PROJECT GALLERY. Every photograph at its own proportions, so a tall
   dock door stays tall. Filters narrow the set by kind of work, and a
   photograph opens larger with previous and next.

   The larger view is a native <dialog>: the browser keeps focus inside it,
   Escape closes it, and focus returns to the photograph that opened it.
   Left and right arrow keys step through the photographs on show. */
type Photo = (typeof site.gallery.photos)[number];
type FilterId = (typeof site.gallery.filters)[number]["id"];

export function GalleryGrid() {
  const { photos, filters } = site.gallery;
  const [filter, setFilter] = useState<FilterId>("all");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const shown: readonly Photo[] = filter === "all" ? photos : photos.filter((p) => (p.tags as readonly string[]).includes(filter));
  const current = open === null ? null : shown[open];

  const go = (d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  /* the page behind stays still while a photograph is open */
  useEffect(() => {
    if (open === null) return;
    const root = document.documentElement;
    const was = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = was;
    };
  }, [open]);

  function close() {
    setOpen(null);
    opener.current?.focus();
  }

  return (
    <>
      <div className="wrap">
        <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2 pb-6 sm:pb-8">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`min-h-11 border-2 px-4 font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.05em] transition-colors duration-150 ${
                filter === f.id ? "border-green bg-green text-ink" : "border-steel text-mist hover:border-white hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {shown.length} {shown.length === 1 ? "project" : "projects"} shown
        </p>
      </div>

      <ul className="wrap masonry">
        {shown.map((ph, i) => (
          <li key={ph.base}>
            <figure>
              <button
                type="button"
                onClick={(e) => {
                  opener.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`View larger: ${ph.caption}`}
                className="group block w-full cursor-zoom-in text-left"
              >
                <div className="zoom">
                  <Img
                    base={ph.base}
                    variant="t"
                    sizes="(min-width: 82rem) 400px, (min-width: 64rem) 31vw, 48vw"
                    alt={ph.alt}
                    className="h-auto w-full"
                    eager={i < 3}
                  />
                </div>
              </button>
              <figcaption className="pt-1.5 text-sm text-mist sm:pt-2 sm:text-[0.9375rem]">{ph.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Project photograph"
        onClose={() => setOpen(null)}
        onCancel={() => opener.current?.focus()}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="lightbox"
      >
        {current ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
              <p className="text-sm font-semibold text-mist">
                {(open ?? 0) + 1} of {shown.length}
              </p>
              <button type="button" onClick={close} autoFocus className="inline-flex min-h-11 items-center gap-2 px-2 font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.05em] text-white hover:text-green">
                Close
                <X aria-hidden size={20} strokeWidth={2.6} />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={current.base}
                src={imgUrl(current.base, "t")}
                srcSet={srcSetOf(current.base, "t")}
                sizes="(min-width: 64rem) 80vw, 96vw"
                alt={current.alt}
                className="max-h-full max-w-full object-contain"
              />
              <button type="button" onClick={() => go(-1)} aria-label="Previous photograph" className="lightbox-nav left-1 sm:left-3">
                <ChevronLeft aria-hidden size={26} strokeWidth={2.6} />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photograph" className="lightbox-nav right-1 sm:right-3">
                <ChevronRight aria-hidden size={26} strokeWidth={2.6} />
              </button>
            </div>
            <p className="px-4 py-4 text-center font-semibold text-white sm:px-6">{current.caption}</p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}

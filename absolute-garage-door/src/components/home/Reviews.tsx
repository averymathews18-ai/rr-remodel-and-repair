import { site } from "@/lib/site";
import { SectionHead } from "../ui/Heading";

/* REVIEWS. One is set large on ink; the others sit beside it as cards, so
   they do not all speak at the same volume. (On a phone the featured one
   is the first card of the row instead, which is why it is written twice
   below: only one of the two is ever displayed.) Every one is whole and
   unedited, with the customer's name and where it was posted. No star
   rating is drawn, because none of these reviews carries one. On a phone
   the cards are one row you swipe. */
export function Reviews() {
  const { reviews } = site;
  const f = reviews.featured;
  return (
    <section className="band-paper sect" aria-labelledby="reviews-h">
      <div className="wrap">
        <SectionHead id="reviews-h" title={reviews.headline} lede={reviews.lede} />
        <div className="mt-7 grid gap-5 sm:mt-9 nav:mt-12 nav:grid-cols-12">
          <figure data-rise className="band-ink hidden flex-col justify-between gap-8 p-7 sm:flex sm:p-10 nav:col-span-5">
            <blockquote className="font-display text-[1.25rem] font-bold leading-snug tracking-[-0.02em] text-white sm:text-[1.5rem]">“{f.text}”</blockquote>
            <figcaption className="border-t-2 border-green pt-4">
              <span className="block font-bold text-white">{f.by}</span>
              <span className="text-[0.9375rem] text-fog">{f.source}</span>
            </figcaption>
          </figure>
          <ul data-rise style={{ "--d": "90ms" } as React.CSSProperties} className="snap-row sm:mx-0 sm:block sm:columns-2 sm:gap-5 sm:overflow-visible sm:px-0 nav:col-span-7">
            <li className="band-ink flex flex-col justify-between p-6 sm:hidden">
              <figure className="flex h-full flex-col justify-between gap-5">
                <blockquote className="font-display text-[1.0625rem] font-bold leading-snug tracking-[-0.015em] text-white">“{f.text}”</blockquote>
                <figcaption className="border-t-2 border-green pt-3">
                  <span className="block font-bold text-white">{f.by}</span>
                  <span className="text-[0.9375rem] text-fog">{f.source}</span>
                </figcaption>
              </figure>
            </li>
            {reviews.list.map((r) => (
              <li key={r.by} className="card flex flex-col justify-between p-6 sm:mb-5 sm:break-inside-avoid">
                <figure className="flex h-full flex-col justify-between gap-5">
                  <blockquote className="leading-relaxed text-ink">“{r.text}”</blockquote>
                  <figcaption className="border-t-2 border-green-ink pt-3">
                    <span className="block font-bold text-ink">{r.by}</span>
                    <span className="text-[0.9375rem] text-graphite">{r.source}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

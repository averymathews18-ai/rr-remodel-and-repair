import { site } from "@/lib/site";
import { SectionHead } from "../ui/Heading";

/* REVIEWS as cards, whole and unedited, each with the customer's name and
   where it was posted. No star rating is drawn, because none of these
   reviews carries one. On a phone the cards are one row you swipe; above
   that they pack into columns, so a long review and a short one both sit
   naturally. */
export function Reviews() {
  const { reviews } = site;
  return (
    <section className="band-paper sect" aria-labelledby="reviews-h">
      <div className="wrap">
        <SectionHead id="reviews-h" title={reviews.headline} lede={reviews.lede} />
        <ul data-rise className="snap-row mt-7 sm:mx-0 sm:mt-9 sm:block sm:columns-2 sm:gap-5 sm:overflow-visible sm:px-0 nav:mt-12 nav:columns-3">
          {reviews.list.map((r) => (
            <li key={r.by} className="card flex flex-col justify-between p-6 sm:mb-5 sm:break-inside-avoid nav:p-7">
              <figure className="flex h-full flex-col justify-between gap-6">
                <blockquote className="text-[1.0625rem] leading-relaxed text-ink">“{r.text}”</blockquote>
                <figcaption className="border-t-2 border-green-ink pt-3">
                  <span className="block font-bold text-ink">{r.by}</span>
                  <span className="text-[0.9375rem] text-graphite">{r.source}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

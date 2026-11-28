import { site } from "@/lib/site";
import { SectionHead } from "../ui/Heading";

/* TEMPLATE BREAK 3: no star cards and no carousel. Real words from named
   customers, set as a ledger with the place each one was posted. No star
   rating appears because none of these reviews carries one. */
export function Reviews() {
  const { reviews } = site;
  return (
    <section className="band-paper sect" aria-labelledby="reviews-h">
      <div className="wrap grid gap-x-12 gap-y-8 nav:grid-cols-12">
        <div className="nav:col-span-5">
          <SectionHead id="reviews-h" title={reviews.headline} />
          <figure className="mt-7">
            <blockquote className="text-[1.375rem] font-semibold leading-snug text-ink sm:text-[1.625rem]">
              “{reviews.featured.text}”
            </blockquote>
            <figcaption className="mt-4">
              <span className="font-bold text-ink">{reviews.featured.by}</span>
              <span className="text-graphite"> · {reviews.featured.source}</span>
            </figcaption>
          </figure>
        </div>
        <ul className="border-t border-bone nav:col-span-7">
          {reviews.list.map((r, i) => (
            <li key={r.by} className={`border-b border-bone py-5 sm:py-6 ${i >= 2 ? "hidden sm:block" : ""}`}>
              <figure>
                <blockquote className="text-[1.0625rem] leading-relaxed text-slate">“{r.text}”</blockquote>
                <figcaption className="mt-2 text-[0.9375rem]">
                  <span className="font-bold text-ink">{r.by}</span>
                  <span className="text-graphite"> · {r.source}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { site } from "@/lib/site";

/* CREDIBILITY, set as type. One plain statement about who does the work,
   four facts that are each on their own site, and the brands they install
   as words. No icons in circles, no invented numbers. */
export function Trust() {
  const { trust, brands } = site;
  const names = [...brands.doors, ...brands.openers];
  return (
    <section className="band-white" aria-labelledby="trust-h">
      <div className="wrap grid gap-x-14 gap-y-5 py-10 sm:gap-y-6 sm:py-14 nav:grid-cols-12 nav:items-end nav:py-24">
        <div data-rise className="nav:col-span-6">
          <p className="t-label text-green-ink">{trust.label}</p>
          <h2 id="trust-h" className="t-h2 mt-4 nav:text-[2.25rem]">
            {trust.statement.split(/(?<=\.)\s+/).map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
          </h2>
        </div>
        <p data-rise style={{ "--d": "90ms" } as React.CSSProperties} className="t-lede measure text-graphite nav:col-span-6 nav:self-end nav:pb-1">
          {trust.body}
        </p>
      </div>
      <div className="border-t border-bone">
        <div className="wrap flex flex-col gap-x-10 gap-y-3 py-5 sm:py-6 nav:flex-row nav:items-center">
          <p className="t-label shrink-0 text-graphite">{trust.brandsLabel}</p>
          <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-1.5 font-display text-[1.0625rem] font-[690] tracking-[-0.01em] text-slate sm:text-xl">
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

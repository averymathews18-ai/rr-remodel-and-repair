import { site } from "@/lib/site";
import { Img, type ImgVariant } from "../ui/Img";
import { SectionHead } from "../ui/Heading";
import { GoLink } from "../ui/Cta";

/* THE WORK, large. Seven completed projects in one composed block: a tall lead,
   a wide one beside it, and five more under them. On a phone the wide frame
   leads and two smaller frames follow. Every frame names what it is. */
const cell = [
  "order-2 aspect-[4/3] sm:aspect-square nav:order-none nav:col-span-4 nav:row-span-2 nav:aspect-auto",
  "order-1 col-span-2 aspect-[16/10] nav:order-none nav:col-span-8 nav:aspect-auto",
  "order-3 aspect-[4/3] sm:aspect-square nav:order-none nav:col-span-4 nav:aspect-auto",
  "order-4 max-sm:hidden sm:aspect-square nav:order-none nav:col-span-4 nav:aspect-auto",
  "order-5 max-sm:hidden sm:aspect-square nav:order-none nav:col-span-4 nav:aspect-auto",
  "order-6 hidden nav:order-none nav:col-span-4 nav:block",
  "order-7 hidden nav:order-none nav:col-span-4 nav:block",
];
const sizes = [
  "(min-width: 72rem) 400px, 50vw",
  "(min-width: 72rem) 810px, 100vw",
  "(min-width: 72rem) 400px, 50vw",
  "(min-width: 72rem) 400px, 50vw",
  "(min-width: 72rem) 400px, 50vw",
  "400px",
  "400px",
];

export function RecentWork() {
  const { work } = site;
  return (
    <section className="band-ink sect" aria-labelledby="work-h">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead id="work-h" title={work.headline} lede={work.lede} />
          <GoLink href={work.link.href}>{work.link.label}</GoLink>
        </div>
        <ul data-rise className="mt-7 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-3 nav:mt-12 nav:grid-cols-12 nav:grid-rows-[19rem_19rem_17rem]">
          {work.tiles.map((t, i) => (
            <li key={t.base} className={`group relative overflow-hidden bg-coal ${cell[i]}`}>
              <div className="zoom absolute inset-0">
                <Img base={t.base} variant={t.variant as ImgVariant} sizes={sizes[i]} alt={t.alt} className="h-full w-full object-cover" />
              </div>
              <p className="absolute bottom-0 left-0 bg-ink/80 px-3 py-1.5 text-[0.8125rem] font-semibold text-white">{t.caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

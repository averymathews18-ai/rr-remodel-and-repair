import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { SectionHead } from "../ui/Heading";
import { GoLink } from "../ui/Cta";

/* Five real jobs. One leads at four times the area of the others. */
export function RecentWork() {
  const { work } = site;
  const tiles = work.tiles.slice(0, 5);
  return (
    <section className="band-ink sect" aria-labelledby="work-h">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead id="work-h" title={work.headline} lede={work.lede} />
          <GoLink href={work.link.href} className="text-white">{work.link.label}</GoLink>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:mt-10 sm:gap-3 nav:grid-cols-4">
          {tiles.map((t, i) => (
            <li key={t.base} className={i === 0 ? "relative col-span-2 aspect-[4/3] nav:row-span-2 nav:aspect-auto" : "relative aspect-[4/3]"}>
              <Img
                base={t.base}
                variant="c43"
                sizes={i === 0 ? "(min-width: 72rem) 590px, calc(100vw - 2.5rem)" : "(min-width: 72rem) 290px, 46vw"}
                alt={t.alt}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

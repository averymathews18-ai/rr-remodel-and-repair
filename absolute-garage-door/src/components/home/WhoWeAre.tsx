import { site } from "@/lib/site";
import { Img } from "../ui/Img";
import { SectionHead } from "../ui/Heading";
import { GoLink } from "../ui/Cta";

/* The knight, large, with the one green edge in the band: a rule on the
   wordmark's lean. The mascot is the supplied artwork, never redrawn. */
export function WhoWeAre() {
  const { who } = site;
  return (
    <section className="band-coal overflow-clip" aria-labelledby="who-h">
      <div className="wrap grid items-center gap-x-10 gap-y-5 py-10 sm:py-16 nav:grid-cols-12 nav:py-0">
        <div className="flex items-end gap-6 nav:col-span-5 nav:self-stretch">
          <Img
            base="knight"
            variant="l"
            sizes="(min-width: 72rem) 400px, 144px"
            alt=""
            className="h-auto w-28 sm:w-44 nav:-mb-10 nav:mt-12 nav:w-[25rem] nav:max-w-none"
          />
          <span aria-hidden className="slash hidden self-stretch nav:block" />
        </div>
        <div className="nav:col-span-7 nav:py-24">
          <SectionHead id="who-h" title={who.headline} />
          <div className="mt-5 space-y-3">
            {who.body.map((p) => (
              <p key={p} className="t-lede measure">{p}</p>
            ))}
          </div>
          <GoLink href={who.link.href} className="mt-5 text-white">{who.link.label}</GoLink>
        </div>
      </div>
    </section>
  );
}

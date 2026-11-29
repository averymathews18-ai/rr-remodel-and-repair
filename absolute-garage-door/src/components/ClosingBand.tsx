import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Img } from "./ui/Img";
import { Nut } from "./ui/Nut";
import { QuoteButton, TextButton } from "./ui/Cta";

/* Every route ends here: one question, the two buttons, and the phone
   number set large enough to read from across a garage.

   The picture is the company's own, looking out through an open shop door at a
   Minnesota winter. Phones get it whole, as its own block, with the words
   on ink underneath. From 640px up it is one band: the picture at full
   strength and a ground poured only under the copy on the left, where the
   frame is already the dark inside of the shop. */
export function ClosingBand({ headline = site.closing.headline, body = site.closing.body }: { headline?: string; body?: string }) {
  const { photo } = site.closing;
  return (
    <section className="on-photo relative isolate overflow-clip bg-ink" aria-labelledby="closing-h">
      <Img
        base={photo.base}
        variant="w"
        sizes="100vw"
        alt={photo.alt}
        className="h-36 w-full object-cover object-[50%_70%] sm:absolute sm:inset-0 sm:-z-20 sm:h-full sm:object-[50%_90%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink via-ink/88 to-ink/10 sm:block" />
      <div className="wrap grid gap-x-12 gap-y-8 py-10 sm:min-h-[27rem] sm:items-center sm:py-20 nav:grid-cols-12">
        <div className="nav:col-span-7">
          <h2 id="closing-h" className="t-h2 flex items-start gap-3 text-white">
            <Nut watch className="mt-[0.24em] text-[0.56em]" />
            <span>{headline}</span>
          </h2>
          <p className="t-lede mt-4 max-w-md text-white">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <QuoteButton className="sm:ml-2" />
            <TextButton />
          </div>
        </div>
        <div className="nav:col-span-5 nav:justify-self-end">
          <p className="t-label text-mist">{site.cta.callLabel}</p>
          <a
            href={site.phoneHref}
            className="group mt-2 inline-flex min-h-12 items-center gap-3 font-display text-[2rem] font-[760] tracking-[-0.02em] text-white transition-colors duration-150 hover:text-green sm:text-[2.75rem]"
          >
            <Phone aria-hidden className="h-[0.7em] w-[0.7em] text-green" strokeWidth={2.6} />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

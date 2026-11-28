import { site } from "@/lib/site";
import { Img } from "./ui/Img";
import { Nut } from "./ui/Nut";
import { QuoteButton, CallButton, TextButton } from "./ui/Cta";

/* Every route ends here. The picture is Alex's own: looking out through an
   open shop door at a Minnesota winter.

   Phones get the photograph whole, as its own block, with the words on ink
   underneath it. From 640px up the band is one piece: the picture at full
   strength, and a ground poured only under the copy column on the left,
   where the frame is already the dark inside of the shop. */
export function ClosingBand({ headline = site.closing.headline, body = site.closing.body }: { headline?: string; body?: string }) {
  const { photo } = site.closing;
  return (
    <section className="on-photo relative isolate overflow-clip bg-ink" aria-labelledby="closing-h">
      <Img
        base={photo.base}
        variant="w"
        sizes="100vw"
        alt={photo.alt}
        className="h-56 w-full object-cover object-[50%_70%] sm:absolute sm:inset-0 sm:-z-20 sm:h-full sm:object-[50%_90%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink via-ink/85 to-transparent sm:block" />
      <div className="wrap flex flex-col py-10 sm:min-h-[25rem] sm:justify-center sm:py-20">
        <h2 id="closing-h" className="t-h2 flex items-start gap-3 text-white">
          <Nut watch className="mt-[0.22em] text-[0.62em]" />
          <span>{headline}</span>
        </h2>
        <p className="t-lede mt-3 max-w-md text-white">{body}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <QuoteButton className="sm:ml-2" />
          <CallButton />
          <TextButton />
        </div>
      </div>
    </section>
  );
}

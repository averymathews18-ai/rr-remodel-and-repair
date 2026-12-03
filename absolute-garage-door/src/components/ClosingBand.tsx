import { site } from "@/lib/site";
import { Img } from "./ui/Img";
import { QuoteButton, CallButton, TextButton } from "./ui/Cta";

/* Every route ends here: the page's own headline, one sentence, and the
   two ways to act on it. The primary button carries the page's wording
   (an estimate, a commercial estimate, service); the second is always the
   phone number. The repair page adds a text button.

   The picture is the company's own, looking out through an open shop door
   at a Minnesota winter. Phones get it whole, as its own block, with the
   words on ink underneath. From 640px up it is one band: the picture at
   full strength and a ground poured only under the copy on the left. */
export function ClosingBand({
  headline = site.closing.headline,
  body = site.closing.body,
  primary,
  text = false,
}: {
  headline?: string;
  body?: string;
  primary?: { label: string; href: string };
  /** also offer a text, beside the call */
  text?: boolean;
}) {
  const { photo } = site.closing;
  return (
    <section className="on-photo relative isolate overflow-clip bg-ink" aria-labelledby="closing-h">
      <Img
        base={photo.base}
        variant="w"
        sizes="100vw"
        alt={photo.alt}
        className="h-32 w-full object-cover object-[50%_70%] sm:absolute sm:inset-0 sm:-z-20 sm:h-full sm:object-[50%_90%]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink via-ink/88 to-ink/10 sm:block" />
      <div className="wrap py-10 sm:flex sm:min-h-[25rem] sm:items-center sm:py-20">
        <div className="max-w-[44rem]">
          <span aria-hidden className="kicker" />
          <h2 id="closing-h" className="t-hero mt-5 text-white nav:text-[clamp(2.25rem,3.3vw,3.125rem)]">{headline}</h2>
          <p className="t-lede mt-4 max-w-xl text-white">{body}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <QuoteButton label={primary?.label} href={primary?.href} className="sm:ml-2" />
            <CallButton />
            {text ? <TextButton /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

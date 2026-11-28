import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { PageHero } from "./blocks";

/* Shared shell for the three legal pages. Plain and readable, one <h1>. */
export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} lede={intro} crumb={title} />
      <section className="band-paper sect">
        <article className="legal wrap">
          <p className="t-label text-graphite">Last updated {site.legal.lastUpdated}</p>
          <div className="mt-8 max-w-3xl space-y-9">{children}</div>
        </article>
      </section>
    </>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="t-h3 text-xl text-ink sm:text-[1.375rem]">{heading}</h2>
      <div className="mt-3 space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

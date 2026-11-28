import type { Metadata } from "next";
import { site } from "./site";

/* One place builds every route's head, so no page can ship without a
   unique title, a description, a self-referencing canonical and its own
   Open Graph pair. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.town}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
  };
}

/* noindex until Alex signs off and the build is run with
   NEXT_PUBLIC_INDEXABLE=true. A second site ranking for his name before
   launch would do him real damage. */
export const INDEXABLE = process.env.NEXT_PUBLIC_INDEXABLE === "true";

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { INDEXABLE } from "@/lib/meta";

export const dynamic = "force-static";

/* Closed until launch: a preview build tells every crawler to stay out,
   and each page also carries noindex. Built with NEXT_PUBLIC_INDEXABLE=true
   it opens the site and points at the sitemap. */
export default function robots(): MetadataRoute.Robots {
  if (!INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

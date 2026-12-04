import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/residential/", priority: 0.9 },
  { path: "/commercial/", priority: 0.9 },
  { path: "/repair/", priority: 0.9 },
  { path: "/openers/", priority: 0.8 },
  { path: "/gallery/", priority: 0.6 },
  { path: "/about/", priority: 0.6 },
  { path: "/service-area/", priority: 0.7 },
  { path: "/contact/", priority: 0.8 },
  { path: "/privacy/", priority: 0.2 },
  { path: "/terms/", priority: 0.2 },
  { path: "/accessibility/", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified: now,
    changeFrequency: r.priority >= 0.8 ? "monthly" : "yearly",
    priority: r.priority,
  }));
}

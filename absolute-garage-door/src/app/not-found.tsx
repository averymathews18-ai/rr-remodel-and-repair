import { site } from "@/lib/site";
import { PageHero } from "@/components/blocks";

export const metadata = { title: "Page Not Found", robots: { index: false, follow: false } };

export default function NotFound() {
  return <PageHero title={site.notFound.title} lede={site.notFound.lede} crumb="Not Found" />;
}

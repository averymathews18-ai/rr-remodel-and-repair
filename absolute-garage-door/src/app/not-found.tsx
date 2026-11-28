import { PageHero } from "@/components/blocks";

export const metadata = { title: "Page not found", robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <PageHero
      title="That page isn't here."
      lede="The link may be old. The quote is still free, and the phone still works."
      crumb="Not found"
    />
  );
}

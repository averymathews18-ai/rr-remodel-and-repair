import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Img } from "./ui/Img";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { QuoteButton } from "./ui/Cta";

/* One row at every width. On a phone it is 64px: the lockup, a call
   button and the menu nut. The full route list appears at 1152px. */
export function Header() {
  return (
    <header className="band-ink sticky top-0 z-40 border-b border-steel">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-green focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>
      <div className="wrap relative flex h-[var(--header-h)] items-center justify-between gap-3">
        <Link prefetch={false} href="/" aria-label={`${site.name}, home`} className="-ml-1 flex shrink-0 items-center">
          <Img
            base="logo-horizontal"
            variant="l"
            sizes="(min-width: 72rem) 196px, 152px"
            alt={site.name}
            className="h-12 w-auto nav:h-[62px]"
            eager
          />
        </Link>

        <nav aria-label="Main" className="hidden nav:block">
          <NavLinks variant="bar" />
        </nav>

        <div className="flex items-center gap-1 nav:gap-5">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 text-[1.0625rem] font-bold text-white transition-colors duration-150 hover:text-green nav:inline-flex nav:min-h-11"
          >
            <Phone aria-hidden size={17} strokeWidth={2.6} className="text-green" />
            {site.phoneDisplay}
          </a>
          <QuoteButton className="hidden nav:inline-flex nav:min-h-[2.875rem] nav:px-6 nav:text-[0.9375rem]" />
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phoneDisplay}`}
            className="grid h-11 w-11 place-items-center text-green nav:hidden"
          >
            <Phone aria-hidden size={22} strokeWidth={2.4} />
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

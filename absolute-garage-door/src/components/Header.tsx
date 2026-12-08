import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Img } from "./ui/Img";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { QuoteButton } from "./ui/Cta";

/* Two parts. A slim line of facts that scrolls away (desktop only), and the
   bar that stays. At rest the bar is tall and solid; once the page moves it
   tightens, the logo eases down and the ground turns translucent.

   On a phone it is one 64px row: the lockup, a call button and the menu. */
export function Header() {
  const { topline } = site;
  return (
    <>
      <div className="hidden bg-pitch text-[0.8125rem] text-fog nav:block">
        <div className="wrap flex h-9 items-center justify-between">
          <p>
            <Link prefetch={false} href={topline.leftHref} className="underline-offset-4 transition-colors duration-150 hover:text-white hover:underline">
              {topline.left}
            </Link>
          </p>
          <ul className="flex items-center gap-6">
            {topline.right.map((t) => (
              <li key={t}>{t}</li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="underline-offset-4 transition-colors duration-150 hover:text-white hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <header className="site-header band-ink sticky top-0 z-40">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-green focus:px-4 focus:py-3 focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>
        <div className="wrap bar relative flex items-center justify-between gap-3">
          <Link prefetch={false} href="/" aria-label={`${site.name}, home`} className="-ml-1 flex shrink-0 items-center">
            <Img
              base="logo-horizontal"
              variant="l"
              sizes="(min-width: 72rem) 221px, 152px"
              alt={site.name}
              className="logo h-12 w-auto nav:h-[60px] xl:h-[70px]"
              eager
            />
          </Link>

          <nav aria-label="Main" className="hidden nav:block">
            <NavLinks variant="bar" />
          </nav>

          <div className="flex items-center gap-1 nav:gap-5">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 whitespace-nowrap text-base font-bold text-white transition-colors duration-150 hover:text-green nav:inline-flex nav:min-h-11"
            >
              <Phone aria-hidden size={17} strokeWidth={2.6} className="text-green" />
              {site.phoneDisplay}
            </a>
            {/* the full label needs 1360px beside six links and the phone number; below that it shortens */}
            <QuoteButton label={site.cta.quoteShort} className="hidden whitespace-nowrap nav:inline-flex nav:min-h-[2.875rem] nav:px-5 nav:text-[0.8125rem] min-[85rem]:hidden" />
            <QuoteButton className="hidden whitespace-nowrap min-[85rem]:inline-flex min-[85rem]:min-h-[2.875rem] min-[85rem]:px-5 min-[85rem]:text-[0.8125rem]" />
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
    </>
  );
}

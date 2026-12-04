import Link from "next/link";
import { site } from "@/lib/site";
import { Img } from "./ui/Img";

const company = [
  { label: "About", href: "/about/" },
  { label: "Our Work", href: "/gallery/" },
  { label: "Service Area", href: "/service-area/" },
  { label: "Contact", href: "/contact/" },
];
const legal = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Accessibility", href: "/accessibility/" },
];

const colHead = "t-label text-fog";
const item = "inline-flex min-h-10 items-center text-mist transition-colors duration-150 hover:text-white";

/* The close of every page: the company, what it does, where it works,
   how to reach it, and every route on the site. The knight sits large and faint in the
   corner, the one place the mascot is allowed to be a watermark. */
export function Footer() {
  return (
    <footer className="band-ink relative overflow-clip border-t border-steel">
      <Img
        base="knight"
        variant="l"
        sizes="320px"
        alt=""
        className="pointer-events-none absolute -bottom-16 -right-10 hidden h-auto w-80 opacity-[0.07] nav:block"
      />
      <div className="wrap relative grid grid-cols-2 gap-x-8 gap-y-8 py-10 sm:grid-cols-3 sm:gap-y-10 sm:py-12 nav:grid-cols-[1.5fr_1fr_1fr_1fr] nav:py-20">
        <div className="col-span-2 sm:col-span-3 nav:col-span-1">
          <Link prefetch={false} href="/" aria-label={`${site.name}, home`} className="inline-block">
            <Img base="logo-horizontal" variant="l" sizes="252px" alt={site.name} className="h-16 w-auto sm:h-20" />
          </Link>
          <p className="mt-5 font-display text-lg font-[690] tracking-[-0.01em] text-white">{site.name}</p>
          <p className="mt-1.5 font-semibold text-mist">{site.descriptor}</p>
          <p className="mt-2 max-w-[19rem] leading-relaxed text-fog">{site.serviceLine}</p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h2 className={colHead}>Contact</h2>
          <ul className="mt-3">
            <li><a className={item} href={site.phoneHref}>Phone:<span className="ml-1.5 font-bold text-white">{site.phoneDisplay}</span></a></li>
            <li><a className={`${item} [overflow-wrap:anywhere]`} href={`mailto:${site.email}`}>Email:<span className="ml-1.5">{site.email}</span></a></li>
          </ul>
        </div>

        <div>
          <h2 className={colHead}>Services</h2>
          <ul className="mt-3">
            {site.services.items.map((s) => (
              <li key={s.href}><Link prefetch={false} className={item} href={s.href}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={colHead}>Company</h2>
          <ul className="mt-3">
            {company.map((l) => (
              <li key={l.href}><Link prefetch={false} className={item} href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-steel">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalEntity}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6">
            {legal.map((l) => (
              <li key={l.href}><Link prefetch={false} className="inline-flex min-h-10 items-center underline-offset-4 hover:text-white hover:underline" href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

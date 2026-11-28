import Link from "next/link";
import { site, sms } from "@/lib/site";
import { Img } from "./ui/Img";

const company = [
  { label: "About", href: "/about/" },
  { label: "Our work", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];
const legal = [
  { label: "Privacy", href: "/privacy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Accessibility", href: "/accessibility/" },
];

const colHead = "t-label text-fog";
const item = "inline-flex min-h-10 items-center text-mist transition-colors duration-150 hover:text-white";

export function Footer() {
  return (
    <footer className="band-ink border-t border-steel">
      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-9 py-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:py-16">
        <div className="col-span-2 lg:col-span-1">
          <Link prefetch={false} href="/" aria-label={`${site.name}, home`} className="inline-block">
            <Img base="logo-horizontal" variant="l" sizes="240px" alt={site.name} className="h-[76px] w-auto" />
          </Link>
          <p className="mt-5 font-display text-lg font-bold text-white">{site.tagline}</p>
          <p className="mt-2 text-fog">Owned and operated by {site.owner}.</p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h2 className={colHead}>Contact</h2>
          <ul className="mt-3">
            <li><a className={item} href={site.phoneHref}>{site.phoneDisplay}</a></li>
            {site.textEnabled ? <li><a className={item} href={sms(site.cta.textBody)}>Text {site.ownerFirst}</a></li> : null}
            <li><a className={`${item} [overflow-wrap:anywhere]`} href={`mailto:${site.email}`}>{site.email}</a></li>
            <li className="mt-2 text-fog">{site.town}<br />Serving the {site.area}</li>
          </ul>
        </div>

        <div>
          <h2 className={colHead}>Services</h2>
          <ul className="mt-3">
            {site.services.map((s) => (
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

      <div className="border-t border-steel">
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

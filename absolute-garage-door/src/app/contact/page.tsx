import Link from "next/link";
import { Phone, MessageSquareText, Mail, MapPin } from "lucide-react";
import { site, sms } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { PageHero, Steps } from "@/components/blocks";
import { QuoteForm } from "@/components/QuoteForm";
import { CrumbData } from "@/components/StructuredData";

const p = site.contact;
export const metadata = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: "/contact/" });

const row = "flex min-h-[3.5rem] items-center gap-4 border-b border-bone py-3 text-[1.0625rem] font-semibold text-ink transition-colors duration-150";

export default function Contact() {
  return (
    <>
      <PageHero title={p.title} lede={p.lede} eyebrow={p.eyebrow} plate={p.plate} plateVariant="w" crumb={p.crumb} direct />
      <section className="band-paper sect">
        <div className="wrap grid gap-x-14 gap-y-10 nav:grid-cols-12">
          <div className="nav:col-span-7">
            <h2 className="sr-only">Estimate request form</h2>
            <QuoteForm />
          </div>
          <div className="nav:col-span-5">
            <h2 className="t-h3 text-ink sm:text-2xl">{p.directHeading}</h2>
            <ul className="mt-5 border-t border-bone">
              <li>
                <a href={site.phoneHref} className={`${row} hover:text-green-ink`}>
                  <Phone aria-hidden size={20} className="text-green-ink" />
                  Call {site.phoneDisplay}
                </a>
              </li>
              {site.textEnabled ? (
                <li>
                  <a href={sms(site.cta.textBody)} className={`${row} hover:text-green-ink`}>
                    <MessageSquareText aria-hidden size={20} className="text-green-ink" />
                    Text {site.phoneDisplay}
                  </a>
                </li>
              ) : null}
              <li>
                <a href={`mailto:${site.email}`} className={`${row} [overflow-wrap:anywhere] hover:text-green-ink`}>
                  <Mail aria-hidden size={20} className="shrink-0 text-green-ink" />
                  {site.email}
                </a>
              </li>
              <li className={`${row} items-start font-normal`}>
                <MapPin aria-hidden size={20} className="mt-1 shrink-0 text-green-ink" />
                <span>
                  <span className="font-semibold">{p.location}</span>
                  <br />
                  <span className="text-slate">{p.areaNote}</span>
                  <br />
                  <Link prefetch={false} href={p.areaLink.href} className="mt-1 inline-flex min-h-10 items-center font-semibold text-ink underline underline-offset-4 hover:text-green-ink">{p.areaLink.label}</Link>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="band-ink sect">
        <div className="wrap">
          <Steps id="contact-next" heading={p.next.heading} items={p.next.items} />
        </div>
      </section>
      <CrumbData name={p.crumb} path="/contact/" />
    </>
  );
}

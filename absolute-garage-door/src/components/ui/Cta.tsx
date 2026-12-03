import Link from "next/link";
import { Phone, MessageSquareText, Mail } from "lucide-react";
import { site, sms } from "@/lib/site";
import { Nut } from "./Nut";

/* Each call to action is its own component, so a label, a number or a
   prefilled text is changed in one place and stays the same everywhere. */

export function QuoteButton({ label = site.cta.quote, href = site.cta.quoteHref, className = "" }: { label?: string; href?: string; className?: string }) {
  return (
    <Link prefetch={false} href={href} className={`btn-quote ${className}`}>
      {label}
      <Nut go />
    </Link>
  );
}

export function CallButton({ className = "", short = false }: { className?: string; short?: boolean }) {
  return (
    <a href={site.phoneHref} className={`btn-line ${className}`}>
      <Phone aria-hidden size={18} strokeWidth={2.4} />
      {short ? site.phoneDisplay : site.cta.call}
    </a>
  );
}

export function TextButton({ body = site.cta.textBody, label = site.cta.text, className = "" }: { body?: string; label?: string; className?: string }) {
  if (!site.textEnabled) return null;
  return (
    <a href={sms(body)} className={`btn-line ${className}`}>
      <MessageSquareText aria-hidden size={18} strokeWidth={2.4} />
      {label}
    </a>
  );
}

/* the primary action when the next step is a text, not a form */
export function TextPrimary({ body, label = site.cta.text }: { body: string; label?: string }) {
  if (!site.textEnabled) return <QuoteButton />;
  return (
    <a href={sms(body)} className="btn-quote">
      {label}
      <Nut go />
    </a>
  );
}

export function EmailButton({ className = "" }: { className?: string }) {
  return (
    <a href={`mailto:${site.email}`} className={`btn-line ${className}`}>
      <Mail aria-hidden size={18} strokeWidth={2.4} />
      {site.cta.email}
    </a>
  );
}

export function GoLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link prefetch={false} href={href} className={`link-go ${className}`}>
      {children}
      <Nut go />
    </Link>
  );
}

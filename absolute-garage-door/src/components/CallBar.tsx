import Link from "next/link";
import { Phone, MessageSquareText } from "lucide-react";
import { site, sms } from "@/lib/site";

/* Phones only: the three ways to reach the company, always under the thumb.
   The body reserves --bar-h so the bar never covers the last line. */
export function CallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-steel bg-ink pb-[env(safe-area-inset-bottom,0px)] nav:hidden">
      <div className={`grid h-[60px] ${site.textEnabled ? "grid-cols-3" : "grid-cols-2"}`}>
        <a href={site.phoneHref} className="flex items-center justify-center gap-2 font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.05em] text-white">
          <Phone aria-hidden size={18} strokeWidth={2.5} className="text-green" />
          Call
        </a>
        {site.textEnabled ? (
          <a
            href={sms(site.cta.textBody)}
            className="flex items-center justify-center gap-2 border-l border-steel font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.05em] text-white"
          >
            <MessageSquareText aria-hidden size={18} strokeWidth={2.5} className="text-green" />
            Text
          </a>
        ) : null}
        <Link prefetch={false} href={site.cta.quoteHref} className="flex items-center justify-center bg-green font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.05em] text-ink">
          {site.cta.quoteShort}
        </Link>
      </div>
    </div>
  );
}

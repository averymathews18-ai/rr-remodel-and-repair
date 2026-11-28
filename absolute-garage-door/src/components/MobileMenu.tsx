"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { NavLinks } from "./NavLinks";
import { Nut } from "./ui/Nut";
import { QuoteButton } from "./ui/Cta";

/* Below 1152px the routes sit behind ONE control in a one-row header.
   The control is the site's own moving part: the nut takes a sixth of a
   turn when the menu is open. It is a <details>, so it opens with no
   JavaScript at all; the script only closes it again on Escape, on an
   outside tap and when you arrive on the next page. */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [pathname]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.open = false;
        el.querySelector("summary")?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (el.open && !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <details ref={ref} className="menu nav:hidden">
      <summary className="flex h-11 min-w-11 list-none items-center justify-center gap-2 px-2 font-semibold text-white [&::-webkit-details-marker]:hidden">
        <Nut className="menu-nut text-[1.375rem]" />
        <span className="text-[0.9375rem]">Menu</span>
      </summary>
      <div className="band-ink absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-var(--header-h))] overflow-y-auto border-b border-steel shadow-[0_24px_40px_rgba(0,0,0,0.5)]">
        <nav aria-label="All pages" className="wrap pb-6 pt-1">
          <NavLinks variant="list" />
          <div className="mt-5 flex flex-col gap-3">
            {/* Call and Text live in the bar under the thumb, so the menu only adds the quote */}
            <QuoteButton className="w-full" />
            <p className="pt-1 text-sm text-fog">{site.town} · {site.area}</p>
          </div>
        </nav>
      </div>
    </details>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Arms every [data-nut] on the page and tightens each one once, the first
   time it is on screen. One observer for the whole document, rebuilt
   on each route so a client navigation gets its nuts watched too.
   Zero root margin on purpose: a negative bottom margin can never fire for
   a nut that sits low on the first screen. */
export function Torque() {
  const pathname = usePathname();
  useEffect(() => {
    const nuts = Array.from(document.querySelectorAll<SVGElement>("[data-nut]:not([data-on])"));
    if (!nuts.length) return;
    if (!("IntersectionObserver" in window)) {
      nuts.forEach((n) => n.setAttribute("data-on", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-on", "");
          io.unobserve(e.target);
        }
      },
      /* 0.6, not 1: a nut sized in em lands on a fractional pixel box and its
         ratio then tops out at 0.999, so a threshold of 1 never fires */
      { threshold: 0.6 },
    );
    nuts.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

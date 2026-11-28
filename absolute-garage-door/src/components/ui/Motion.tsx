"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* All of the site's scroll behaviour, in one small client component.

   1. The header changes state once the page has moved: it tightens and
      takes a translucent ground (styled in globals.css off [data-scrolled]).
   2. Blocks marked data-rise settle into place as they arrive, once.
   3. Heading nuts marked data-nut take their sixth of a turn, once.

   One passive scroll listener that only flips an attribute, and two
   observers rebuilt per route. Nothing here reads layout in a loop. */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    let on = false;
    const onScroll = () => {
      const next = window.scrollY > 12;
      if (next === on) return;
      on = next;
      if (on) root.setAttribute("data-scrolled", "");
      else root.removeAttribute("data-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const rises = Array.from(document.querySelectorAll<HTMLElement>("[data-rise]:not([data-in])"));
    const nuts = Array.from(document.querySelectorAll<SVGElement>("[data-nut]:not([data-on])"));
    if (!("IntersectionObserver" in window)) {
      rises.forEach((n) => n.setAttribute("data-in", ""));
      nuts.forEach((n) => n.setAttribute("data-on", ""));
      return;
    }
    const mark = (attr: string) => (entries: IntersectionObserverEntry[], io: IntersectionObserver) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute(attr, "");
        io.unobserve(e.target);
      }
    };
    /* a block arrives when a sliver of it is on screen; zero bottom margin,
       or anything low on the first screen would never fire */
    const riseIO = new IntersectionObserver(mark("data-in"), { threshold: 0.08 });
    /* 0.6, not 1: a nut sized in em lands on a fractional pixel box and its
       ratio then tops out at 0.999, so a threshold of 1 never fires */
    const nutIO = new IntersectionObserver(mark("data-on"), { threshold: 0.6 });
    rises.forEach((n) => riseIO.observe(n));
    nuts.forEach((n) => nutIO.observe(n));
    return () => {
      riseIO.disconnect();
      nutIO.disconnect();
    };
  }, [pathname]);

  return null;
}

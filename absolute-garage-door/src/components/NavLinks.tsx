"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Nut } from "./ui/Nut";

/* The route you are on is marked by a tightened nut, filled solid. Nothing
   else in the bar changes: no underline, no pill, no colour block. */
export function NavLinks({ variant }: { variant: "bar" | "list" }) {
  const pathname = usePathname() || "/";
  /* the bar holds the six main routes; the list (the phone menu) has room
     for the service area as well */
  const items = variant === "list" ? [...site.nav, ...site.navMore] : site.nav;
  return (
    <ul className={variant === "bar" ? "flex items-center gap-x-5 min-[90rem]:gap-x-7" : "flex flex-col"}>
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(item.href);
        return (
          <li key={item.href} className={variant === "list" ? "border-b border-steel" : ""}>
            <Link prefetch={false}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={
                variant === "bar"
                  ? `inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[0.9375rem] font-semibold transition-colors duration-150 hover:text-white ${active ? "text-white" : "text-mist"}`
                  : `flex min-h-[3.25rem] items-center gap-3 text-lg font-semibold ${active ? "text-white" : "text-mist"}`
              }
            >
              {active ? <Nut solid className="text-[0.8em]" /> : variant === "list" ? <span className="inline-block w-[0.8em]" /> : null}
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

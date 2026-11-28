import { site } from "@/lib/site";
import { Nut } from "../ui/Nut";

/* Four facts, all from their own site. Set as type on a rule, not as four
   icons in four circles. */
export function TrustStrip() {
  return (
    <section aria-label="At a glance" className="band-coal border-y border-steel">
      <ul className="wrap grid grid-cols-2 nav:grid-cols-4">
        {site.proof.map((line, i) => (
          <li
            key={line}
            className={`flex items-center gap-3 py-4 pr-3 text-[0.9375rem] font-semibold leading-snug text-white sm:py-5 sm:text-base ${
              i % 2 === 1 ? "border-l border-steel pl-4 sm:pl-6" : ""
            } ${i >= 2 ? "border-t border-steel nav:border-t-0" : ""} ${i === 2 ? "nav:border-l nav:pl-6" : ""}`}
          >
            <Nut className="text-[0.95em]" />
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}

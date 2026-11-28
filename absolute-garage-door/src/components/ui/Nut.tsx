/* THE TORQUE's one moving part: a hex nut with a witness mark.

   A mechanic paints a stripe across a fastener once it is torqued; if the
   stripe lines up, it is tight. Here the mark starts at ten o'clock and the
   nut takes a sixth of a turn clockwise to bring it to twelve.

   `watch` nuts turn once, when their section comes on screen (Torque.tsx).
   `go` nuts turn on hover and focus of the link or button that holds them.
   A plain nut is simply tight. Decorative everywhere: aria-hidden. */
export function Nut({
  watch = false,
  go = false,
  solid = false,
  className = "",
}: {
  watch?: boolean;
  go?: boolean;
  solid?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={`nut ${go ? "nut--go" : ""} ${className}`}
      {...(watch ? { "data-nut": "" } : {})}
    >
      <path
        d="M21.5 12 16.75 20.23H7.25L2.5 12l4.75-8.23h9.5z"
        fill={solid ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3.6" fill={solid ? "var(--nut-hole, #101316)" : "none"} stroke="currentColor" strokeWidth={solid ? 0 : 2} />
      {/* the witness mark, crossing the top flat */}
      <path d="M12 0.6v5.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="butt" />
    </svg>
  );
}

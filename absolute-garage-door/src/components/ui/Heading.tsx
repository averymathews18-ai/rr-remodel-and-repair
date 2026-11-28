import { Nut } from "./Nut";

/* A section head: the nut, then the words. The nut is the only thing in the
   section that moves, and it moves once. */
export function SectionHead({
  title,
  lede,
  id,
  as: Tag = "h2",
  className = "",
  children,
}: {
  title: string;
  lede?: string;
  id?: string;
  as?: "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Tag id={id} className="t-h2 flex items-start gap-3 text-[color:var(--head,inherit)]">
        <Nut watch className="mt-[0.22em] text-[0.62em]" />
        <span>{title}</span>
      </Tag>
      {lede ? <p className="t-lede measure mt-4">{lede}</p> : null}
      {children}
    </div>
  );
}

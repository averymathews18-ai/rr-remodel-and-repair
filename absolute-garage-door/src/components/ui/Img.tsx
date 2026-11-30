import { IMG_RUNGS } from "@/lib/img-manifest";

/* Responsive image. No JavaScript, just a correct <img>.

   Emits a srcset of pre-generated WebP rungs so a phone downloads a
   phone-sized file. Fixed-aspect surfaces point at rungs whose crop is
   already baked in (see scripts/gen-responsive.js), so the art direction
   is decided once, at build, around a focal point.

   `sizes` MUST describe the real rendered width or the browser assumes
   100vw and over-downloads. */
export type ImgVariant = "h" | "hp" | "p" | "c43" | "s" | "w" | "sq" | "t" | "l";

export function Img({
  base,
  variant,
  sizes,
  alt,
  className,
  priority = false,
  eager = false,
}: {
  base: string;
  variant: ImgVariant;
  sizes: string;
  alt: string;
  className?: string;
  /** the LCP image only. Never more than one per page. */
  priority?: boolean;
  /** above the fold but not the LCP */
  eager?: boolean;
}) {
  const key = `${base}--${variant}`;
  const entry = IMG_RUNGS[key];
  if (!entry?.rungs?.length) {
    throw new Error(`Img: no rungs for "${key}". Add it to scripts/gen-responsive.js and run npm run images.`);
  }
  const { rungs, w, h } = entry;
  const url = (px: number) => `/img/${key}-${px}.webp`;
  const fallback = rungs[Math.max(0, Math.floor((rungs.length - 1) / 2))];

  return (
    /* A plain <img> on purpose: this is a static export, and every rung in
       the srcset was cut and compressed at build by gen-responsive.js. */
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url(fallback)}
      srcSet={rungs.map((px) => `${url(px)} ${px}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      className={className}
      loading={priority || eager ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
    />
  );
}

/** Largest rung URL, for preloads, schema and Open Graph. */
export function imgUrl(base: string, variant: ImgVariant): string {
  const entry = IMG_RUNGS[`${base}--${variant}`];
  if (!entry) throw new Error(`imgUrl: no rungs for "${base}--${variant}"`);
  return `/img/${base}--${variant}-${entry.rungs[entry.rungs.length - 1]}.webp`;
}

/** srcset string for one variant, for hand-built <picture> art direction. */
export function srcSetOf(base: string, variant: ImgVariant): string {
  const entry = IMG_RUNGS[`${base}--${variant}`];
  if (!entry) throw new Error(`srcSetOf: no rungs for "${base}--${variant}"`);
  return entry.rungs.map((px) => `/img/${base}--${variant}-${px}.webp ${px}w`).join(", ");
}

export function dimsOf(base: string, variant: ImgVariant): { w: number; h: number } {
  const entry = IMG_RUNGS[`${base}--${variant}`];
  if (!entry) throw new Error(`dimsOf: no rungs for "${base}--${variant}"`);
  return { w: entry.w, h: entry.h };
}

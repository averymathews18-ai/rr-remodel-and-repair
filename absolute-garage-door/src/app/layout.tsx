import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { INDEXABLE } from "@/lib/meta";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CallBar } from "@/components/CallBar";
import { Torque } from "@/components/ui/Torque";
import { StructuredData } from "@/components/StructuredData";

/* NOTE on <Link prefetch={false}> across the site: left on, Next fetches
   every linked route's payload as soon as its link is on screen, and each
   payload carries a preload for THAT page's hero photograph. On a phone the
   home page was downloading four other pages' heroes before its own had
   painted (859KB of images, LCP 2.9s on slow 4G). Off, a page loads only
   what it shows, and a tap still navigates client-side.

   Display: Saira at its widest. Squared bowls and flat terminals, the same
   build as the wordmark's lettering, but set upright and in mixed case so
   the logo stays the one loud thing on the page.

   Served from a local file cut to exactly what the site sets: width pinned
   at 125, weights 700 to 800. The full variable font is 96KB and was
   racing the lead photograph on a phone; this slice is 22KB.
   Rebuild it with scripts/make-display-font.py. */
const saira = localFont({
  src: "../fonts/saira-wide.woff2",
  weight: "700 800",
  style: "normal",
  variable: "--font-saira",
  display: "swap",
  adjustFontFallback: "Arial",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const title = `${site.shortName} | Garage Doors in ${site.town}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.shortName}` },
  description: site.description,
  alternates: { canonical: "/" },
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.town}` }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/og.jpg"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#101316",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${saira.variable} ${hanken.variable}`}>
      <head>
        {/* Runs before first paint: proves JS is alive, which is the only
            thing that arms the nuts. With no JS every nut is simply tight. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
        <Torque />
        <StructuredData />
      </body>
    </html>
  );
}

import type { NextConfig } from "next";

/* Static export, served from the domain root (Netlify). The parent folder is
   another client's Next app with its own lockfile, so Turbopack is told this
   folder is the root instead of guessing upward. */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;

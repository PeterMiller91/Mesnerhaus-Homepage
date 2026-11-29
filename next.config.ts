import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /impressum/ → out/impressum/index.html (funktioniert auf jedem Webserver)
  images: { unoptimized: true },
  // CSS direkt ins HTML: kein zusätzlicher, rendering-blockierender Abruf (PageSpeed)
  experimental: { inlineCss: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

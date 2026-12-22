import type { NextConfig } from "next";
import { allRedirects } from "./src/data/redirects.ts";

const nextConfig: NextConfig = {
  images: {
    // Guesty serves listing photos from its own image host; the old site's assets stay reachable until they are copied in.
    remotePatterns: [
      { protocol: "https", hostname: "assets.guesty.com" },
      { protocol: "https", hostname: "**.guesty.com" },
      { protocol: "https", hostname: "johnstonlane.com" },
    ],
  },
  // Old addresses from southernsandspmg.com and the earlier johnstonlane.com site (see src/data/redirects.ts).
  async redirects() {
    return allRedirects();
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;

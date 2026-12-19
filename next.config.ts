import type { NextConfig } from "next";
import { REDIRECTS } from "./src/data/redirects.ts";

const nextConfig: NextConfig = {
  images: {
    // Guesty serves listing photos from its own image host.
    remotePatterns: [
      { protocol: "https", hostname: "assets.guesty.com" },
      { protocol: "https", hostname: "**.guesty.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  // Addresses from the old Lovable site that are not pages here keep their search value with a 301/308.
  async redirects() {
    return REDIRECTS;
  },
};

export default nextConfig;

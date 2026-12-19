import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Guesty serves listing photos from its own image host; the old site's assets stay reachable until they are copied in.
    remotePatterns: [
      { protocol: "https", hostname: "assets.guesty.com" },
      { protocol: "https", hostname: "**.guesty.com" },
      { protocol: "https", hostname: "johnstonlane.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;

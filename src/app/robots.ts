import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments stay out of search; only the production site is indexed.
  const live = process.env.VERCEL_ENV === "production";
  return { rules: live ? { userAgent: "*", allow: "/", disallow: ["/checkout", "/api/"] } : { userAgent: "*", disallow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}

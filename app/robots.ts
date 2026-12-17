import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Only the real domain is indexed; Vercel preview addresses stay out of Google.
  const isLive =
    process.env.SITE_LIVE === "1" ||
    (process.env.VERCEL_ENV === "production" && !!process.env.VERCEL_PROJECT_PRODUCTION_URL?.endsWith("venturacars.my"));
  if (!isLive) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/booking/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

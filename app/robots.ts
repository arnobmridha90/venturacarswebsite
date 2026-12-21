import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Search engines and AI assistants (answer engines) that we want reading the site. */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
  "Meta-ExternalAgent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  // Only the real domain is indexed; Vercel preview addresses stay out of Google.
  const isLive =
    process.env.SITE_LIVE === "1" ||
    (process.env.VERCEL_ENV === "production" && !!process.env.VERCEL_PROJECT_PRODUCTION_URL?.endsWith("venturacars.my"));
  if (!isLive) return { rules: [{ userAgent: "*", disallow: "/" }] };
  const disallow = ["/api/", "/booking/"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, ...AI_AND_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow }))],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

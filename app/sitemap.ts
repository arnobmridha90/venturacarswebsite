import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { blogPosts } from "@/content/blog/posts";

/** Pages added in the rebuild, with the date they last changed. */
const NEW_PAGES: Record<string, string> = {
  "/car-rental-prices": "2026-12-21",
  "/car-rental-klia": "2026-12-17",
  "/monthly-car-rental-kuala-lumpur": "2026-12-17",
  "/car-rental-petaling-jaya": "2026-12-17",
  "/car-rental-bukit-bintang": "2026-12-17",
  "/ms": "2026-12-17",
  "/zh": "2026-12-17",
};
const COPIED_DATE = "2026-12-21"; // copied pages changed (links, schema) in the rebuild
const LANGS = { "en-MY": SITE_URL, "ms-MY": `${SITE_URL}/ms`, "zh-MY": `${SITE_URL}/zh` };

export default function sitemap(): MetadataRoute.Sitemap {
  // Colour pages (/cars/<car>/<colour>) point their canonical at the car page, so they stay out.
  const copied = allRoutes().filter((r) => !/^\/cars\/[^/]+\/[^/]+$/.test(r));
  const entry = (r: string, date: string): MetadataRoute.Sitemap[number] => {
    const isHomeSet = r === "/" || r === "/ms" || r === "/zh";
    return {
      url: r === "/" ? SITE_URL : `${SITE_URL}${r}`,
      lastModified: date,
      changeFrequency: r === "/" || r.startsWith("/cars") ? "weekly" : "monthly",
      priority: r === "/" ? 1 : r.startsWith("/cars") || r in NEW_PAGES ? 0.8 : r.startsWith("/blog/") ? 0.6 : 0.5,
      alternates: isHomeSet ? { languages: LANGS } : undefined,
    };
  };
  return [
    ...copied.map((r) => entry(r, COPIED_DATE)),
    ...Object.entries(NEW_PAGES).map(([r, d]) => entry(r, d)),
    ...blogPosts.map((p) => entry(`/blog/${p.slug}`, p.date)),
  ];
}

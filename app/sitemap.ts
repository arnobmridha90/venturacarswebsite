import type { MetadataRoute } from "next";
import { allRoutes } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const NEW_PAGES = ["/car-rental-klia", "/monthly-car-rental-kuala-lumpur", "/car-rental-petaling-jaya", "/car-rental-bukit-bintang", "/ms", "/zh"];
const LANGS = { "en-MY": SITE_URL, "ms-MY": `${SITE_URL}/ms`, "zh-MY": `${SITE_URL}/zh` };

export default function sitemap(): MetadataRoute.Sitemap {
  // Colour pages (/cars/<car>/<colour>) point their canonical at the car page, so they stay out.
  const copied = allRoutes().filter((r) => !/^\/cars\/[^/]+\/[^/]+$/.test(r));
  const now = new Date();
  return [...copied, ...NEW_PAGES].map((r) => {
    const url = r === "/" ? SITE_URL : `${SITE_URL}${r}`;
    const isHomeSet = r === "/" || r === "/ms" || r === "/zh";
    return {
      url,
      lastModified: now,
      changeFrequency: r === "/" || r.startsWith("/cars") ? "weekly" : "monthly",
      priority: r === "/" ? 1 : r.startsWith("/cars") || NEW_PAGES.includes(r) ? 0.8 : 0.5,
      alternates: isHomeSet ? { languages: LANGS } : undefined,
    };
  });
}

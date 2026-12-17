import type { Metadata } from "next";
import type { LivePage } from "./content";

/** Metadata exactly as the old page had it. */
export function liveMetadata(p: LivePage, override?: { title?: string; description?: string }): Metadata {
  const h = p.head;
  const title = override?.title ?? (h.title as string);
  const description = override?.description ?? (h.description as string);
  const image = (h["og:image"] as string) || undefined;
  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    alternates: { canonical: h.canonical as string },
    openGraph: {
      title,
      description,
      url: (h["og:url"] as string) ?? (h.canonical as string),
      siteName: "Ventura Car Rental",
      locale: "en_MY",
      images: image ? [{ url: image, alt: title }] : undefined,
      type: ((h["og:type"] as string) === "article" ? "article" : "website") as "website" | "article",
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [{ url: image, alt: title }] : undefined },
  };
}

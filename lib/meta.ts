import type { Metadata } from "next";
import { SITE_URL } from "./site";

export type Alternates = Partial<Record<"en-MY" | "ms-MY" | "zh-MY" | "x-default", string>>;

/** Builds page metadata the same way the old site did (title, description, canonical, Open Graph, Twitter). */
export function buildMeta(o: {
  title: string;
  description: string;
  path: string;
  canonicalPath?: string;
  image?: string;
  locale?: string;
  type?: "website" | "article";
  languages?: Alternates;
  noindex?: boolean;
}): Metadata {
  const canonical = `${SITE_URL}${o.canonicalPath ?? o.path}`.replace(/\/$/, "") || SITE_URL;
  const url = `${SITE_URL}${o.path}`.replace(/\/$/, "") || SITE_URL;
  const image = o.image ?? `${SITE_URL}/images/hero-city-kl.png`;
  return {
    title: { absolute: o.title },
    description: o.description,
    robots: o.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    alternates: {
      canonical,
      languages: o.languages
        ? Object.fromEntries(Object.entries(o.languages).map(([k, v]) => [k, `${SITE_URL}${v}`.replace(/\/$/, "") || SITE_URL]))
        : undefined,
    },
    openGraph: {
      title: o.title,
      description: o.description,
      url,
      siteName: "Ventura Car Rental",
      locale: o.locale ?? "en_MY",
      images: [{ url: image, alt: o.title }],
      type: o.type ?? "website",
    },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: [{ url: image, alt: o.title }] },
  };
}

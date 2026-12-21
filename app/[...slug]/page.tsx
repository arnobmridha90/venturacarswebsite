import { notFound, permanentRedirect } from "next/navigation";
import LivePage from "@/components/LivePage";
import BlogPostPage from "@/components/BlogPostPage";
import JsonLd from "@/components/JsonLd";
import { allRoutes, loadPage, type LivePage as Page } from "@/lib/content";
import { liveMetadata } from "@/lib/liveMeta";
import { buildMeta } from "@/lib/meta";
import { blogPostBySlug, blogPosts } from "@/content/blog/posts";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = true;

export function generateStaticParams() {
  return [
    ...allRoutes()
      .filter((r) => r !== "/")
      .map((r) => ({ slug: r.replace(/^\//, "").split("/") })),
    ...blogPosts.map((p) => ({ slug: ["blog", p.slug] })),
  ];
}

type Props = { params: Promise<{ slug: string[] }> };

const newPost = (slug: string[]) => (slug.length === 2 && slug[0] === "blog" ? blogPostBySlug(slug[1]) : undefined);

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = newPost(slug);
  if (post)
    return buildMeta({ title: post.seoTitle, description: post.description, path: `/blog/${post.slug}`, type: "article", image: post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}` });
  const p = loadPage("/" + slug.join("/"));
  return p ? liveMetadata(p) : {};
}

const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const GRID = '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">';

/** The blog list: new guides first, in the same card design as the old posts. */
function withNewPosts(p: Page): Page {
  const cards = blogPosts
    .map(
      (b) =>
        `<a class="group block bg-[#151515] rounded-2xl overflow-hidden border border-white/5 hover:border-[var(--primary-red)]/50 active:border-[var(--primary-red)]/50 hover:shadow-2xl active:shadow-2xl hover:shadow-black/40 active:shadow-black/40 hover:-translate-y-1 active:-translate-y-1 transition-all duration-300" href="/blog/${b.slug}"><div class="aspect-[16/9] overflow-hidden"><img alt="${esc(b.imageAlt)}" class="w-full h-full object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-500" loading="lazy" src="${esc(b.image)}"/></div><div class="p-6"><p class="text-gray-500 text-xs mb-2">${fmt(b.date)}</p><h2 class="text-white text-lg font-semibold mb-2 group-hover:text-[var(--primary-red)] group-active:text-[var(--primary-red)] transition-colors">${esc(b.title)}</h2><p class="text-gray-400 text-sm line-clamp-3 mb-4">${esc(b.description)}</p><span class="inline-flex items-center gap-1.5 text-[var(--primary-red)] text-sm font-medium">Read article<span class="transition-transform group-hover:translate-x-1 group-active:translate-x-1">→</span></span></div></a>`,
    )
    .join("");
  return { ...p, main: p.main.replace(GRID, GRID + cards) };
}

/** Article schema for the four posts copied from the old site (they only had breadcrumbs). */
function oldPostSchema(p: Page) {
  const url = `${SITE_URL}${p.route}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: String(p.head.title ?? "").replace(/ \| Ventura.*$/, ""),
    description: p.head.description,
    image: p.head["og:image"],
    datePublished: p.head["article:published_time"],
    inLanguage: "en-MY",
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Ventura Car Rental", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = newPost(slug);
  if (post) return <BlogPostPage post={post} />;
  const route = "/" + slug.join("/");
  const p = loadPage(route);
  if (!p) {
    // A colour we have no page for (the old site did the same): send people to the car's page.
    if (slug.length === 3 && slug[0] === "cars" && loadPage(`/cars/${slug[1]}`)) permanentRedirect(`/cars/${slug[1]}`);
    notFound();
  }
  if (route === "/blog") return <LivePage page={withNewPosts(p)} />;
  if (route.startsWith("/blog/")) return <LivePage page={p} before={<JsonLd data={oldPostSchema(p)} />} />;
  return <LivePage page={p} />;
}

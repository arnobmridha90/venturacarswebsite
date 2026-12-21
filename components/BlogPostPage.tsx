import Link from "next/link";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import Faq from "./Faq";
import Html from "./Html";
import type { BlogPost } from "@/content/blog/posts";
import { SITE_URL, WHATSAPP_URL } from "@/lib/site";

const fmt = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const abs = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);

/** A guide in the same look as the old site's blog posts, with an answer box, FAQs and related links. */
export default function BlogPostPage({ post }: { post: BlogPost }) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return (
    <main className="min-h-screen bg-black">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.title,
          description: post.description,
          abstract: post.summary,
          image: abs(post.image),
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: "en-MY",
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "Ventura Car Rental", url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#organization` },
          about: { "@id": `${SITE_URL}/#business` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
      <div className="container mx-auto px-6 md:px-10 lg:px-4 py-12 md:py-20 lg:py-24">
        <article className="max-w-3xl mx-auto">
          <div className="mt-12 md:mt-8 mb-4 text-sm text-center">
            <Link className="text-gray-400 hover:text-white active:text-white transition-colors" href="/blog">
              ← Back to Blog
            </Link>
          </div>
          <p className="text-gray-500 text-sm md:text-base mb-3">
            <time dateTime={post.date}>{fmt(post.date)}</time> · Ventura Car Rental
          </p>
          <h1 className="text-2xl md:text-5xl font-bold text-white mb-8">{post.title}</h1>
          <div className="bg-[#151515] border border-white/10 rounded-2xl p-5 md:p-6 mb-8">
            <p className="text-xs uppercase tracking-wide text-gray-400 mb-2">Quick answer</p>
            <p className="text-white leading-relaxed">{post.summary}</p>
          </div>
          <div className="blog-content">
            <Html html={post.html} islands={{}} />
          </div>
          <div className="mt-12">
            <Faq faqs={post.faqs.map((f, i) => ({ id: i, ...f }))} eyebrow="FAQ" heading="Common questions" as="h2" />
          </div>
          <div className="mt-12 bg-[#151515] border border-white/5 rounded-2xl p-5 md:p-6">
            <p className="text-white font-semibold mb-3">Related</p>
            <ul className="space-y-1">
              {post.related.map((r) => (
                <li key={r.href}>
                  <Link className="text-gray-300 hover:text-[var(--primary-red)] active:text-[var(--primary-red)] transition-colors" href={r.href}>
                    {r.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-16 pt-8 border-t border-white/10 text-center">
            <p className="text-gray-400 mb-4">Ready to rent? Tell us your dates and we reply with the price and the cars that are free.</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-rounded btn-glow inline-block">
              Book on WhatsApp
            </a>
          </div>
        </article>
      </div>
      <Footer />
    </main>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import Faq from "./Faq";
import { fleetPrices } from "@/lib/fleet";
import { SITE_URL, WHATSAPP_URL } from "@/lib/site";

export type LandingSection = { heading: string; body: ReactNode };
export type Landing = {
  path: string;
  lang?: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  intro: ReactNode;
  sections: LandingSection[];
  faqs: { question: string; answer: string }[];
  labels?: {
    home: string;
    carsHeading: string;
    car: string;
    seats: string;
    perDay: string;
    whatsapp: string;
    form: string;
    faqEyebrow: string;
    faqHeading: string;
    ctaText: string;
  };
};

const EN = {
  home: "Home",
  carsHeading: "Cars and daily prices",
  car: "Car",
  seats: "Seats",
  perDay: "From / day",
  whatsapp: "Book on WhatsApp",
  form: "Use the booking form",
  faqEyebrow: "FAQ",
  faqHeading: "Common questions",
  ctaText: "Tell us your dates and where you want the car. We reply on WhatsApp with the price and the cars that are free.",
};

/** Landing page in the same look as the site's About and How It Works pages. */
export default function SeoLanding({ page }: { page: Landing }) {
  const L = page.labels ?? EN;
  const url = `${SITE_URL}${page.path}`;
  return (
    <main className="min-h-screen bg-black" lang={page.lang}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: L.home, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: page.breadcrumb, item: url },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: page.lang ?? "en",
          mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
      <div className="container mx-auto px-6 md:px-10 lg:px-4 py-12 md:py-20 lg:py-24">
        <div className="mt-12 md:mt-8">
          <p className="text-center text-gray-500 text-sm mb-6">
            <Link className="hover:text-white active:text-white transition-colors" href={page.lang === "ms-MY" ? "/ms" : page.lang === "zh-MY" ? "/zh" : "/"}>
              {L.home}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white">{page.breadcrumb}</span>
          </p>
        </div>
        <section className="flex items-center justify-center">
          <div className="bg-[#151515] border border-white/5 rounded-2xl md:rounded-[2rem] p-4 md:p-12 w-full max-w-5xl">
            <div className="flex flex-col items-center text-center mb-6 md:mb-10">
              <span className="badge-eyebrow mb-4">
                <span className="badge-eyebrow-dot" />
                {page.eyebrow}
              </span>
              <h1 className="text-2xl md:text-5xl font-semibold text-white tracking-tight mb-3 md:mb-5">{page.h1}</h1>
              <div className="text-sm md:text-lg text-gray-400 max-w-3xl leading-relaxed">{page.intro}</div>
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-rounded btn-glow inline-block">
                  {L.whatsapp}
                </a>
                <Link href="/booking-form" className="px-5 py-2 rounded-full bg-[#212325] border border-white/10 text-white text-sm hover:border-[var(--primary-red)] active:border-[var(--primary-red)] transition-colors">
                  {L.form}
                </Link>
              </div>
            </div>
            <div className="blog-content max-w-3xl mx-auto">
              {page.sections.map((s) => (
                <div key={s.heading}>
                  <h2>{s.heading}</h2>
                  {s.body}
                </div>
              ))}
              <h2>{L.carsHeading}</h2>
            </div>
            <div className="max-w-3xl mx-auto overflow-x-auto rounded-xl border border-white/5 mb-8">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#212325] text-gray-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">{L.car}</th>
                    <th className="px-4 py-3 font-medium">{L.seats}</th>
                    <th className="px-4 py-3 font-medium">{L.perDay}</th>
                  </tr>
                </thead>
                <tbody>
                  {fleetPrices.map((c) => (
                    <tr key={c.href} className="border-t border-white/5">
                      <td className="px-4 py-3">
                        <Link href={c.href} className="text-white hover:text-[var(--primary-red)] active:text-[var(--primary-red)] transition-colors">
                          {c.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-gray-300">{c.seats}</td>
                      <td className="px-4 py-3 text-white font-semibold">RM{c.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <div className="mt-14 md:mt-20">
          <Faq faqs={page.faqs.map((f, i) => ({ id: i, ...f }))} eyebrow={L.faqEyebrow} heading={L.faqHeading} as="h2" />
        </div>
        <div className="text-center mt-14 md:mt-20">
          <p className="text-gray-400 mb-4 max-w-xl mx-auto">{L.ctaText}</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-rounded btn-glow inline-block">
            {L.whatsapp}
          </a>
        </div>
      </div>
      <Footer />
    </main>
  );
}

"use client";
import { useState } from "react";

export type FaqItem = { id: number | string; question: string; answer: string };

const Chevron = ({ className }: { className: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 text-red-500 transition-transform duration-300 ${className}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

/** FAQ accordion. Answers stay in the page HTML (only hidden visually) so search engines read them. */
export default function Faq({ faqs, eyebrow = "FAQ", heading = "Frequently Asked Questions", as: H = "h1" }: { faqs: FaqItem[]; eyebrow?: string; heading?: string; as?: "h1" | "h2" }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faqs" className="flex justify-center">
      <div className="w-full max-w-3xl">
        <div className="flex flex-col items-center mb-6 md:mb-12">
          <span className="badge-eyebrow mb-4">
            <span className="badge-eyebrow-dot" />
            {eyebrow}
          </span>
          <H className="text-white text-2xl md:text-5xl font-semibold tracking-tight text-center">{heading}</H>
        </div>
        <div className="space-y-3 lg:space-y-5">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.id}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group border rounded-xl lg:rounded-2xl p-4 lg:p-5 cursor-pointer transition-all duration-300 ${isOpen ? "bg-white/10 border-white/40" : "border-white/20 hover:border-white/40 active:border-white/40 hover:bg-white/5 active:bg-white/5"}`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-white text-sm lg:text-base pr-3 lg:pr-4 select-none">{f.question}</h3>
                  <div className="flex-shrink-0">
                    <Chevron className={isOpen ? "rotate-180" : ""} />
                  </div>
                </div>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100 mt-2 lg:mt-4" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="text-white/70 text-sm lg:text-base leading-relaxed">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

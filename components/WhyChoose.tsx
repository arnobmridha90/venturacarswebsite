"use client";
import Image from "next/image";
import { FaCalendarCheck, FaCarSide, FaHeadset, FaMobileScreenButton, FaTag } from "react-icons/fa6";
import { useInView } from "./useInView";

const items = [
  { icon: FaCarSide, title: "Clean & Well Maintained Cars", description: "We ensure every car is clean, safe and in top condition." },
  { icon: FaTag, title: "Affordable Rates", description: "Clear daily rates, with any extra cost told to you before you confirm." },
  { icon: FaCalendarCheck, title: "Flexible Rentals", description: "Daily, weekly or monthly. Choose what suits you best." },
  { icon: FaMobileScreenButton, title: "Easy Booking", description: "Simple booking process via WhatsApp. Fast & hassle-free." },
  { icon: FaHeadset, title: "Support 24/7", description: "We're here for you anytime, anywhere. Drive with peace of mind." },
];

export default function WhyChoose() {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-26 md:py-28 lg:py-32 xl:py-38 w-screen ml-[calc(50%-50vw)]">
      <div className={`absolute inset-0 ${seen ? "section-zoom-fx" : ""}`}>
        <Image src="/images/why-choose-bg.jpg" alt="" fill loading="lazy" sizes="100vw" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-black/5" />
      <div className="absolute inset-x-0 top-0 h-32 md:h-40 bg-[linear-gradient(to_bottom,#020202,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 md:h-40 bg-[linear-gradient(to_top,#020202,transparent)]" />
      <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-[linear-gradient(to_right,#020202,transparent)]" />
      <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-[linear-gradient(to_left,#020202,transparent)]" />
      <div className="relative z-10 container-main">
        <div className="flex flex-col items-center mb-6 md:mb-12">
          <span className="badge-eyebrow mb-3 md:mb-5">
            <span className="badge-eyebrow-dot" />
            Why Choose Us
          </span>
          <h2 className="text-2xl md:text-5xl font-bold text-white text-center tracking-tight">
            Why Choose <span className="text-[var(--primary-red)]">Ventura</span>?
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 md:gap-5">
          {items.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-[#151515]/90 border border-white/5 rounded-2xl p-3 md:p-6 flex flex-col items-center text-center hover:border-[var(--primary-red)]/40 active:border-[var(--primary-red)]/40 hover:-translate-y-1 active:-translate-y-1 transition-all duration-300"
            >
              <div className="w-9 h-9 md:w-14 md:h-14 rounded-full bg-[var(--primary-red)]/10 flex items-center justify-center mb-2 md:mb-5">
                <Icon className="text-[var(--primary-red)] text-sm md:text-2xl" />
              </div>
              <h3 className="text-white font-semibold text-xs md:text-base mb-1 md:mb-2 leading-snug">{title}</h3>
              <p className="text-white/50 text-[10px] md:text-sm leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

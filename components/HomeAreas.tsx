import Link from "next/link";

const areas = [
  { href: "/car-rental-klia", title: "KLIA & klia2", text: "Car waiting at arrivals. Airport delivery RM120 each way." },
  { href: "/car-rental-bukit-bintang", title: "Bukit Bintang & KLCC", text: "Delivered to your hotel or condo lobby in the city centre." },
  { href: "/car-rental-petaling-jaya", title: "Petaling Jaya", text: "Doorstep delivery to SS2, Damansara, Kelana Jaya and more." },
  { href: "/car-rental-prices", title: "Prices and fees", text: "Every car, delivery fee and deposit rule on one page." },
  { href: "/monthly-car-rental-kuala-lumpur", title: "Monthly rental", text: "Long-term rental with insurance and servicing included." },
];

/** Short text block with links to the area pages, so the home page explains what we do in words too. */
export default function HomeAreas() {
  return (
    <section className="relative z-10 container-main py-12 md:py-20">
      <div className="flex flex-col items-center mb-6 md:mb-12">
        <span className="badge-eyebrow mb-3 md:mb-5">
          <span className="badge-eyebrow-dot" />
          Where We Deliver
        </span>
        <h2 className="text-2xl md:text-5xl font-bold text-white text-center tracking-tight">
          Self-Drive Car Rental in <span className="text-[var(--primary-red)]">KL &amp; Selangor</span>
        </h2>
        <p className="text-white/60 text-xs md:text-base max-w-3xl text-center mt-3 md:mt-5 leading-relaxed">
          Ventura rents clean, well-kept cars from RM120 a day: the Perodua Myvi and Bezza, Honda City, Toyota Vios and Vios hybrid, and the 7-seat Alza
          and Aruz. Book on WhatsApp, send your IC or passport and licence, and we deliver the car to your door, your hotel or the airport.
        </p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-5">
        {areas.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="bg-[#151515]/90 border border-white/5 rounded-2xl p-3 md:p-6 flex flex-col hover:border-[var(--primary-red)]/40 active:border-[var(--primary-red)]/40 hover:-translate-y-1 active:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-white font-semibold text-xs md:text-base mb-1 md:mb-2 leading-snug">{a.title}</h3>
            <p className="text-white/50 text-[10px] md:text-sm leading-relaxed">{a.text}</p>
          </Link>
        ))}
      </div>
      <p className="text-center text-white/50 text-xs md:text-sm mt-6 md:mt-10">
        Baca dalam <Link href="/ms" className="text-[var(--primary-red)] hover:underline active:underline">Bahasa Melayu</Link> ·{" "}
        <Link href="/zh" className="text-[var(--primary-red)] hover:underline active:underline" lang="zh">中文</Link>
      </p>
    </section>
  );
}

"use client";
import { useMemo, useState } from "react";
import CarCard from "./CarCard";
import { studioShowcaseCars } from "@/lib/showcase";

const ALL = "All Cars";

export default function CarsGrid({ hrefs }: { hrefs: string[] }) {
  const types = useMemo(() => {
    const out: string[] = [];
    for (const c of studioShowcaseCars) if (!out.includes(c.type)) out.push(c.type);
    return out;
  }, []);
  const [active, setActive] = useState(ALL);
  const shown = studioShowcaseCars.map((car, i) => ({ car, href: hrefs[i] ?? "/cars" })).filter(({ car }) => active === ALL || car.type === active);
  return (
    <div>
      <div className="flex flex-nowrap md:flex-wrap justify-center gap-1.5 md:gap-3 mb-6 md:mb-12 overflow-x-auto md:overflow-visible px-2 md:px-0">
        {[ALL, ...types].map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`shrink-0 px-3 py-1.5 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-medium transition-colors ${active === t ? "bg-[var(--primary-red)] text-white" : "bg-[#151515] border border-white/10 text-gray-300 hover:border-[var(--primary-red)] active:border-[var(--primary-red)] hover:text-white active:text-white"}`}
          >
            {t}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="text-center text-gray-400 py-10">No cars found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map(({ car, href }, i) => (
            <CarCard key={`${car.manufacturer}-${car.model}-${car.color}-${i}`} car={car} href={href} />
          ))}
        </div>
      )}
    </div>
  );
}

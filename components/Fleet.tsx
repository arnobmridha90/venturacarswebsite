"use client";
import Link from "next/link";
import Image from "next/image";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import CarCard from "./CarCard";
import { useInView } from "./useInView";
import { studioShowcaseCars } from "@/lib/showcase";

export default function Fleet({ hrefs }: { hrefs: string[] }) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section id="cars" ref={ref} className="relative overflow-hidden py-12 md:py-20 w-screen ml-[calc(50%-50vw)] bg-black">
      <div className={`absolute inset-0 overflow-hidden ${seen ? "section-zoom-fx" : ""}`}>
        <Image src="/images/choose-ride-bg.jpg" alt="" fill loading="lazy" sizes="100vw" className="absolute inset-0 w-full h-full object-cover scale-105 translate-y-8" />
      </div>
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-x-0 top-0 h-120 md:h-90 bg-[linear-gradient(to_bottom,#020202,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-56 md:h-72 bg-[linear-gradient(to_top,#020202,transparent)]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="flex flex-col items-center mb-6 md:mb-12">
          <span className="badge-eyebrow mb-3 md:mb-5">
            <span className="badge-eyebrow-dot" />
            Our Cars
          </span>
          <h2 className="text-2xl md:text-5xl font-bold text-white text-center tracking-tight relative pb-3 md:pb-4">
            Choose Your Ride
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-[var(--primary-red)] rounded-full" />
          </h2>
        </div>
        <div className="relative px-2 md:px-14">
          <Splide
            options={{
              type: "loop",
              perPage: 4,
              gap: "1.5rem",
              padding: "0.25rem",
              arrows: true,
              pagination: false,
              autoplay: false,
              breakpoints: {
                1280: { perPage: 3, gap: "1.5rem", padding: "0.25rem" },
                1024: { perPage: 3, gap: "1.5rem", padding: "0.25rem" },
                936: { perPage: 2, gap: "1.5rem", padding: "0.25rem" },
                768: { perPage: 2, gap: "1.5rem", padding: "1.5rem" },
                560: { perPage: 1, gap: "1rem", padding: "1rem" },
              },
            }}
            aria-label="Fleet showcase carousel"
            className="fleet-showcase-splide"
          >
            {studioShowcaseCars.map((car, i) => (
              <SplideSlide key={`${car.manufacturer}-${car.model}-${car.color}-${i}`} className="h-auto pb-2">
                <CarCard car={car} href={hrefs[i] ?? "/cars"} />
              </SplideSlide>
            ))}
          </Splide>
        </div>
        <div className="flex justify-center mt-6 md:mt-12 lg:mt-16">
          <Link href="/cars" className="btn btn-rounded btn-glow px-8">
            View All Cars
          </Link>
        </div>
      </div>
    </section>
  );
}

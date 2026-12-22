"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useInView } from "./useInView";

type Rating = { rating: number; userRatingsTotal: number; mapsUrl: string };

const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-5 h-5 md:w-6 md:h-6 ${filled ? "text-yellow-500" : "text-gray-700"}`}>
    <path
      fillRule="evenodd"
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
      clipRule="evenodd"
    />
  </svg>
);

function GoogleRating() {
  const [state, setState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [data, setData] = useState<Rating | null>(null);
  useEffect(() => {
    let gone = false;
    fetch("/api/google-reviews")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (gone) return;
        if (d && typeof d.rating === "number") {
          setData(d);
          setState("ready");
        } else setState("unavailable");
      })
      .catch(() => !gone && setState("unavailable"));
    return () => {
      gone = true;
    };
  }, []);
  return (
    <div className="glass w-full h-[220px] md:h-[400px] rounded-2xl flex flex-col items-center justify-center text-center px-4 md:px-8">
      {state === "loading" && (
        <div className="animate-pulse flex flex-col items-center gap-3 md:gap-4">
          <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-white/5" />
          <div className="w-24 md:w-32 h-3 md:h-4 rounded bg-white/5" />
        </div>
      )}
      {state === "ready" && data && (
        <>
          <div className="relative w-8 h-8 md:w-14 md:h-14 mb-2 md:mb-4">
            <Image src="/icons/home/google.svg" alt="Google" fill className="object-contain" />
          </div>
          <p className="text-white text-3xl md:text-6xl font-semibold mb-1.5 md:mb-3">{data.rating.toFixed(1)}</p>
          <div className="flex items-center gap-1 mb-1.5 md:mb-3 scale-75 md:scale-100">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} filled={i < Math.round(data.rating)} />
            ))}
          </div>
          <p className="text-gray-400 text-xs md:text-base mb-3 md:mb-6">Based on {data.userRatingsTotal} Google Reviews</p>
          <a href={data.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--primary-red)] text-xs md:text-sm font-medium hover:underline active:underline">
            View on Google →
          </a>
        </>
      )}
      {state === "unavailable" && (
        <>
          <div className="relative w-8 h-8 md:w-14 md:h-14 mb-2 md:mb-4 opacity-60">
            <Image src="/icons/home/google.svg" alt="Google" fill className="object-contain" />
          </div>
          <p className="text-white text-sm md:text-xl font-medium mb-1 md:mb-2">Reviews on Google</p>
          <p className="text-gray-500 text-xs md:text-sm max-w-xs">Search for Ventura Car Rental on Google to read what renters say.</p>
        </>
      )}
    </div>
  );
}

export default function HappyCustomers() {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <section ref={ref} className="relative overflow-hidden py-24 sm:py-26 md:py-28 lg:py-24 xl:py-26 mt-6 sm:mt-8 md:mt-10 lg:mt-14 xl:mt-16 w-screen ml-[calc(50%-50vw)]">
      <div className={`absolute inset-0 ${seen ? "section-zoom-fx" : ""}`}>
        <Image src="/images/reviews-bg.jpg" alt="" fill loading="lazy" sizes="100vw" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-x-0 top-0 h-32 md:h-40 bg-[linear-gradient(to_bottom,#020202,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 md:h-40 bg-[linear-gradient(to_top,#020202,transparent)]" />
      <div className="absolute inset-y-0 left-0 w-12 md:w-24 bg-[linear-gradient(to_right,#020202,transparent)]" />
      <div className="absolute inset-y-0 right-0 w-12 md:w-24 bg-[linear-gradient(to_left,#020202,transparent)]" />
      <div className="relative z-10 container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-10 lg:gap-16 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-1">
            <span className="badge-eyebrow mb-2 md:mb-5">
              <span className="badge-eyebrow-dot" />
              Happy Customers
            </span>
            <h2 className="text-xl md:text-5xl font-bold text-white tracking-tight mb-2 md:mb-4">
              Photos from <span className="text-[var(--primary-red)]">Our Renters</span>
            </h2>
            <p className="text-white/60 text-xs md:text-base max-w-md mb-4 md:mb-8">
              Clean cars, easy pickup, and fast WhatsApp support. See the photos from real customers who&apos;ve driven with Ventura.
            </p>
            <Link href="/reviews" className="btn btn-rounded btn-glow px-5 md:px-8 text-xs md:text-sm inline-block">
              See Customer Photos
            </Link>
          </div>
          <div className="order-2">
            <GoogleRating />
          </div>
        </div>
      </div>
    </section>
  );
}

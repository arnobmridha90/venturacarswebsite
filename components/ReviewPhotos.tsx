"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";

export type ReviewPhoto = { id: number | string; name: string; photo: string; date: string };

export default function ReviewPhotos({ reviews }: { reviews: ReviewPhoto[] }) {
  const [idx, setIdx] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d: number) => setIdx((i) => (i === null ? i : (i + d + reviews.length) % reviews.length)), [reviews.length]);
  useEffect(() => {
    if (idx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [idx, close, step]);
  if (reviews.length === 0) return null;
  const cur = idx === null ? null : reviews[idx];
  const modal = cur && (
    <div className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center gap-5 p-4 sm:p-6">
      <div className="absolute inset-0" onClick={close} />
      <button onClick={close} aria-label="Close photo" className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/20 text-white transition-colors cursor-pointer">
        <FaXmark className="text-xl sm:text-2xl" />
      </button>
      {reviews.length > 1 && (
        <>
          <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/20 text-white transition-colors cursor-pointer">
            <FaChevronLeft className="text-lg sm:text-xl" />
          </button>
          <button onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/20 text-white transition-colors cursor-pointer">
            <FaChevronRight className="text-lg sm:text-xl" />
          </button>
        </>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cur.photo} alt={cur.name} className="relative z-10 max-h-[70vh] sm:max-h-[75vh] max-w-full w-auto rounded-2xl object-contain" />
      <div className="relative z-10 bg-[#151515] border border-white/10 rounded-2xl px-6 sm:px-10 py-3 sm:py-4 text-center max-w-[90vw]">
        <p className="text-white font-semibold text-base sm:text-xl truncate">{cur.name}</p>
        <p className="text-gray-400 text-xs sm:text-sm mt-0.5">{new Date(cur.date).toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" })}</p>
      </div>
    </div>
  );
  return (
    <>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4">
        {reviews.map((r, i) => (
          <button
            key={r.id}
            onClick={() => setIdx(i)}
            aria-label={`View photo from ${r.name}`}
            className="thumb-hover-fx group relative block w-full break-inside-avoid mb-3 md:mb-4 rounded-xl overflow-hidden border border-white/5 bg-[#151515] cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.photo} alt={r.name} loading="lazy" className="w-full h-auto block" />
            <span className="absolute top-3 right-3 bg-black/70 text-white text-[11px] font-medium px-2.5 py-1 rounded-full max-w-[calc(100%-1.5rem)] truncate">{r.name}</span>
          </button>
        ))}
      </div>
      {mounted && modal ? createPortal(modal, document.body) : null}
    </>
  );
}

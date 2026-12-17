"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ImageGallery from "react-image-gallery";
import { FaXmark } from "react-icons/fa6";

type Img = { original: string; thumbnail: string; originalAlt?: string };

export default function GalleryModal({ isOpen, onClose, images }: { isOpen: boolean; onClose: () => void; images: Img[] }) {
  const [mounted, setMounted] = useState(false);
  const [loaded, setLoaded] = useState<Set<string>>(new Set());
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);
  useEffect(() => {
    if (!isOpen) setLoaded(new Set());
  }, [isOpen, images]);
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);
  const markLoaded = useCallback((src: string) => setLoaded((s) => new Set(s).add(src)), []);
  const renderItem = useCallback(
    (item: Img) => {
      const done = loaded.has(item.original);
      return (
        <div className="image-gallery-image-wrapper">
          {!done && (
            <div className="gallery-skeleton">
              <div className="gallery-skeleton-shimmer" />
              <div className="gallery-skeleton-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
            </div>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="image-gallery-image"
            src={item.original}
            alt={item.originalAlt || ""}
            onLoad={() => markLoaded(item.original)}
            style={{ opacity: done ? 1 : 0, transition: "opacity 0.3s ease-in-out" }}
          />
        </div>
      );
    },
    [loaded, markLoaded]
  );
  if (!isOpen || !mounted) return null;
  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <button onClick={onClose} className="absolute top-6 right-6 z-50 p-2 bg-white/10 hover:bg-white/20 active:bg-white/20 rounded-full text-white transition-colors cursor-pointer" aria-label="Close gallery">
        <FaXmark className="text-2xl" />
      </button>
      <div className="absolute inset-0" onClick={onClose} />
      <div onClick={(e) => e.stopPropagation()} className="ventura-gallery relative w-full max-w-5xl mx-auto z-10">
        <div className="w-full">
          <ImageGallery
            items={images}
            showPlayButton={false}
            showFullscreenButton
            showThumbnails
            showNav
            thumbnailPosition="bottom"
            showIndex
            slideDuration={0}
            renderItem={renderItem as never}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}

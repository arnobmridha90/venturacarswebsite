"use client";
import Link from "next/link";
import { useCallback, useState } from "react";
import { FaCalendarDays, FaGasPump, FaImages, FaPalette, FaUserGroup } from "react-icons/fa6";
import { RiSteering2Fill } from "react-icons/ri";
import GalleryModal from "./GalleryModal";
import { colorSlug, getColorSwatchHex, matchColorName } from "@/lib/colors";
import { resolveShowcaseColorName } from "@/lib/showcase";

export type ColorGroup = { color: string; images: { original: string; thumbnail: string }[] };
export type CarDetailProps = {
  type: string;
  title: string;
  seats: number;
  fuelType: string;
  years: string;
  colorGroups: ColorGroup[];
  alt: string;
  priceRM: number;
  slug: string;
  initialColor?: string | null;
};

export default function CarDetail({ type, title, seats, fuelType, years, colorGroups, alt, priceRM, slug, initialColor }: CarDetailProps) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [color, setColor] = useState<string>(
    () => (initialColor ? matchColorName(colorGroups.map((g) => g.color), initialColor) : undefined) ?? colorGroups[0]?.color ?? ""
  );
  const nice = useCallback((c: string) => resolveShowcaseColorName(title, c), [title]);
  const choose = useCallback(
    (c: string) => {
      setColor(c);
      window.history.replaceState(null, "", `/cars/${slug}/${colorSlug(nice(c))}`);
    },
    [slug, nice]
  );
  if (colorGroups.length === 0) return null;
  const group = colorGroups.find((g) => g.color === color) ?? colorGroups[0];
  const images = group.images;
  if (images.length === 0) return null;
  const [first, ...rest] = images;
  const specs = [
    { icon: FaUserGroup, label: "Seats", value: `${seats} Person` },
    { icon: RiSteering2Fill, label: "Transmission", value: "Auto" },
    { icon: FaGasPump, label: "Fuel Type", value: fuelType },
    { icon: FaCalendarDays, label: "Year", value: years },
  ];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
      <div className="lg:col-span-3">
        <div className="flex md:flex-wrap gap-1.5 md:gap-2 mb-4">
          {colorGroups.map((g) => (
            <button
              key={g.color}
              onClick={() => choose(g.color)}
              className={`flex-1 max-w-[50%] md:max-w-none md:flex-none md:shrink-0 text-center px-2.5 py-1 md:px-4 md:py-2 rounded-full text-[10px] md:text-sm font-medium transition-colors cursor-pointer ${g.color === group.color ? "bg-[var(--primary-red)] text-white" : "bg-[#151515] border border-white/10 text-gray-300 hover:border-[var(--primary-red)] active:border-[var(--primary-red)] hover:text-white active:text-white"}`}
            >
              {nice(g.color)}
            </button>
          ))}
        </div>
        <div className="group relative rounded-2xl overflow-hidden bg-[#151515] border border-white/5">
          <div className="thumb-hover-fx aspect-[16/10] w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={first.original} alt={`${alt} — ${nice(group.color)}`} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <button
              onClick={() => setGalleryOpen(true)}
              className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 hover:bg-black/80 active:bg-black/80 text-white text-sm transition-colors cursor-pointer"
            >
              <FaImages className="text-lg" />
              View all {images.length} photos
            </button>
          )}
        </div>
        {rest.length > 0 && (
          <div className="grid grid-cols-4 gap-3 mt-3">
            {rest.slice(0, 4).map((img, i) => (
              <button key={i} onClick={() => setGalleryOpen(true)} className="aspect-[4/3] rounded-lg overflow-hidden cursor-pointer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.original}
                  alt={`${alt} — ${nice(group.color)} photo ${i + 2}`}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 active:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        )}
        <GalleryModal isOpen={galleryOpen} onClose={() => setGalleryOpen(false)} images={images} />
      </div>
      <div className="lg:col-span-2">
        <p className="text-[var(--primary-red)] text-sm md:text-base font-medium mb-2">{type}</p>
        <h1 className="text-2xl md:text-5xl font-bold text-white mb-3">{title}</h1>
        <p className="mb-6">
          <span className="text-white text-2xl md:text-3xl font-bold">RM{priceRM}</span>
          <span className="text-gray-400 text-sm md:text-base">/day</span>
        </p>
        <h2 className="text-gray-500 text-xs uppercase tracking-wide mb-2">Specifications</h2>
        <div className="grid grid-cols-2 gap-3 mb-3">
          {specs.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 bg-[#151515] border border-white/5 rounded-xl p-4">
              <Icon className="text-[var(--primary-red)] text-lg shrink-0" />
              <div>
                <p className="text-gray-500 text-xs">{label}</p>
                <p className="text-white text-sm font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-[#151515] border border-white/5 rounded-xl p-4 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <FaPalette className="text-[var(--primary-red)] text-lg shrink-0" />
            <h2 className="text-gray-500 text-xs">Colors Available</h2>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            {colorGroups.map((g) => (
              <button
                key={g.color}
                onClick={() => choose(g.color)}
                title={nice(g.color)}
                aria-label={nice(g.color)}
                className={`w-7 h-7 rounded-full border-2 shrink-0 cursor-pointer transition-transform ${g.color === group.color ? "border-white scale-110" : "border-white/20 hover:scale-105 active:scale-105"}`}
                style={{ backgroundColor: getColorSwatchHex(g.color) }}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Link href={`/booking-form?name=${encodeURIComponent(title)}&color=${encodeURIComponent(group.color)}`} className="btn btn-rounded btn-glow text-center">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
}

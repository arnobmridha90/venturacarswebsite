import Link from "next/link";
import Image from "next/image";
import { FaCalendarDays, FaGasPump, FaUserGroup } from "react-icons/fa6";
import { RiSteering2Fill } from "react-icons/ri";
import { showcasePrice, type ShowcaseCar } from "@/lib/showcase";

export default function CarCard({ car, href }: { car: ShowcaseCar; href: string }) {
  const price = showcasePrice(car);
  const model = car.displayModel ?? car.model;
  return (
    <div className="group bg-[#151515]/90 border border-white/5 rounded-2xl overflow-hidden h-full flex flex-col hover:border-[var(--primary-red)]/40 active:border-[var(--primary-red)]/40 hover:shadow-2xl active:shadow-2xl hover:shadow-red-500/20 active:shadow-red-500/20 transition-all duration-300">
      <div className="thumb-hover-fx relative aspect-[4/3] bg-gradient-to-b from-white/[0.04] to-transparent flex items-center justify-center p-4">
        <Image
          src={car.image}
          alt={`${car.manufacturer} ${model} — ${car.color}`}
          width={1414}
          height={695}
          loading="lazy"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="w-full h-full object-contain translate-y-5 drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
        />
        <span className="absolute top-3 right-3 bg-black/70 text-white text-[11px] font-medium px-2.5 py-1 rounded-full">{car.color}</span>
      </div>
      <div className="p-4 md:p-5 flex flex-col flex-1">
        <p className="text-gray-500 text-[11px] uppercase tracking-wide">{car.manufacturer}</p>
        <h3 className="text-white font-semibold text-base md:text-lg leading-tight">{model}</h3>
        <p className="text-gray-500 text-xs md:text-sm mt-0.5 mb-3">{car.color}</p>
        <p className="text-white text-sm mb-4">
          <span className="font-semibold">RM{price}</span>
          <span className="text-gray-400">/day</span>
        </p>
        <div className="grid grid-cols-2 gap-2 mb-5">
          <div className="flex items-center gap-2 bg-[#212325] py-2 px-3 rounded-lg">
            <FaUserGroup className="text-gray-400 text-sm flex-shrink-0" />
            <span className="text-gray-300 text-xs">{car.seats} Person</span>
          </div>
          <div className="flex items-center gap-2 bg-[#212325] py-2 px-3 rounded-lg">
            <RiSteering2Fill className="text-gray-400 text-sm flex-shrink-0" />
            <span className="text-gray-300 text-xs">{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2 bg-[#212325] py-2 px-3 rounded-lg">
            <FaGasPump className="text-gray-400 text-sm flex-shrink-0" />
            <span className="text-gray-300 text-xs">{car.fuel}</span>
          </div>
          <div className="flex items-center gap-2 bg-[#212325] py-2 px-3 rounded-lg">
            <FaCalendarDays className="text-gray-400 text-sm flex-shrink-0" />
            <span className="text-gray-300 text-xs">{car.year}</span>
          </div>
        </div>
        <Link href={href} className="btn btn-square px-5 py-2 text-xs inline-block text-center mt-auto">
          View {car.manufacturer} {model} Details
        </Link>
      </div>
    </div>
  );
}

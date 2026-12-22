"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaChevronDown, FaXmark } from "react-icons/fa6";
import { useBooking } from "./BookingContext";
import DateTimeInput from "./DateTimeInput";
import { fmtField, fmtLong } from "@/lib/dates";
import { colorGroupKey } from "@/lib/colors";
import { resolveShowcaseColorName, resolveShowcaseImage } from "@/lib/showcase";
import { trackBookingSent } from "@/lib/tracking";
import { WHATSAPP_NUMBER } from "@/lib/site";

type DropdownCar = { id: number; name: string; image: string; manfacture_year?: number | null; color?: string | null };

function label(c: DropdownCar) {
  const extra: string[] = [];
  if (c.manfacture_year) extra.push(String(c.manfacture_year));
  if (c.color) extra.push(`(${resolveShowcaseColorName(c.name, c.color)})`);
  const name = c.name
    .trim()
    .split(/\s+/)
    .map((w) => (w.length <= 3 ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
    .join(" ");
  return extra.length ? `${name} ${extra.join(" ")}` : name;
}

function DateField({ label: l, value }: { label: string; value: Date | null }) {
  return (
    <div className="cursor-pointer group select-none w-full">
      <div className="flex items-center gap-2 mb-2 text-white">
        <Image src="/icons/home/calender-outline.svg" alt="Calendar" width={16} height={16} className="w-4 h-4 md:w-5 md:h-5 opacity-70" />
        <span className="text-sm md:text-base font-medium">{l}</span>
        <Image src="/icons/home/arrow-down-white.svg" alt="Arrow" width={10} height={10} className="w-2.5 h-2.5 md:w-3 md:h-3 opacity-50 ml-1" />
      </div>
      <div className="pl-6">
        {value ? (
          <span className="text-white text-xs md:text-sm font-semibold">{fmtField(value)}</span>
        ) : (
          <span className="text-gray-400 text-xs md:text-sm">Select date &amp; time</span>
        )}
      </div>
    </div>
  );
}

export default function BookingForm() {
  const ctx = useBooking();
  const [pickup, setPickup] = useState<Date | null>(ctx.pickupDate);
  const [ret, setRet] = useState<Date | null>(ctx.returnDate);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(ctx.phoneNumber || "");
  const [receiver, setReceiver] = useState("");
  const [err, setErr] = useState({ name: false, phone: false, dates: false, car: false });
  const [cars, setCars] = useState<DropdownCar[]>([]);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { selectedCarId, setSelectedCarId } = ctx;

  useEffect(() => {
    fetch("/api/home/car-dropdown-list")
      .then((r) => (r.ok ? r.json() : []))
      .then((list: DropdownCar[]) => {
        const seen = new Map<string, DropdownCar>();
        for (const c of list) {
          const k = `${c.name.trim().toLowerCase()}|${c.manfacture_year ?? ""}|${colorGroupKey(c.color || "")}`;
          if (!seen.has(k)) seen.set(k, c);
        }
        const unique = Array.from(seen.values());
        setCars(unique);
        const q = new URLSearchParams(window.location.search);
        const wanted = q.get("name");
        if (wanted) {
          const n = wanted.trim().toLowerCase();
          const ck = colorGroupKey(q.get("color") || "");
          const hit =
            unique.find((c) => c.name.trim().toLowerCase() === n && colorGroupKey(c.color || "") === ck) ??
            unique.find((c) => c.name.trim().toLowerCase() === n);
          if (hit) setSelectedCarId(hit.id);
        }
      })
      .catch((e) => console.error("Failed to fetch cars:", e));
    fetch("/api/home")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.form_receiving_number && setReceiver(d.form_receiving_number))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const car = cars.find((c) => c.id === selectedCarId);

  const submit = () => {
    const e = { name: !name.trim(), phone: !phone.trim(), dates: !pickup || !ret, car: !selectedCarId };
    setErr(e);
    if (e.name || e.phone || e.dates || e.car) return;
    let carText = "Not Selected";
    if (car) {
      const extra: string[] = [];
      if (car.manfacture_year) extra.push(String(car.manfacture_year));
      if (car.color) extra.push(car.color);
      carText = extra.length ? `${car.name} (${extra.join(", ")})` : car.name;
    }
    const text = `I would like to book a car with the following details:\n\nName: ${name}\nPhone: ${phone}\nCar: ${carText}\nPick-up: ${pickup ? fmtLong(pickup) : ""}\nReturn: ${ret ? fmtLong(ret) : ""}`;
    const to = (receiver || WHATSAPP_NUMBER).replace(/\D/g, "");
    trackBookingSent({ car: carText });
    setSent(true);
    window.open(`https://wa.me/${to}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="booking-form" className="bg-[#151515] rounded-3xl py-8 md:py-12 px-4 md:px-8 flex justify-center border border-white/5 shadow-xl shadow-black/20">
      <div className="w-full max-w-6xl">
        <div className="flex flex-col items-center lg:items-start mb-10">
          <span className="badge-eyebrow mb-4">
            <span className="badge-eyebrow-dot" />
            Reserve Your Ride
          </span>
          <h1 className="text-2xl md:text-5xl text-white font-semibold tracking-tight text-center lg:text-left">Booking Form</h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-start">
          <div className="space-y-8">
            <div className={`flex items-start md:items-center justify-between border-b pb-6 transition-colors ${err.dates ? "border-red-500" : "border-gray-700"}`}>
              <div className="flex-1">
                <DateTimeInput
                  label="Pick-up date and time"
                  value={pickup}
                  onChange={(d) => {
                    setPickup(d);
                    if (err.dates && d && ret) setErr((x) => ({ ...x, dates: false }));
                  }}
                >
                  <DateField label="Pick-up Date" value={pickup} />
                </DateTimeInput>
              </div>
              <div className="w-[1px] h-10 bg-gray-700 mx-4 md:mx-8 self-center" />
              <div className="flex-1">
                <DateTimeInput
                  label="Return date and time"
                  value={ret}
                  min={pickup}
                  onChange={(d) => {
                    setRet(d);
                    if (err.dates && pickup && d) setErr((x) => ({ ...x, dates: false }));
                  }}
                >
                  <DateField label="Return Date" value={ret} />
                </DateTimeInput>
              </div>
            </div>
            {err.dates && <p role="alert" className="text-red-400 text-xs mt-1">Please select both dates.</p>}
            <div className="flex flex-col gap-2">
              <label htmlFor="bf-name" className="text-white text-sm font-medium ml-1">Your Name</label>
              <div className={`flex items-center bg-transparent border rounded-xl px-4 py-3 focus-within:bg-[#212325] transition-all duration-300 group ${err.name ? "border-red-500" : "border-gray-600 focus-within:border-white/40"}`}>
                <div className="text-gray-400 group-focus-within:text-white mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  id="bf-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (err.name) setErr((x) => ({ ...x, name: false }));
                  }}
                  placeholder="Enter your full name"
                  className="bg-transparent w-full text-white placeholder-gray-500 outline-none text-base"
                />
              </div>
              {err.name && <p role="alert" className="text-red-400 text-xs">Name is required.</p>}
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="bf-phone" className="text-white text-sm font-medium ml-1">Your Phone Number</label>
              <div className={`flex items-center bg-transparent border rounded-xl px-4 py-3 focus-within:bg-[#212325] transition-all duration-300 group ${err.phone ? "border-red-500" : "border-gray-600 focus-within:border-white/40"}`}>
                <div className="text-gray-400 group-focus-within:text-white mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.96 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 4.5z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  id="bf-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value.replace(/\D/g, ""));
                    if (err.phone) setErr((x) => ({ ...x, phone: false }));
                  }}
                  placeholder="0123456789"
                  className="bg-transparent w-full text-white placeholder-gray-500 outline-none text-base"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6 md:self-end">
            <div className={`bg-[#212325] rounded-xl md:rounded-2xl p-3 md:p-4 min-h-[180px] flex flex-col relative border shadow-2xl transition-colors ${err.car ? "border-red-500" : "border-white/5"}`}>
              <div className="relative z-20">
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                  aria-expanded={open}
                  aria-label={car ? `Car: ${label(car)}. Change car` : "Choose your car"}
                  className="w-full bg-[#151515] border border-gray-700 rounded-xl px-4 py-3 flex items-center justify-between text-white hover:border-gray-500 active:border-gray-500 transition-colors"
                >
                  <span className={car ? "text-white" : "text-gray-500"}>{car ? label(car) : "Choose Your Car"}</span>
                  <FaChevronDown size={14} className={`text-red-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#2a2d30] border border-gray-700 rounded-xl shadow-xl overflow-y-auto max-h-72 z-30">
                    {cars.map((c) => (
                      <button
                        type="button"
                        key={c.id}
                        onClick={() => {
                          setSelectedCarId(c.id);
                          setOpen(false);
                          if (err.car) setErr((x) => ({ ...x, car: false }));
                        }}
                        className="block w-full text-left px-4 py-3 hover:bg-white/5 active:bg-white/5 cursor-pointer text-white text-sm border-b border-white/5 last:border-0"
                      >
                        {label(c)}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-4 flex-1 relative flex items-center">
                {car ? (
                  <div className="w-full bg-[#151515] rounded-xl p-4 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCarId(null)}
                      aria-label="Unselect car"
                      title="Unselect car"
                      className="w-6 h-6 bg-[#E33636] hover:bg-[#c92e2e] active:bg-[#c92e2e] rounded-md flex-shrink-0 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <FaXmark className="text-white text-xs" />
                    </button>
                    <div className="relative flex-1 h-28 md:h-36">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img loading="lazy" src={resolveShowcaseImage(car.name, car.color || undefined) ?? car.image} alt={car.name} className="w-full h-full object-contain" />
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-0 pointer-events-none">
                    <div className="w-full h-[80px] opacity-10 grayscale scale-90 relative">
                      <Image src="/images/red-car.png" alt="Placeholder" fill className="object-contain" />
                    </div>
                    <p className="text-gray-600 text-xs mt-2">Please select a car from the list</p>
                  </div>
                )}
              </div>
            </div>
            {err.car && <p role="alert" className="text-red-400 text-xs -mt-4 text-center md:text-left">Please select a car.</p>}
            <button onClick={submit} className="w-full bg-[#e0312a] hover:bg-[#c92e2e] active:bg-[#c92e2e] text-white text-lg py-4 rounded-md transition-colors">
              Book Now
            </button>
            <p className="text-gray-400 text-xs text-center">
              We use your name and phone number only to arrange this rental. See our <Link className="legal-link" href="/privacy-policy">Privacy Policy</Link> and{" "}
              <Link className="legal-link" href="/terms-and-conditions">Terms</Link>, including{" "}
              <Link className="legal-link" href="/terms-and-conditions#refunds">refunds and cancellation</Link>.
            </p>
            {sent && (
              <p className="text-gray-400 text-xs text-center" role="status">
                Thank you. WhatsApp is opening with your booking details, just press send.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

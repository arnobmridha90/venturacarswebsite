"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useBooking } from "./BookingContext";
import DateTimeInput from "./DateTimeInput";
import { fmtShort } from "@/lib/dates";

function Field({ label, value }: { label: string; value: Date | null }) {
  return (
    <div className="flex items-center gap-1.5 md:gap-3 w-full min-w-0 cursor-pointer group relative select-none">
      <Image src="/icons/home/calender-outline.svg" alt="Calendar" width={20} height={20} className="w-4 h-4 md:w-6 md:h-6 flex-shrink-0" />
      <div className="flex flex-col min-w-0">
        <span className="text-white font-medium text-[11px] md:text-base flex items-center gap-1 md:gap-2 whitespace-nowrap">
          {label}
          <Image src="/icons/home/arrow-down-white.svg" alt="Arrow" width={12} height={12} className="w-2 h-2 md:w-3 md:h-3 mt-0.5 md:mt-1 flex-shrink-0" />
        </span>
        {value ? (
          <span className="text-white text-[11px] md:text-sm font-semibold truncate max-w-[100px] md:max-w-[140px]">{fmtShort(value)}</span>
        ) : (
          <span className="text-gray-400 text-[11px] md:text-sm whitespace-nowrap">Select date &amp; time</span>
        )}
      </div>
    </div>
  );
}

export default function BookingBar() {
  const { pickupDate, setPickupDate, returnDate, setReturnDate, phoneNumber, setPhoneNumber } = useBooking();
  const router = useRouter();
  const [err, setErr] = useState({ dates: false, phone: false });

  return (
    <div className="w-full max-w-6xl mx-auto p-0 md:p-4 flex justify-center">
      <div className="flex flex-col w-full md:w-4xl">
        <div
          className={`group bg-[#151515] w-full rounded-2xl p-5 md:p-8 flex flex-col lg:flex-row items-center gap-4 lg:gap-0 justify-between border shadow-xl shadow-black/20 transition-all duration-300 hover:border-[var(--primary-red)]/60 active:border-[var(--primary-red)]/60 hover:shadow-[0_0_20px_3px_color-mix(in_srgb,var(--primary-red)_50%,transparent)] active:shadow-[0_0_20px_3px_color-mix(in_srgb,var(--primary-red)_50%,transparent)] hover:-translate-y-1 active:-translate-y-1 ${err.dates || err.phone ? "border-red-500 shadow-[0_0_20px_3px_rgba(220,38,38,0.5)]" : "border-white/5"}`}
        >
          <div className="w-full lg:w-auto grid grid-cols-[1fr_auto_1fr] items-center gap-4 lg:flex lg:items-center lg:gap-0">
            <div className="flex justify-center md:justify-start min-w-0">
              <DateTimeInput
                label="Pick-up date and time"
                value={pickupDate}
                onChange={(d) => {
                  setPickupDate(d);
                  if (err.dates && d && returnDate) setErr((e) => ({ ...e, dates: false }));
                }}
              >
                <Field label="Pick-up Date" value={pickupDate} />
              </DateTimeInput>
            </div>
            <div className="block md:hidden w-[1px] h-full bg-gray-600/50 mx-auto min-h-[40px]" />
            <div className="hidden md:block w-[1px] h-10 bg-gray-600/50 mx-6" />
            <div className="flex justify-center md:justify-start min-w-0">
              <DateTimeInput
                label="Return date and time"
                value={returnDate}
                min={pickupDate}
                onChange={(d) => {
                  setReturnDate(d);
                  if (err.dates && pickupDate && d) setErr((e) => ({ ...e, dates: false }));
                }}
              >
                <Field label="Return Date" value={returnDate} />
              </DateTimeInput>
            </div>
          </div>
          <div className="hidden lg:block w-[1px] h-10 bg-gray-600/50 mx-4" />
          <div className="w-full lg:w-auto lg:flex-grow px-0 lg:px-2">
            <div className={`flex items-center border rounded-lg p-1.5 w-full transition-colors ${err.phone ? "border-red-500" : "border-gray-600"}`}>
              <div className="bg-[var(--primary-red)] p-2 rounded flex items-center justify-center flex-shrink-0">
                <Image src="/icons/home/phone-white.svg" alt="Phone" width={16} height={16} className="w-4 h-4" />
              </div>
              <input
                type="text"
                inputMode="numeric"
                placeholder="Your Phone Number"
                aria-label="Your phone number"
                aria-invalid={err.phone}
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value.replace(/\D/g, ""));
                  if (err.phone) setErr((x) => ({ ...x, phone: false }));
                }}
                className="bg-transparent text-white placeholder-gray-400 text-sm px-3 w-full outline-none focus:ring-0"
              />
            </div>
          </div>
          <button
            onClick={() => {
              const dates = !pickupDate || !returnDate;
              const phone = !phoneNumber.trim();
              setErr({ dates, phone });
              if (!dates && !phone) router.push("/booking-form");
            }}
            className="btn btn-square btn-glow w-full h-auto md:h-11 lg:w-auto whitespace-nowrap"
          >
            Book Now
          </button>
        </div>
        <div className="flex flex-col md:flex-row gap-2 md:gap-6 px-6 mt-2">
          {err.dates && <p role="alert" className="text-red-400 text-xs">Please select both dates.</p>}
          {err.phone && <p role="alert" className="text-red-400 text-xs">Please enter your phone number.</p>}
          <p className="text-gray-400 text-xs">
            Your number is only used to fill in your booking form. <Link className="legal-link" href="/privacy-policy">Privacy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

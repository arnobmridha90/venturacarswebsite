"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaChevronDown, FaXmark } from "react-icons/fa6";
import { WHATSAPP_URL } from "@/lib/site";

const mainLinks = [
  { name: "Home", href: "/" },
  { name: "Cars", href: "/cars" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "Terms & Conditions", href: "/terms-and-conditions" },
];
const menuLinks = [
  { name: "About Us", href: "/about-us" },
  { name: "Blog", href: "/blog" },
  { name: "Reviews", href: "/reviews" },
  { name: "Booking Form", href: "/booking-form" },
  { name: "FAQ", href: "/faq" },
  { name: "Car Rental at KLIA", href: "/car-rental-klia" },
  { name: "Monthly Car Rental", href: "/monthly-car-rental-kuala-lumpur" },
  { name: "Prices & Fees", href: "/car-rental-prices" },
  { name: "Privacy Policy & Data Deletion", href: "/privacy-policy" },
  { name: "Contact Us", href: WHATSAPP_URL },
];
const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menu]);

  const shell = scrolled ? "glass" : "bg-[#151515] border border-white/5";
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 container-main">
      <div className={`hidden lg:flex items-center justify-between rounded-2xl px-8 py-4 shadow-lg transition-all duration-300 ${shell}`}>
        <Link href="/" aria-label="Ventura home page">
          <Image src="/logo-light.svg" alt="Ventura logo" width={140} height={44} priority className="h-10 w-auto" />
        </Link>
        <div className="flex items-center gap-6 xl:gap-8">
          <div className="flex items-center gap-5 xl:gap-7">
            {mainLinks.map((l) => (
              <Link key={l.name} href={l.href} className="text-white/90 hover:text-white active:text-white font-medium transition-colors text-sm">
                {l.name}
              </Link>
            ))}
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenu((v) => !v)}
                className="flex items-center gap-1.5 text-white/90 hover:text-white active:text-white font-medium transition-colors text-sm cursor-pointer"
                aria-expanded={menu}
                aria-haspopup="true"
              >
                Menu
                <FaChevronDown className={`w-2.5 h-2.5 transition-transform ${menu ? "rotate-180" : ""}`} />
              </button>
              <div
                inert={!menu}
                className={`absolute right-0 top-full mt-3 w-56 rounded-xl bg-[#111111] border border-white/10 p-2 shadow-xl origin-top-right transition-all duration-150 ${menu ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
              >
                {menuLinks.map((l) => (
                  <Link
                    key={l.name}
                    href={l.href}
                    {...ext(l.href)}
                    onClick={() => setMenu(false)}
                    className="block px-3 py-2 rounded-lg text-white/80 hover:text-white active:text-white hover:bg-white/5 active:bg-white/5 transition-colors text-sm"
                  >
                    {l.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-rounded btn-glow">
            WhatsApp Us
          </a>
        </div>
      </div>

      <div className={`lg:hidden rounded-xl px-2 py-2 shadow-lg transition-all duration-300 ${shell}`}>
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Ventura home page">
            <Image src="/logo-light.svg" alt="Ventura logo" width={120} height={36} priority className="h-7 w-auto" />
          </Link>
          <div className="flex items-center gap-2">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-rounded btn-glow">
              WhatsApp Us
            </a>
            <button onClick={() => setOpen(!open)} className="text-white p-2 rounded-lg hover:bg-white/10 active:bg-white/10 transition-colors" aria-label="Toggle menu" aria-expanded={open}>
              {open ? <FaXmark className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
            </button>
          </div>
        </div>
        <div inert={!open} className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="overflow-hidden">
            <div className="mt-4 space-y-3 border-t border-white/5 pt-4">
              {mainLinks.map((l) => (
                <Link key={l.name} href={l.href} onClick={() => setOpen(false)} className="block text-white/80 hover:text-white active:text-white text-sm font-medium">
                  {l.name}
                </Link>
              ))}
              <div className="border-t border-white/5 pt-3 space-y-3">
                {menuLinks.map((l) => (
                  <Link
                    key={l.name}
                    href={l.href}
                    {...ext(l.href)}
                    onClick={() => setOpen(false)}
                    className="block text-white/80 hover:text-white active:text-white text-sm font-medium"
                  >
                    {l.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;

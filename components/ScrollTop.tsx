"use client";
import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-8 left-8 z-50">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="bg-[var(--primary-red)] text-white w-10 h-10 md:w-12 md:h-12 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 active:scale-110 hover:bg-[#a82520] active:bg-[#a82520] focus:outline-none"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="text-lg md:text-xl" />
      </button>
    </div>
  );
}

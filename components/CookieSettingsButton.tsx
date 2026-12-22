"use client";
import { OPEN_COOKIE_SETTINGS } from "@/lib/consent";

export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} style={{ cursor: "pointer" }} onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
      Cookie settings
    </button>
  );
}

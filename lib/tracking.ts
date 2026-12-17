"use client";
import { ADS_BOOKING_CONVERSION, ADS_WHATSAPP_CONVERSION } from "./site";

type Gtag = (...args: unknown[]) => void;
function gtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  return typeof g === "function" ? g : null;
}

/** Fires the Google Ads "VEN WhatsApp tap" conversion and a GA4 whatsapp_click event. */
export function trackWhatsAppTap(href: string, callback?: () => void) {
  const g = gtag();
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    callback?.();
  };
  if (!g) return finish();
  g("event", "whatsapp_click", { link_url: href, page_path: window.location.pathname });
  g("event", "conversion", { send_to: ADS_WHATSAPP_CONVERSION, event_callback: finish });
  // Never hold the visitor back for long.
  window.setTimeout(finish, 1000);
}

/** Fires the Google Ads "VEN Booking form sent" conversion and a GA4 generate_lead event. */
export function trackBookingSent(details: Record<string, string>) {
  const g = gtag();
  if (!g) return;
  g("event", "generate_lead", { form_name: "booking_form", ...details });
  g("event", "conversion", { send_to: ADS_BOOKING_CONVERSION });
}

export function isWhatsAppHref(href: string | null | undefined) {
  return !!href && /^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href);
}

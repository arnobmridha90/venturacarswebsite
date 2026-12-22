"use client";
import Script from "next/script";
import { useEffect, useState } from "react";
import CookieBanner from "./CookieBanner";
import { clearTrackers, OPEN_COOKIE_SETTINGS, readConsent, saveConsent, type Consent } from "@/lib/consent";
import { ADS_ID, AHREFS_KEY, GA4_ID, META_PIXEL_ID } from "@/lib/site";
import { isWhatsAppHref, trackWhatsAppTap } from "@/lib/tracking";

/**
 * GA4 (kept), Google Ads tag (new), Meta pixel (kept), Ahrefs analytics (kept).
 * None of them load until the visitor accepts in the cookie banner; the choice can be changed from the footer.
 * Google AdSense from the old site is intentionally not loaded.
 * Once accepted, every tap on a WhatsApp link anywhere on the site counts as an Ads conversion.
 */
export default function Analytics() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [asking, setAsking] = useState(false);
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    setConsent(saved);
    setAsking(saved === null);
    const reopen = () => {
      setReopened(true);
      setAsking(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  const choose = (c: Consent) => {
    saveConsent(c);
    setAsking(false);
    if (consent === "all" && c === "necessary") {
      // The scripts are already running on this page: clear what they stored and start again without them.
      clearTrackers();
      window.location.reload();
      return;
    }
    setConsent(c);
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!isWhatsAppHref(href)) return;
      const newTab = a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey;
      if (newTab) {
        trackWhatsAppTap(href!);
        return; // browser opens the new tab itself, this page stays and the hit is sent
      }
      e.preventDefault();
      trackWhatsAppTap(href!, () => {
        window.location.href = a.href;
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      {asking && <CookieBanner focus={reopened} onChoose={choose} />}
      {consent === "all" && (
        <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_ID}');
gtag('config', '${ADS_ID}');`}
      </Script>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
      </Script>
      <Script src="https://analytics.ahrefs.com/analytics.js" data-key={AHREFS_KEY} strategy="afterInteractive" />
        </>
      )}
    </>
  );
}

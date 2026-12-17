"use client";
import Script from "next/script";
import { useEffect } from "react";
import { ADS_ID, AHREFS_KEY, GA4_ID, META_PIXEL_ID } from "@/lib/site";
import { isWhatsAppHref, trackWhatsAppTap } from "@/lib/tracking";

/**
 * GA4 (kept), Google Ads tag (new), Meta pixel (kept), Ahrefs analytics (kept).
 * Google AdSense from the old site is intentionally not loaded.
 * Every tap on a WhatsApp link anywhere on the site counts as an Ads conversion.
 */
export default function Analytics() {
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
  );
}

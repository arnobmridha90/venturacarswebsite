"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Consent } from "@/lib/consent";

/** Asks before any analytics or advertising cookie is set. Both answers are one tap and look the same. */
export default function CookieBanner({ focus, onChoose }: { focus: boolean; onChoose: (c: Consent) => void }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (focus) ref.current?.focus();
  }, [focus]);
  return (
    <section ref={ref} tabIndex={-1} aria-label="Cookie choices" className="cookie-banner">
      <p>
        With your OK, we use Google, Meta and Ahrefs tools to see how visitors use the site and measure our ads. They set cookies and see your IP address.
        The site works the same if you say no. <Link href="/privacy-policy#cookies">Cookie policy</Link>
      </p>
      <div>
        <button type="button" onClick={() => onChoose("necessary")}>
          Reject
        </button>
        <button type="button" onClick={() => onChoose("all")}>
          Accept
        </button>
      </div>
    </section>
  );
}

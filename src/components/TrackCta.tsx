"use client";

import { useEffect } from "react";
import { recordLead, track } from "@/lib/analytics";

/**
 * Fires a dataLayer event when a visitor taps a call, text or email link.
 * Uses one delegated listener on document, so every CTA across the site
 * (header phone, footer, sticky bar, quote-form fallback buttons) is tracked
 * without touching each component. GTM maps these to GA4 tags.
 */
const CTA_PREFIXES: Array<[string, string]> = [
  ["tel:", "call_click"],
  ["sms:", "text_click"],
  ["mailto:", "email_click"],
];

export default function TrackCta() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement).closest("a[href]");
      if (!el) return;
      const href = el.getAttribute("href") ?? "";
      for (const [prefix, eventName] of CTA_PREFIXES) {
        if (href.toLowerCase().startsWith(prefix)) {
          const label = el.className || "cta";
          track(eventName, { label });
          if (eventName === "call_click" || eventName === "text_click") {
            recordLead({ event: eventName, label });
          }
          return;
        }
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

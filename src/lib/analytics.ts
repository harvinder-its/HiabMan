/**
 * Marketing + lead tracking.
 *
 * track() pushes a marketing event onto dataLayer. The GTM container
 * (GtmScript) listens on dataLayer and maps these to GA4 tags, so
 * site code never needs a GA4 measurement ID of its own.
 *
 * recordLead() additionally posts real lead actions to /api/track,
 * which appends a row to the shared "HiabMan Leads" Google Sheet.
 * Both are no-ops in non-browser contexts and never block the page.
 */

export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  // Create dataLayer if the GTM container has not initialised it yet. The
  // container loads with lazyOnload (after window load), so events queued
  // here are drained by gtm.js when it arrives. Same pattern as GTM's own
  // snippet: window.dataLayer = window.dataLayer || [].
  if (!w.dataLayer) w.dataLayer = [];
  w.dataLayer.push({ event, ...params });
}

type LeadEvent = {
  event: "call_click" | "text_click" | "form_submit" | "form_fallback";
  page?: string;
  label?: string;
  name?: string;
  phone?: string;
  email?: string;
  jobType?: string;
  location?: string;
  details?: string;
};

/**
 * Silently log a lead action to /api/track (server appends it to the leads
 * sheet). Uses keepalive so the request survives the user navigating away
 * (e.g. tapping a tel: link) or closing the tab.
 */
export function recordLead(lead: LeadEvent) {
  if (typeof window === "undefined") return;
  const body = JSON.stringify({ ...lead, page: lead.page ?? window.location.pathname });
  const send = () =>
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
      // No navigation impact, no retries: this is telemetry.
    }).catch(() => {});
  // If the page may be unloading (tap on tel:/sms:), start immediately.
  send();
}

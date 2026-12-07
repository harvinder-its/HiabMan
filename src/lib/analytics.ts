/**
 * Push a marketing event onto dataLayer. The GTM container
 * (GtmScript) listens on dataLayer and maps these to GA4 tags,
 * so site code never needs a GA4 measurement ID of its own.
 *
 * No-op in non-browser contexts (SSR, build) and when dataLayer
 * has not loaded yet, so it is always safe to call.
 */
export function track(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const dl = (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  if (!dl) return;
  dl.push({ event, ...params });
}

"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Scroll guard: forward navigations always land at the top of the page.
 *
 * Next.js 16 changed the default route scroll to "maintain scroll position"
 * (like back/forward) and preserves several routes at once, so a route
 * transition can finish partway down the new page instead of at its top.
 * This guard cancels that: on a forward navigation it instantly scrolls to
 * the top. Back navigation keeps the browser's remembered position, and
 * hash URLs (e.g. #quote) are left alone so in-page anchors can do their
 * own smooth scroll.
 */
export default function ScrollGuard() {
  const pathname = usePathname();
  const prevIdx = useRef(0);

  useLayoutEffect(() => {
    const idx = window.history.state?.idx ?? 0;
    const wentForward = idx >= prevIdx.current;
    prevIdx.current = idx;
    if (!wentForward) return;
    if (window.location.hash) return;
    // "instant" overrides the site's CSS scroll-behavior: smooth, which
    // would otherwise animate this to the top and could leave the user
    // mid-animation.
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

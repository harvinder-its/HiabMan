import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The old WordPress site was hacked and Google indexed thousands of spam URLs
 * (/?r=xxxx, /?products/detail/..., /?pc/index_php?..., plus fake shop paths like /goods/, /shops/).
 * Answer them with 410 Gone so Google drops them quickly. Real pages never match.
 */
// Query keys a real visitor or Next.js itself can bring to the home page.
// Anything else on "/" (?r=, ?products/detail/, ?pc/index_php, ?category/, ?ylogin ...) is spam.
const ALLOWED_QUERY = /^(utm_[a-z_]+|gclid|gbraid|wbraid|gad_source|gad_campaignid|fbclid|msclkid|srsltid|_gl|mc_cid|mc_eid|_rsc|_vercel.*|__nextDataReq)$/i;

function gone() {
  return new NextResponse("<!doctype html><title>410 Gone</title><h1>Gone</h1><p>This page does not exist.</p>", {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname === "/") {
    for (const key of searchParams.keys()) {
      if (!ALLOWED_QUERY.test(key)) return gone();
    }
    return NextResponse.next();
  }
  return gone();
}

export const config = {
  matcher: [
    "/",
    "/goods/:path*",
    "/goodspage/:path*",
    "/product/:path*",
    "/shops/:path*",
    "/streams/:path*",
    "/hot/:path*",
    "/annual/:path*",
    "/label/:path*",
    "/document/:path*",
    "/popular/:path*",
    "/comments/((?!feed$).*)",
    "/bulletin/:path*",
    "/ajax/:path*",
  ],
};

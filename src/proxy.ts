import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The old WordPress site was hacked and Google indexed thousands of spam URLs
 * (/?r=xxxx plus fake shop paths like /goods/, /product/, /shops/).
 * Answer them with 410 Gone so Google drops them quickly. Real pages never match.
 */
const SPAM_QUERY_KEYS = ["r", "ylogin"];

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
    return SPAM_QUERY_KEYS.some((k) => searchParams.has(k)) ? gone() : NextResponse.next();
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

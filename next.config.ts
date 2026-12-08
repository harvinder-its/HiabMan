import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Keep the Vercel preview domain out of Google. Only hiabman.co.nz should be indexed.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Send www traffic to the canonical non-www domain
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.hiabman.co.nz" }],
        destination: "https://hiabman.co.nz/:path*",
        permanent: true,
      },
      // Old WordPress URLs
      { source: "/hello-world", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/post-sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/category/:path*", destination: "/", permanent: true },
      { source: "/author/:path*", destination: "/about", permanent: true },
      // Short, keyword URLs people may type or link to
      { source: "/hiab-hire", destination: "/services/hiab-truck-hire", permanent: true },
      { source: "/hiab-truck-hire", destination: "/services/hiab-truck-hire", permanent: true },
      { source: "/service-areas", destination: "/areas", permanent: true },
      { source: "/quote", destination: "/contact", permanent: true },
      // Spelling fix: the suburb is "Grey Lynn" (two words), URL now matches the site's hyphen convention.
      { source: "/areas/greylyn", destination: "/areas/grey-lynn", permanent: true },
    ];
  },
};

export default nextConfig;

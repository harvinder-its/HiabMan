import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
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
      { source: "/sitemap_index.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/page-sitemap.xml", destination: "/sitemap.xml", permanent: true },
    ];
  },
};

export default nextConfig;

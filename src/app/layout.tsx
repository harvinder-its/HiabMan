import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-semi-condensed/600.css";
import "@fontsource/barlow-semi-condensed/700.css";
import "./globals.css";
import CtaDock from "@/components/CtaDock";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Phone } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import QuoteLink from "@/components/QuoteLink";
import ScrollGuard from "@/components/ScrollGuard";
import GtmScript from "@/components/GtmScript";
import TrackCta from "@/components/TrackCta";
import { areas } from "@/lib/areas";
import { businessLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "HIAB Truck Hire Auckland | Crane Truck Lifting | HiabMan",
  description:
    "Auckland's dedicated HIAB truck hire specialist. Certified operator for spa pools, sheds, containers, steel beams and machinery. Tight access experts, same-day available.",
  openGraph: {
    type: "website",
    locale: "en_NZ",
    siteName: site.name,
    images: [{ url: "/images/hiabman-og.jpg", width: 1200, height: 630, alt: "HiabMan HIAB truck hire Auckland" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/hiabman-og.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  other: {
    "google-site-verification": "nTJDoKW3lxFStSy2JuKajWyl5yqtglMbgpRLDnBAZzg",
  },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ" data-scroll-behavior="smooth">
      <body>
        <GtmScript />
        <TrackCta />
        <JsonLd data={businessLd()} />
        <Header
          services={services.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))}
          areas={areas.map((a) => ({ href: `/areas/${a.slug}`, label: a.name }))}
        />
        <main id="content">{children}</main>
        <Footer />
        <CtaDock />
        <ScrollGuard />
        <div className="mobile-call">
          <a href={site.phoneHref} className="mc-call">
            <Phone size={18} /> Call now
          </a>
          <QuoteLink className="mc-quote">Get a quote</QuoteLink>
        </div>
      </body>
    </html>
  );
}

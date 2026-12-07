import type { Metadata, Viewport } from "next";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto/900.css";
import "@fontsource/montserrat/900.css";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Phone } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { areas } from "@/lib/areas";
import { businessLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "HIAB Truck Hire Auckland | Crane Truck Lifting & Delivery | HiabMan",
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
};

export const viewport: Viewport = { themeColor: "#fe0000" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ">
      <body>
        <JsonLd data={businessLd()} />
        <Header
          services={services.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))}
          areas={areas.map((a) => ({ href: `/areas/${a.slug}`, label: a.name }))}
        />
        <main id="content">{children}</main>
        <Footer />
        <a href={site.phoneHref} className="mobile-call" aria-label={`Call HiabMan on ${site.phoneDisplay}`}>
          <Phone size={20} /> Call {site.phoneDisplay}
        </a>
      </body>
    </html>
  );
}

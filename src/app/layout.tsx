import type { Metadata, Viewport } from "next";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/roboto/900.css";
import "@fontsource/montserrat/900.css";
import "./globals.css";
import { areasServed, site } from "@/lib/site";

const title = "HIAB Truck Hire Auckland | Crane Truck Lifting & Delivery | HiabMan";
const description =
  "Auckland's dedicated HIAB truck hire specialist. Certified operator for spa pools, sheds, containers, steel beams and machinery. Tight access experts, same-day available. Free quote.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NZ",
    url: site.url,
    siteName: site.name,
    title,
    description,
    images: [{ url: "/images/hiabman-og.jpg", width: 1200, height: 630, alt: "HiabMan HIAB truck hire Auckland" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/hiabman-og.jpg"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#fe0000" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/hiabman-logo.webp`,
  image: `${site.url}/images/hiab-truck-hire-auckland-hero.webp`,
  description,
  telephone: "+64220334410",
  email: site.email,
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: "Auckland", addressRegion: "Auckland", addressCountry: "NZ" },
  areaServed: areasServed.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  sameAs: [site.facebook, site.instagram, site.googleProfile],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "HIAB services",
    itemListElement: ["HIAB Truck Hire", "Lift & Place", "Transport & Deliver", "Residential Lifting", "Construction Support"].map(
      (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, areaServed: "Auckland" } }),
    ),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NZ">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

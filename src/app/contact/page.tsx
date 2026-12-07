import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { pageMeta } from "@/lib/meta";
import { webPageLd } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Contact HiabMan | Free HIAB Hire Quote Auckland | 022 033 4410";
const description =
  "Get a free HIAB truck hire quote in Auckland. Call or text 022 033 4410, email info@hiabman.co.nz or send a quote request online. 7 days, same day available.";

export const metadata = pageMeta({ title, description, path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <JsonLd data={webPageLd({ path: "/contact", name: title, description, type: "ContactPage" })} />
      <PageHero
        eyebrow="Free Quote"
        title="Contact HiabMan"
        intro="Call, text or send us your job details. We reply fast and give you a clear, upfront price before any work starts."
        image={{ src: "/images/hiab-truck-hire-auckland-hero.webp", alt: "Contact HiabMan for HIAB truck hire in Auckland" }}
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="section">
        <div className="container narrow prose">
          <h2>What to include in your quote request</h2>
          <ul>
            <li>What needs lifting or moving, with the approximate size and weight</li>
            <li>The pick-up address and the drop-off address</li>
            <li>Access details: driveway width, slopes, fences, trees and overhead power lines</li>
            <li>Your preferred date and time</li>
            <li>Photos of the item and the site, if you can (text them to {site.phoneDisplay})</li>
          </ul>
          <p>
            Have a question first? Check the <Link href="/faq">HIAB hire FAQ</Link>.
          </p>
        </div>
      </section>

      <QuoteSection heading="Send a quote request" />

      <section className="map" aria-label="HiabMan service area map">
        <iframe
          src={site.mapEmbed}
          title="HiabMan Auckland on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </>
  );
}

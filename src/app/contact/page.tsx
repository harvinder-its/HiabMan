import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import MapEmbed from "@/components/MapEmbed";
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
          <h2>What happens next</h2>
          <ol>
            <li>We review your details and photos, usually the same day</li>
            <li>We confirm the lift is within our crane&rsquo;s range and send you a clear, upfront price</li>
            <li>Once you approve the quote, we book a time that suits you</li>
            <li>On the day we arrive, set up safely and place your item exactly where you want it</li>
          </ol>
          <h2>Areas we cover</h2>
          <p>
            All of Auckland, 7 days a week, from <Link href="/areas/north-shore">the North Shore</Link> and{" "}
            <Link href="/areas/henderson">West Auckland</Link> to <Link href="/areas/howick">East Auckland</Link> and{" "}
            <Link href="/areas/pukekohe">Pukekohe</Link>. See <Link href="/areas">all service areas</Link>.
          </p>
          <p>
            Have a question first? Check the <Link href="/faq">HIAB hire FAQ</Link>.
          </p>
        </div>
      </section>

      <QuoteSection heading="Send a quote request" />

      <MapEmbed />
    </>
  );
}

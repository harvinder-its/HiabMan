import Link from "next/link";
import { AreaLinks, ServiceCards } from "@/components/Cards";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { areas } from "@/lib/areas";
import { pageMeta } from "@/lib/meta";
import { abs, webPageLd } from "@/lib/schema";
import { services } from "@/lib/services";

const title = "HIAB Services Auckland | Lifting, Transport & Placement | HiabMan";
const description =
  "HIAB truck hire, spa pool delivery, shed and sleepout relocation, container transport, construction lifting and machinery moves across Auckland. Certified operator.";

export const metadata = pageMeta({ title, description, path: "/services" });

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ path: "/services", name: title, description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.name,
              url: abs(`/services/${s.slug}`),
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="What We Do"
        title="HIAB Services in Auckland"
        intro="One HIAB truck, one certified operator, and a long list of things we can lift, move and place. Choose a service below to see how we handle it."
        image={{ src: "/images/hiab-crane-truck-rear-view-auckland.webp", alt: "HiabMan HIAB crane truck services in Auckland" }}
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2>Our HIAB Services</h2>
            <p className="section-sub">
              Every service comes with a certified operator, full insurance and an upfront quote. Not sure which one fits
              your job? <Link href="/contact">Ask us</Link>.
            </p>
          </div>
          <ServiceCards items={services} />
        </div>
      </section>

      <section className="section soft">
        <div className="container narrow prose">
          <h2>One truck that lifts and transports</h2>
          <p>
            A HIAB combines a truck and a loader crane, so we can collect your item, drive it across Auckland and place it
            exactly where you want it. That removes the need for a separate crane and truck, and it is often the only
            practical option for tight residential sites. Read more on our{" "}
            <Link href="/services/hiab-truck-hire">HIAB truck hire</Link> page.
          </p>
          <h2>Services across all of Auckland</h2>
          <p>We work 7 days across the Auckland region, including:</p>
          <AreaLinks items={areas} />
        </div>
      </section>

      <QuoteSection />
    </>
  );
}

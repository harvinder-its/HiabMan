import Link from "next/link";
import { AreaLinks } from "@/components/Cards";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { areas, regions } from "@/lib/areas";
import { pageMeta } from "@/lib/meta";
import { abs, webPageLd } from "@/lib/schema";

const title = "HIAB Hire Service Areas | North Shore to Pukekohe | HiabMan";
const description =
  "HIAB truck hire across Auckland: North Shore, West, Central, East and South Auckland, including Takapuna, Henderson, Howick, Manukau and Pukekohe.";

export const metadata = pageMeta({ title, description, path: "/areas" });

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ path: "/areas", name: title, description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: areas.map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `HIAB Truck Hire ${a.name}`,
              url: abs(`/areas/${a.slug}`),
            })),
          },
        ]}
      />
      <PageHero
        eyebrow="Auckland Wide"
        title="HIAB Hire Service Areas in Auckland"
        intro="We cover the whole Auckland region 7 days a week, from Albany and Takapuna on the North Shore to Drury and Pukekohe in the south."
        image={{ src: "/images/hiab-truck-flat-deck-auckland.webp", alt: "HiabMan HIAB truck covering all Auckland suburbs" }}
        crumbs={[{ name: "Service Areas", path: "/areas" }]}
      />

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <h2>Find HIAB hire near you</h2>
            <p className="section-sub">
              Don&rsquo;t see your suburb? We still cover it. <Link href="/contact">Get in touch</Link> for a quote.
            </p>
          </div>
          <div className="region-grid">
            {regions.map((r) => {
              const list = areas.filter((a) => a.region === r.name);
              if (!list.length) return null;
              return (
                <div key={r.name} className="region">
                  <h3>{r.name}</h3>
                  <p className="region-blurb">{r.blurb}</p>
                  <AreaLinks items={list} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container narrow prose">
          <h2>Why location matters for HIAB hire</h2>
          <p>
            HIAB pricing usually includes travel between the pick-up and drop-off, so knowing both locations helps us give
            you an accurate quote. Access also changes from suburb to suburb: older inner suburbs often have narrow
            streets and small sections, while new subdivisions and rural properties have more space but softer ground.
            Our compact truck handles both.
          </p>
          <p>
            See our <Link href="/services">HIAB services</Link> or read the <Link href="/faq">HIAB hire FAQ</Link> for
            more detail.
          </p>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}

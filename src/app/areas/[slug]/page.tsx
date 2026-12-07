import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaLinks, ServiceCards } from "@/components/Cards";
import FaqList from "@/components/FaqList";
import { CircleArrowDown, ThumbsUp } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { areas, getArea, nearbyAreas } from "@/lib/areas";
import { pageMeta } from "@/lib/meta";
import { faqLd, serviceLd, webPageLd } from "@/lib/schema";
import { getService, services } from "@/lib/services";
import { reasons, steps } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

const metaFor = (name: string) => ({
  title: `HIAB Truck Hire ${name} | Crane Truck Hire ${name} | HiabMan`,
  description: `HIAB truck hire in ${name}, Auckland. Spa pools, sheds, containers, building materials and machinery lifted and placed by a certified operator. Free quote.`,
});

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  const m = metaFor(a.name);
  return pageMeta({ ...m, path: `/areas/${a.slug}` });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();

  const path = `/areas/${a.slug}`;
  const place = a.slug === "north-shore" ? "the North Shore" : a.name;
  const loc = `${a.slug === "north-shore" ? "on" : "in"} ${place}`;
  const m = metaFor(a.name);
  const featured = a.jobs.map(getService).filter((x) => x !== undefined);
  const rest = services.filter((s) => !a.jobs.includes(s.slug));
  const nearby = nearbyAreas(a);
  const sameRegion = areas.filter((o) => o.region === a.region && o.slug !== a.slug && !a.nearby.includes(o.slug));
  const hiab = getService("hiab-truck-hire")!;

  const faqs = [
    {
      q: `Do you offer HIAB hire ${loc}?`,
      a: `Yes. HiabMan covers ${place} 7 days a week, along with the rest of the Auckland region.`,
    },
    {
      q: `How much does HIAB hire cost ${loc}?`,
      a: `Pricing depends on the travel distance, the size and weight of the load, crane reach and access at your ${a.name} property. We give a clear upfront quote before any work starts.`,
    },
    {
      q: `Can you get to tight sites ${loc}?`,
      a: `Our compact HIAB truck is built for tight residential access, including narrow driveways, steep sections and lifts over fences. Send us photos of the site and we will confirm.`,
    },
    {
      q: `Can I book a same-day HIAB ${loc}?`,
      a: `Often, yes. Call or text 022 033 4410 to check availability for today or tomorrow.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={[
          webPageLd({ path, name: m.title, description: m.description }),
          serviceLd(hiab, { areaName: a.name, path }),
          faqLd(faqs),
        ]}
      />
      <PageHero
        eyebrow={`${a.region} · HIAB Truck Hire`}
        title={`HIAB Truck Hire ${loc}`}
        intro={a.intro}
        image={{ src: "/images/hiab-truck-hire-auckland-hero.webp", alt: `HiabMan HIAB crane truck available for hire in ${a.name}, Auckland` }}
        crumbs={[
          { name: "Service Areas", path: "/areas" },
          { name: a.name, path },
        ]}
      />

      <section className="section">
        <div className="container content-grid">
          <article className="prose">
            <h2>HIAB jobs {loc}</h2>
            <p>{a.local}</p>
            <p>
              Every job is handled by our certified, fully insured operator, with an upfront quote you approve before we
              start. Whether you are a homeowner, a builder or a business {loc}, one call gets the item lifted,
              transported and placed.
            </p>

            <h2>Popular services {loc}</h2>
            <ul className="tick-list">
              {featured.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.name}</Link>: {s.cardText}
                </li>
              ))}
            </ul>

            <h2>Why {a.name} customers choose HiabMan</h2>
            <ul className="why-mini">
              {reasons.map((r) => (
                <li key={r.title}>
                  <ThumbsUp size={18} />
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <aside className="sidebar">
            <div className="side-box side-cta">
              <p className="side-title">HIAB {loc}?</p>
              <p>Call or text for a fast, free quote. Same-day often available.</p>
              <a href="tel:+64220334410" className="btn btn-white btn-block">
                022 033 4410
              </a>
              <Link href="#quote" className="btn btn-outline btn-block">
                Request a quote online
              </Link>
            </div>
            <div className="side-box">
              <p className="side-title">Nearby areas</p>
              <ul className="side-links">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/areas/${n.slug}`}>HIAB hire {n.name}</Link>
                  </li>
                ))}
                <li>
                  <Link href="/areas">All service areas</Link>
                </li>
              </ul>
            </div>
            <div className="side-image">
              <Image src="/images/fassi-hiab-crane-truck-auckland.webp" alt={`HIAB crane for lifting jobs in ${a.name}`} fill sizes="320px" />
            </div>
          </aside>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Services</p>
            <h2>All HIAB services {loc}</h2>
          </div>
          <ServiceCards items={[...featured, ...rest]} />
        </div>
      </section>

      <section className="section how">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Simple Process</p>
            <h2>How HIAB hire {loc} works</h2>
          </div>
          <ol className="steps">
            {steps.map((st) => (
              <li key={st.title}>
                <CircleArrowDown size={56} strokeWidth={1.5} className="step-icon" />
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head center">
            <p className="eyebrow">Questions</p>
            <h2>HIAB hire {loc}: FAQ</h2>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      {sameRegion.length > 0 && (
        <section className="section soft">
          <div className="container narrow">
            <div className="section-head center">
              <h2>More {a.region} areas</h2>
            </div>
            <AreaLinks items={sameRegion} />
          </div>
        </section>
      )}

      <QuoteSection heading={`Get a HIAB quote ${loc}`} defaultLocation={a.name} />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FaqList from "@/components/FaqList";
import { Phone } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { areas, getArea, nearbyAreas } from "@/lib/areas";
import { pageMeta } from "@/lib/meta";
import { faqLd, serviceLd, webPageLd } from "@/lib/schema";
import { postsForService } from "@/lib/blog";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

const metaFor = (name: string) => ({
  title: `HIAB & Crane Truck Hire ${name} | HiabMan`,
  description: `HIAB truck hire in ${name}, Auckland. Spa pools, sheds, containers, steel and machinery lifted and placed by a certified operator. Free quote.`,
});

// The truck photos available until real job photography lands. Area pages
// rotate through these so no two pages are pixel-identical (a thin/doorway
// signal the Dec audit flagged). Picked by position in the areas list, so
// the mapping is stable across static builds.
const TRUCK_IMAGES = [
  { src: "/images/hiab-truck-hire-auckland-hero.webp" },
  { src: "/images/hiab-crane-truck-rear-view-auckland.webp" },
  { src: "/images/hiab-truck-flat-deck-auckland.webp" },
  { src: "/images/fassi-hiab-crane-truck-auckland.webp" },
] as const;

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
  const nearby = nearbyAreas(a);
  const hiab = getService("hiab-truck-hire")!;
  const guides = [...new Map(a.jobs.flatMap((j) => postsForService(j).slice(0, 1)).map((p) => [p.slug, p])).values()];

  // Rotate the truck photos so no two suburb pages are pixel-identical. Picked
  // by position in the areas list, which is stable across static builds.
  const idx = areas.findIndex((x) => x.slug === a.slug);
  const hero = TRUCK_IMAGES[idx % TRUCK_IMAGES.length];
  const side = TRUCK_IMAGES[(idx + 1) % TRUCK_IMAGES.length];

  // The suburb-specific FAQs in areas.ts are unique per page. The generic
  // "how much does it cost" answer was repeated word-for-word across all 31
  // pages (a thin-duplicate signal), so it lives on the FAQ page and the
  // pricing guide instead, not on every suburb page.
  const faqs = a.faqs;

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
        eyebrow={`HIAB truck hire in ${a.region}`}
        title={`HIAB Truck Hire ${loc}`}
        intro={a.intro}
        image={{
          src: hero.src,
          alt: `HiabMan HIAB crane truck available for hire in ${a.name}, Auckland`,
        }}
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

            <h2>Access and site conditions {loc}</h2>
            <p>{a.access}</p>
            <div className="callout">
              <strong>Local tip:</strong> {a.tip}
            </div>

            <h2>Popular HIAB services {loc}</h2>
            <ul className="tick-list">
              {featured.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>
                    {s.name} {loc}
                  </Link>
                </li>
              ))}
            </ul>
            <p>
              Every job comes with a certified, insured operator and a price you approve first. See{" "}
              <Link href="/services">all our HIAB services</Link> or read our{" "}
              <Link href="/blog/how-to-prepare-your-site-for-a-hiab-lift">site preparation checklist</Link>.
            </p>

            {guides.length > 0 && (
              <>
                <h2>Helpful guides</h2>
                <ul>
                  {guides.map((g) => (
                    <li key={g.slug}>
                      <Link href={`/blog/${g.slug}`}>{g.title}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2>Questions about HIAB hire {loc}</h2>
            <FaqList faqs={faqs} />

            {nearby.length > 0 && (
              <>
                <h2>Nearby areas we cover</h2>
                <p>
                  We also work in{" "}
                  {nearby.map((n, i) => (
                    <span key={n.slug}>
                      <Link href={`/areas/${n.slug}`}>{n.slug === "north-shore" ? "the North Shore" : n.name}</Link>
                      {i < nearby.length - 2 ? ", " : i === nearby.length - 2 ? " and " : ""}
                    </span>
                  ))}
                  , plus the rest of <Link href="/areas">Auckland</Link>.
                </p>
              </>
            )}
          </article>

          <aside className="sidebar">
            <div className="side-box side-cta">
              <p className="side-title">HIAB {loc}?</p>
              <p>Call or text for a fast, free quote. Same-day often available.</p>
              <a href={site.phoneHref} className="btn btn-white btn-block">
                <Phone size={18} /> {site.phoneDisplay}
              </a>
              <Link href="#quote" className="btn btn-outline btn-block">
                Get a free quote
              </Link>
            </div>
            <div className="side-image">
              <Image
                src={side.src}
                alt={`HIAB crane for lifting jobs in ${a.name}`}
                fill
                sizes="320px"
              />
            </div>
          </aside>
        </div>
      </section>

      <QuoteSection
        heading={`Get a HIAB quote ${loc}`}
        text={`Tell us what needs moving ${loc} and we will reply with a clear price.`}
        defaultLocation={a.name}
      />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { BlogGrid } from "@/components/BlogCard";
import { AreaLinks, ServiceCards } from "@/components/Cards";
import { posts } from "@/lib/blog";
import FaqList from "@/components/FaqList";
import { CircleArrowDown, Clock, Phone, ThumbsUp } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import MapEmbed from "@/components/MapEmbed";
import QuoteSection from "@/components/QuoteSection";
import { areas, regions } from "@/lib/areas";
import { generalFaqs } from "@/lib/faqs";
import { pageMeta } from "@/lib/meta";
import { webPageLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { gallery, heroStats, reasons, site, steps, testimonials } from "@/lib/site";

const title = "HIAB Truck Hire Auckland | Crane Truck Lifting & Delivery | HiabMan";
const description =
  "Auckland's HIAB truck hire specialist. Certified operator for spa pools, sheds, containers, steel beams and machinery. Tight access experts, same-day available.";

export const metadata = pageMeta({ title, description, path: "/" });

// Items in the "What we lift" band, linked to the matching service page
const liftLinks: { label: string; slug?: string }[] = [
  { label: "Spa Pools", slug: "spa-pool-delivery" },
  { label: "Sheds & Sleepouts", slug: "shed-sleepout-relocation" },
  { label: "Shipping Containers", slug: "shipping-container-transport" },
  { label: "Steel Beams", slug: "construction-materials-delivery" },
  { label: "Trusses & Frames", slug: "construction-materials-delivery" },
  { label: "Machinery", slug: "machinery-transport" },
  { label: "Portacoms", slug: "portacom-transport" },
  { label: "Concrete Products", slug: "construction-materials-delivery" },
  { label: "Trees & Palms", slug: "residential-lifting" },
  { label: "Bricks & Blocks", slug: "construction-materials-delivery" },
  { label: "Generators", slug: "machinery-transport" },
  { label: "HVAC Units", slug: "machinery-transport" },
  { label: "Hot Tubs", slug: "spa-pool-delivery" },
  { label: "Building Materials", slug: "construction-materials-delivery" },
  { label: "Signage", slug: "machinery-transport" },
  { label: "And Much More…" },
];

export default function Home() {
  const homeFaqs = [generalFaqs[0].faqs[0], generalFaqs[1].faqs[0], generalFaqs[1].faqs[2], generalFaqs[1].faqs[3]];
  return (
    <>
      <JsonLd data={webPageLd({ path: "/", name: title, description })} />

      <section className="hero">
        <Image
          src="/images/hiab-truck-hire-auckland-hero.webp"
          alt="HiabMan HIAB crane truck parked on a residential driveway in Auckland"
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="hero-bg"
        />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="hero-eyebrow">HIAB Truck Hire · Auckland</p>
          <h1>Reliable HIAB Truck Hire in Auckland</h1>
          <p className="hero-lead">
            Auckland&rsquo;s dedicated HIAB truck hire specialist. One truck, one experienced operator, ready to tackle
            any lifting and transport job, big or small.
          </p>
          <div className="hero-actions">
            <Link href="#quote" className="btn btn-red btn-lg">
              <Phone size={20} /> Get a Free Quote
            </Link>
            <Link href="/services" className="btn btn-outline btn-lg">
              <Clock size={20} /> Our Services
            </Link>
          </div>
          <ul className="hero-stats">
            {heroStats.map((s) => (
              <li key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">What We Do</p>
            <h2>HIAB Services in Auckland</h2>
            <p className="section-sub">
              From tight residential access to large commercial sites, our HIAB truck lifts, transports and places heavy
              items with precision and care.
            </p>
          </div>
          <ServiceCards items={services} />
        </div>
      </section>

      <section className="section lift" id="what">
        <div className="container">
          <p className="eyebrow eyebrow-white">No Job Too Heavy</p>
          <h2>What We Can Lift</h2>
          <p className="lift-sub">
            Our HIAB crane handles a massive range of items. If it&rsquo;s heavy and needs moving, chances are we can
            handle it.
          </p>
          <ul className="lift-tags">
            {liftLinks.map((i) => (
              <li key={i.label}>{i.slug ? <Link href={`/services/${i.slug}`}>{i.label}</Link> : <span>{i.label}</span>}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section why" id="why">
        <div className="container why-grid">
          <div>
            <p className="eyebrow">Why Choose HiabMan</p>
            <h2>The HIAB Specialists</h2>
            <p className="section-sub left">
              A small, owner-operated business built for the jobs bigger trucks can&rsquo;t reach.{" "}
              <Link href="/about">Learn more about HiabMan</Link>.
            </p>
            <ul className="why-list">
              {reasons.map((r) => (
                <li key={r.title}>
                  <span className="why-icon">
                    <ThumbsUp size={20} />
                  </span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="why-image">
            <Image
              src="/images/fassi-hiab-crane-truck-auckland.webp"
              alt="Fassi HIAB crane on the HiabMan truck, ready for lifting work in Auckland"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section how" id="how">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Simple Process</p>
            <h2>How HIAB Hire Works</h2>
            <p className="section-sub">Four simple steps from enquiry to completion.</p>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <CircleArrowDown size={64} strokeWidth={1.5} className="step-icon" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section areas-band">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Service Areas</p>
            <h2>HIAB Hire Across Auckland</h2>
            <p className="section-sub">
              We cover the whole Auckland region, 7 days a week. Find your suburb below or see{" "}
              <Link href="/areas">all service areas</Link>.
            </p>
          </div>
          <div className="region-grid">
            {regions.map((r) => {
              const list = areas.filter((a) => a.region === r.name);
              if (!list.length) return null;
              return (
                <div key={r.name} className="region">
                  <h3>{r.name}</h3>
                  <AreaLinks items={list} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section reviews">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Google Reviews</p>
            <h2>What Our Customers Say</h2>
          </div>
          <div className="review-grid">
            {testimonials.map((t) => (
              <figure key={t.name} className="review-card">
                <p className="stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </p>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
            <div className="review-card review-cta">
              <p className="side-title">Worked with us?</p>
              <p>We would love to hear how it went. Your review helps other Auckland homeowners find a HIAB they can trust.</p>
              <a href={site.reviewLink} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                Leave a Google review
              </a>
            </div>
          </div>
          <p className="center-link">
            <a href={site.googleProfile} target="_blank" rel="noopener noreferrer">
              See all HiabMan reviews on Google
            </a>
          </p>
        </div>
      </section>

      <section className="section gallery" id="gallery">
        <div className="container gallery-grid">
          <div className="gallery-title">
            <p className="eyebrow">Our Gallery</p>
            <h2>Our HIAB Truck</h2>
          </div>
          {gallery.map((g) => (
            <div key={g.src} className="gallery-item">
              <Image src={g.src} alt={g.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 33vw, 25vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">From the Blog</p>
            <h2>HIAB Guides and Tips</h2>
            <p className="section-sub">
              Practical advice for moving spa pools, sleepouts, containers and building materials.{" "}
              <Link href="/blog">See all articles</Link>.
            </p>
          </div>
          <BlogGrid posts={posts.slice(0, 3)} headingLevel="h3" />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head center">
            <p className="eyebrow">Questions</p>
            <h2>HIAB Hire FAQ</h2>
          </div>
          <FaqList faqs={homeFaqs} />
          <p className="center-link">
            <Link href="/faq">See all frequently asked questions →</Link>
          </p>
        </div>
      </section>

      <QuoteSection />

      <MapEmbed />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { BlogGrid } from "@/components/BlogCard";
import { AreaLinks, ServiceCards } from "@/components/Cards";
import { posts } from "@/lib/blog";
import FaqList from "@/components/FaqList";
import { Phone } from "@/components/Icons";
import { CalendarClock, Check, ShieldCheck, Tag, Waypoints } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import MapEmbed from "@/components/MapEmbed";
import QuoteSection from "@/components/QuoteSection";
import { areas, regions } from "@/lib/areas";
import { generalFaqs } from "@/lib/faqs";
import { pageMeta } from "@/lib/meta";
import { webPageLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { reasons, site, steps, testimonials } from "@/lib/site";

const title = "HIAB Truck Hire Auckland | Crane Truck Lifting & Delivery | HiabMan";
const description =
  "Auckland's HIAB truck hire specialist. Certified operator for spa pools, sheds, containers, steel beams and machinery. Tight access experts, same-day available.";

export const metadata = pageMeta({ title, description, path: "/" });

// "What do you need lifted?" picker, each linked to the matching service page
const liftLinks: { label: string; slug?: string }[] = [
  { label: "Spa pools and hot tubs", slug: "spa-pool-delivery" },
  { label: "Sheds and sleepouts", slug: "shed-sleepout-relocation" },
  { label: "Shipping containers", slug: "shipping-container-transport" },
  { label: "Steel beams and trusses", slug: "construction-materials-delivery" },
  { label: "Bricks, blocks and pallets", slug: "construction-materials-delivery" },
  { label: "Machinery and generators", slug: "machinery-transport" },
  { label: "Portacoms and site offices", slug: "portacom-transport" },
  { label: "Trees, palms and planters", slug: "residential-lifting" },
  { label: "Something else", slug: undefined },
];

const reasonIcons = [ShieldCheck, Tag, CalendarClock, Waypoints];

export default function Home() {
  const homeFaqs = [generalFaqs[0].faqs[0], generalFaqs[1].faqs[0], generalFaqs[1].faqs[2], generalFaqs[1].faqs[3]];
  const [featured, ...otherReviews] = testimonials;
  return (
    <>
      <JsonLd data={webPageLd({ path: "/", name: title, description })} />

      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>HIAB truck hire in Auckland, done properly</h1>
              <p className="hero-lead">
                One crane truck and one experienced operator for the heavy, awkward lifts. Spa pools, sheds, containers,
                steel and machinery, placed exactly where you need them.
              </p>
              <div className="hero-actions">
                <Link href="#quote" className="btn btn-red btn-lg">
                  Get a free quote
                </Link>
                <a href={site.phoneHref} className="btn btn-outline btn-lg">
                  <Phone size={20} /> {site.phoneDisplay}
                </a>
              </div>
              <ul className="trust-list">
                {["Certified operator", "Fully insured", "7 days, same day available"].map((t) => (
                  <li key={t}>
                    <Check size={18} strokeWidth={2.5} aria-hidden="true" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hero-media">
              <Image
                src="/images/hiab-truck-hire-auckland-hero.webp"
                alt="HiabMan HIAB crane truck parked on a residential driveway in Auckland"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
              <a className="rating-badge" href={site.googleProfile} target="_blank" rel="noopener noreferrer">
                <strong>5.0</strong>
                <span>
                  <span className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  Rated on Google
                </span>
              </a>
            </div>
          </div>

          <div className="lift-picker">
            <div>
              <h2>What do you need lifted?</h2>
              <p>Pick the closest match to see how we handle it.</p>
            </div>
            <ul className="lift-options">
              {liftLinks.map((i) => (
                <li key={i.label}>
                  {i.slug ? <Link href={`/services/${i.slug}`}>{i.label}</Link> : <Link href="#quote">{i.label}</Link>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section soft" id="services">
        <div className="container">
          <div className="section-head split">
            <div>
              <h2>HIAB services</h2>
              <p className="section-sub">
                From tight residential driveways to busy commercial sites, we lift, carry and place heavy items with care.
              </p>
            </div>
            <Link href="/services" className="text-link">
              All services
            </Link>
          </div>
          <ServiceCards items={services} />
        </div>
      </section>

      <section className="section" id="why">
        <div className="container why-grid">
          <div className="why-image">
            <Image
              src="/images/fassi-hiab-crane-truck-auckland.webp"
              alt="Fassi HIAB crane on the HiabMan truck, ready for lifting work in Auckland"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
          <div>
            <h2>A small crew built for the jobs bigger trucks can&rsquo;t reach</h2>
            <p className="section-sub">
              HiabMan is owner operated. The person who quotes your job is the person who turns up and lifts it.{" "}
              <Link href="/about">More about us</Link>.
            </p>
            <ul className="why-points">
              {reasons.map((r, i) => {
                const Icon = reasonIcons[i % reasonIcons.length];
                return (
                  <li key={r.title}>
                    <Icon size={26} strokeWidth={1.75} aria-hidden="true" />
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="section soft" id="how">
        <div className="container">
          <div className="section-head">
            <h2>How HIAB hire works</h2>
            <p className="section-sub">From first message to the load sitting where you want it.</p>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container review-layout">
          <figure className="review-feature">
            <p className="stars" aria-label="5 out of 5 stars">
              ★★★★★
            </p>
            <blockquote>&ldquo;{featured.quote}&rdquo;</blockquote>
            <figcaption>
              <strong>{featured.name}</strong> <span>on Google, {featured.role.toLowerCase()}</span>
            </figcaption>
          </figure>
          <div className="review-side">
            {otherReviews.map((t) => (
              <figure key={t.name} className="review-small">
                <p className="stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </p>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong> <span>on Google</span>
                </figcaption>
              </figure>
            ))}
            <div className="review-cta">
              <p className="side-title">Worked with us?</p>
              <p>A quick review helps other Auckland homeowners find a HIAB operator they can trust.</p>
              <a href={site.reviewLink} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                Leave a Google review
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <h2>HIAB hire across Auckland</h2>
            <p className="section-sub">
              We cover the whole region, 7 days a week. Find your suburb or see{" "}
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

      <section className="section">
        <div className="container">
          <div className="section-head split">
            <div>
              <h2>Guides and tips</h2>
              <p className="section-sub">Practical advice for moving spa pools, sleepouts, containers and building materials.</p>
            </div>
            <Link href="/blog" className="text-link">
              All articles
            </Link>
          </div>
          <BlogGrid posts={posts.slice(0, 3)} headingLevel="h3" />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head">
            <h2>HIAB hire questions</h2>
          </div>
          <FaqList faqs={homeFaqs} />
          <p className="faq-more">
            <Link href="/faq" className="text-link">
              See all questions
            </Link>
          </p>
        </div>
      </section>

      <QuoteSection />

      <MapEmbed />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogGrid } from "@/components/BlogCard";
import { AreaLinks, ServiceCards } from "@/components/Cards";
import MidCta from "@/components/MidCta";
import { postsForService } from "@/lib/blog";
import FaqList from "@/components/FaqList";
import { Phone } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { areas } from "@/lib/areas";
import { renderInline } from "@/lib/markdown";
import { pageMeta } from "@/lib/meta";
import { faqLd, serviceLd, webPageLd } from "@/lib/schema";
import { getService, services } from "@/lib/services";
import { site, steps } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const related = s.related.map(getService).filter((x) => x !== undefined);
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[webPageLd({ path, name: s.metaTitle, description: s.metaDescription }), serviceLd(s), faqLd(s.faqs)]}
      />
      <PageHero
        eyebrow={s.eyebrow}
        title={s.h1}
        intro={s.intro}
        image={s.image}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: s.name, path },
        ]}
      />

      <section className="section">
        <div className="container content-grid">
          <article className="prose">
            {s.faqs[0] && (
              <div className="quick-answer">
                <p className="qa-label">Quick answer</p>
                <strong>{s.faqs[0].q}</strong>
                <p>{s.faqs[0].a}</p>
              </div>
            )}
            {s.sections.map((sec) => (
              <div key={sec.h2}>
                <h2>{sec.h2}</h2>
                {sec.paras.map((p) => (
                  <p key={p.slice(0, 40)} dangerouslySetInnerHTML={{ __html: renderInline(p) }} />
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b} dangerouslySetInnerHTML={{ __html: renderInline(b) }} />
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <h2>What we move with this service</h2>
            <ul className="tick-list">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p>
              Not on the list? Send us a photo and the approximate weight, or see{" "}
              <Link href="/services">all our HIAB services</Link>.
            </p>
          </article>

          <aside className="sidebar">
            <div className="side-box side-cta">
              <p className="side-title">Get a free quote</p>
              <p>Tell us what needs moving and where. Upfront price, no hidden fees.</p>
              <a href={site.phoneHref} className="btn btn-white btn-block">
                <Phone size={18} /> {site.phoneDisplay}
              </a>
              <Link href="#quote" className="btn btn-outline btn-block">
                Get a free quote
              </Link>
            </div>
            <div className="side-box">
              <p className="side-title">Other services</p>
              <ul className="side-links">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/services/${o.slug}`}>{o.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-image">
              <Image src="/images/hiab-truck-flat-deck-auckland.webp" alt="HiabMan HIAB truck ready for a job" fill sizes="320px" />
            </div>
          </aside>
        </div>
      </section>

      <MidCta service={s.name} />

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <h2>How booking works</h2>
          </div>
          <ol className="steps">
            {steps.map((st) => (
              <li key={st.title}>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <div className="section-head">
            <h2>{s.name} across Auckland</h2>
            <p className="section-sub">
              We provide {s.name.toLowerCase()} in every part of Auckland. Choose your area for local details.
            </p>
          </div>
          <AreaLinks items={areas} />
        </div>
      </section>

      <section className="section soft" id="faq">
        <div className="container narrow">
          <div className="section-head">
            <h2>{s.name} FAQ</h2>
          </div>
          <FaqList faqs={s.faqs} />
          <p className="faq-more">
            <Link href="/faq" className="text-link">
              More HIAB hire questions
            </Link>
          </p>
        </div>
      </section>

      {postsForService(s.slug).length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2>Helpful guides</h2>
            </div>
            <BlogGrid posts={postsForService(s.slug).slice(0, 3)} headingLevel="h3" />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section soft">
          <div className="container">
            <div className="section-head">
              <h2>Related services</h2>
            </div>
            <ServiceCards items={related} />
          </div>
        </section>
      )}

      <QuoteSection heading={`Get a quote for ${s.name.toLowerCase()}`} />
    </>
  );
}

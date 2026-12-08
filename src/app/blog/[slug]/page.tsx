import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogGrid } from "@/components/BlogCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqList from "@/components/FaqList";
import { Phone } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import QuoteSection from "@/components/QuoteSection";
import { formatDate, getCategory, getPost, headings, posts, readMinutes } from "@/lib/blog";
import { renderMarkdown } from "@/lib/markdown";
import { pageMeta } from "@/lib/meta";
import { blogPostingLd, faqLd } from "@/lib/schema";
import { getService } from "@/lib/services";
import { site } from "@/lib/site";
import { blogAuthor } from "@/lib/credentials";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const base = pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/blog/${p.slug}`, image: p.image });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: `${p.date}T09:00:00+13:00`,
      modifiedTime: `${p.updated ?? p.date}T09:00:00+13:00`,
      section: getCategory(p.category)?.name,
      images: [{ url: p.image, width: 1200, height: 630, alt: p.imageAlt }],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const cat = getCategory(p.category);
  const service = getService(p.service);
  const author = blogAuthor();
  const toc = headings(p.body);
  const html = renderMarkdown(p.body);
  const related = [
    ...posts.filter((o) => o.slug !== p.slug && o.category === p.category),
    ...posts.filter((o) => o.slug !== p.slug && o.category !== p.category && o.service === p.service),
    ...posts.filter((o) => o.slug !== p.slug && o.category !== p.category && o.service !== p.service),
  ].slice(0, 3);

  const ld: object[] = [
    blogPostingLd({
      slug: p.slug,
      title: p.title,
      metaDescription: p.metaDescription,
      date: p.date,
      updated: p.updated,
      image: p.image,
      keyword: p.keyword,
      categoryName: cat?.name,
      wordCount: p.body.split(/\s+/).length,
    }),
  ];
  if (p.faqs?.length) ld.push(faqLd(p.faqs));

  return (
    <>
      <JsonLd data={ld} />
      <article className="post">
        <header className="post-head">
          <div className="container">
            <Breadcrumbs
              crumbs={[
                { name: "Blog", path: "/blog" },
                ...(cat ? [{ name: cat.name, path: `/blog/category/${cat.slug}` }] : []),
                { name: p.title, path: `/blog/${p.slug}` },
              ]}
            />
            {cat && (
              <Link href={`/blog/category/${cat.slug}`} className="post-cat">
                {cat.name}
              </Link>
            )}
            <h1>{p.title}</h1>
            <p className="post-meta">
              By{" "}
              {author ? <Link href="/about">{author.name}</Link> : "HiabMan"},{" "}
              <time dateTime={p.date}>{formatDate(p.date)}</time>
              {p.updated && (
                <>
                  {" "}
                  (updated <time dateTime={p.updated}>{formatDate(p.updated)}</time>)
                </>
              )}
              . {readMinutes(p)} min read
            </p>
          </div>
        </header>

        <div className="container">
          <div className="post-image">
            <Image src={p.image} alt={p.imageAlt} fill preload fetchPriority="high" sizes="(max-width: 1024px) 100vw, 850px" />
          </div>
        </div>

        <div className="container post-grid">
          <div className="post-body">
            {toc.length > 2 && (
              <nav className="toc" aria-label="In this article">
                <p className="toc-title">In this article</p>
                <ol>
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`}>{h.text}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="prose post-content" dangerouslySetInnerHTML={{ __html: html }} />

            {p.faqs && p.faqs.length > 0 && (
              <section className="post-faq">
                <h2 id="faq">Frequently asked questions</h2>
                <FaqList faqs={p.faqs} />
              </section>
            )}

            {service && (
              <aside className="post-cta">
                <p className="side-title">Need help with this job?</p>
                <p>
                  HiabMan provides <Link href={`/services/${service.slug}`}>{service.name.toLowerCase()}</Link> across
                  Auckland with a certified operator and an upfront quote.
                </p>
                <div className="post-cta-actions">
                  <a href={site.phoneHref} className="btn btn-white">
                    <Phone size={18} /> {site.phoneDisplay}
                  </a>
                  <Link href="#quote" className="btn btn-outline">
                    Get a free quote
                  </Link>
                </div>
              </aside>
            )}

            {author && (
              <aside className="post-author">
                {author.photo ? (
                  <Image
                    src={author.photo}
                    alt={`Author ${author.name}`}
                    width={64}
                    height={64}
                    className="post-author-photo"
                  />
                ) : null}
                <div>
                  <p className="post-author-label">Written by</p>
                  <p className="post-author-name">
                    <Link href="/about">{author.name}</Link>
                    {author.role ? ` - ${author.role}` : ""}
                  </p>
                  {author.bio && <p className="post-author-bio">{author.bio}</p>}
                </div>
              </aside>
            )}
          </div>

          <aside className="sidebar">
            <div className="side-box side-cta">
              <p className="side-title">HIAB hire in Auckland</p>
              <p>Spa pools, sleepouts, containers and more. Same-day often available.</p>
              <a href={site.phoneHref} className="btn btn-white btn-block">
                <Phone size={18} /> {site.phoneDisplay}
              </a>
              <Link href="#quote" className="btn btn-outline btn-block">
                Get a free quote
              </Link>
            </div>
            {service && (
              <div className="side-box">
                <p className="side-title">Related service</p>
                <ul className="side-links">
                  <li>
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </li>
                  <li>
                    <Link href="/services">All HIAB services</Link>
                  </li>
                  <li>
                    <Link href="/areas">Areas we cover</Link>
                  </li>
                </ul>
              </div>
            )}
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section soft">
          <div className="container">
            <div className="section-head">
              <h2>Related articles</h2>
            </div>
            <BlogGrid posts={related} headingLevel="h3" />
          </div>
        </section>
      )}

      <QuoteSection />
    </>
  );
}

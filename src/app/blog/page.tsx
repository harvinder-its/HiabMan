import { BlogCard, BlogGrid, CategoryNav } from "@/components/BlogCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuoteSection from "@/components/QuoteSection";
import { posts } from "@/lib/blog";
import { pageMeta } from "@/lib/meta";
import { abs, BUSINESS_ID, webPageLd } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "HIAB Hire Blog | Spa Pool, Sleepout & Container Guides | HiabMan";
const description =
  "Practical guides from Auckland's HIAB specialist: moving spa pools, sleepouts and containers, HIAB hire costs, site preparation and consent rules.";

export const metadata = {
  ...pageMeta({ title, description, path: "/blog" }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/feed.xml" } },
};

export default function BlogIndex() {
  const [featured, ...rest] = posts;
  return (
    <>
      <JsonLd
        data={[
          webPageLd({ path: "/blog", name: title, description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": `${site.url}/blog#blog`,
            url: abs("/blog"),
            name: "HiabMan Blog",
            description,
            publisher: { "@id": BUSINESS_ID },
            inLanguage: "en-NZ",
            blogPost: posts.map((p) => ({
              "@type": "BlogPosting",
              headline: p.title,
              url: abs(`/blog/${p.slug}`),
              datePublished: p.date,
              image: abs(p.image),
            })),
          },
        ]}
      />
      <section className="blog-head">
        <div className="container">
          <Breadcrumbs crumbs={[{ name: "Blog", path: "/blog" }]} />
          <p className="eyebrow">HiabMan Blog</p>
          <h1>HIAB Hire Guides and Tips</h1>
          <p className="section-sub left">
            Practical advice on moving heavy things around Auckland: spa pools, sleepouts, shipping containers, building
            materials and everything in between.
          </p>
          <CategoryNav />
        </div>
      </section>

      <section className="section blog-list">
        <div className="container">
          {featured && (
            <div className="blog-featured">
              <BlogCard post={featured} />
            </div>
          )}
          <BlogGrid posts={rest} />
        </div>
      </section>

      <QuoteSection heading="Need a HIAB? Get a free quote" />
    </>
  );
}

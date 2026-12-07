import { notFound } from "next/navigation";
import Link from "next/link";
import { BlogGrid, CategoryNav } from "@/components/BlogCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import QuoteSection from "@/components/QuoteSection";
import { categories, getCategory, postsInCategory } from "@/lib/blog";
import { getService } from "@/lib/services";
import { pageMeta } from "@/lib/meta";
import { abs, webPageLd } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return pageMeta({
    title: `${c.name} Articles | HiabMan Blog`,
    description: c.description,
    path: `/blog/category/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  const list = postsInCategory(c.slug);
  const path = `/blog/category/${c.slug}`;
  const svc = getService(c.service);

  return (
    <>
      <JsonLd
        data={[
          webPageLd({ path, name: `${c.name} | HiabMan Blog`, description: c.description, type: "CollectionPage" }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: list.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.title,
              url: abs(`/blog/${p.slug}`),
            })),
          },
        ]}
      />
      <section className="blog-head">
        <div className="container">
          <Breadcrumbs
            crumbs={[
              { name: "Blog", path: "/blog" },
              { name: c.name, path },
            ]}
          />
          <p className="eyebrow">Category</p>
          <h1>{c.name}</h1>
          <p className="section-sub left">{c.intro}</p>
          <CategoryNav active={c.slug} />
        </div>
      </section>

      <section className="section blog-list">
        <div className="container">
          {svc && (
            <p className="cat-service">
              Need help with this? See our <Link href={`/services/${svc.slug}`}>{svc.name.toLowerCase()}</Link> service
              or <Link href="/contact">get a free quote</Link>.
            </p>
          )}
          {list.length ? (
            <BlogGrid posts={list} />
          ) : (
            <p>
              No articles yet. <Link href="/blog">See all articles</Link>.
            </p>
          )}
        </div>
      </section>

      <QuoteSection />
    </>
  );
}

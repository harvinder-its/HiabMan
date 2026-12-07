import Image from "next/image";
import Link from "next/link";
import { categories, formatDate, getCategory, readMinutes, type Post } from "@/lib/blog";

export function BlogCard({ post, headingLevel = "h2" }: { post: Post; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const cat = getCategory(post.category);
  return (
    <article className="blog-card">
      <Link href={`/blog/${post.slug}`} className="blog-card-img" tabIndex={-1} aria-hidden="true">
        <Image src={post.image} alt={post.imageAlt} fill sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      </Link>
      <div className="blog-card-body">
        <p className="blog-meta">
          {cat && <Link href={`/blog/category/${cat.slug}`}>{cat.name}</Link>}
          <span>
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {readMinutes(post)} min read
          </span>
        </p>
        <H>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </H>
        <p>{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="svc-more">
          Read article →
        </Link>
      </div>
    </article>
  );
}

export function BlogGrid({ posts, headingLevel }: { posts: Post[]; headingLevel?: "h2" | "h3" }) {
  return (
    <div className="blog-grid">
      {posts.map((p) => (
        <BlogCard key={p.slug} post={p} headingLevel={headingLevel} />
      ))}
    </div>
  );
}

export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav className="cat-nav" aria-label="Blog categories">
      <Link href="/blog" className={!active ? "active" : undefined}>
        All articles
      </Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/blog/category/${c.slug}`} className={active === c.slug ? "active" : undefined}>
          {c.name}
        </Link>
      ))}
    </nav>
  );
}

import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { categories, posts } from "@/lib/blog";
import { abs } from "@/lib/schema";
import { services } from "@/lib/services";

const CONTENT_UPDATED = "2026-12-07T09:00:00+13:00";

export default function sitemap(): MetadataRoute.Sitemap {
  // Bump CONTENT_UPDATED when page content actually changes, so lastmod stays meaningful.
  const now = new Date(CONTENT_UPDATED);
  const page = (path: string, priority: number, images?: string[]) => ({
    url: abs(path),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
    ...(images ? { images: images.map(abs) } : {}),
  });
  return [
    page("/", 1, ["/images/hiab-truck-hire-auckland-hero.webp", "/images/fassi-hiab-crane-truck-auckland.webp"]),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9, [s.image.src])),
    page("/areas", 0.8),
    ...areas.map((a) => page(`/areas/${a.slug}`, 0.7)),
    page("/blog", 0.7),
    ...categories.map((c) => page(`/blog/category/${c.slug}`, 0.5)),
    ...posts.map((p) => ({
      url: abs(`/blog/${p.slug}`),
      lastModified: new Date(`${p.updated ?? p.date}T09:00:00+13:00`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
      images: [abs(p.image)],
    })),
    page("/about", 0.6),
    page("/faq", 0.6),
    page("/contact", 0.7),
  ];
}

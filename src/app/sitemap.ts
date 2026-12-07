import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { abs } from "@/lib/schema";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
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
    page("/about", 0.6),
    page("/faq", 0.6),
    page("/contact", 0.7),
  ];
}

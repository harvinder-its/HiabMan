import type { Faq } from "./services";
import { posts1 } from "./posts/posts-1";
import { posts2 } from "./posts/posts-2";

export type Category = { slug: string; name: string; description: string };

export const categories: Category[] = [
  {
    slug: "hiab-guides",
    name: "HIAB Guides",
    description: "Plain-English guides to HIAB trucks, crane trucks and how truck-mounted lifting works.",
  },
  {
    slug: "pricing-planning",
    name: "Pricing & Planning",
    description: "What affects HIAB hire costs and how to plan and prepare for a lift in Auckland.",
  },
  {
    slug: "spa-pools",
    name: "Spa Pools",
    description: "Moving, draining, lifting and placing spa pools and hot tubs.",
  },
  {
    slug: "sheds-sleepouts",
    name: "Sheds & Sleepouts",
    description: "Moving sleepouts, sheds and cabins, plus the NZ consent rules to know first.",
  },
  {
    slug: "shipping-containers",
    name: "Shipping Containers",
    description: "Container sizes, weights and how to deliver or move a container on your property.",
  },
  {
    slug: "builders-construction",
    name: "Builders & Construction",
    description: "HIAB deliveries and lifting for building sites, renovations and trades.",
  },
];

export type Post = {
  slug: string;
  title: string; // H1
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string; // category slug
  date: string; // YYYY-MM-DD
  updated?: string;
  keyword: string;
  image: string; // featured image (1200x630)
  imageAlt: string;
  service: string; // related service slug
  body: string; // light markdown: ## h2, ### h3, - list, 1. list, > note, [text](/link), **bold**
  faqs?: Faq[];
};

export const posts: Post[] = [...posts1, ...posts2].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const postsInCategory = (slug: string) => posts.filter((p) => p.category === slug);
export const postsForService = (slug: string) => posts.filter((p) => p.service === slug);

export const readMinutes = (p: Post) => Math.max(3, Math.round(p.body.split(/\s+/).length / 220));

export const formatDate = (d: string) =>
  new Date(`${d}T09:00:00+13:00`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric" });

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function headings(body: string) {
  return body
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => {
      const text = l.slice(3).trim();
      return { text, id: slugify(text) };
    });
}

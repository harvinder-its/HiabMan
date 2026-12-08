import type { Faq } from "./services";
import { posts1 } from "./posts/posts-1";
import { posts2 } from "./posts/posts-2";

export type Category = { slug: string; name: string; description: string; intro: string; service: string };

export const categories: Category[] = [
  {
    slug: "hiab-guides",
    name: "HIAB Guides",
    description: "Plain-English guides to HIAB trucks, crane trucks and how truck-mounted lifting works.",
    intro:
      "Not sure whether you need a HIAB, a crane truck or a mobile crane? These guides explain how truck-mounted cranes work, what they can lift and how to pick the right machine for your job. They are written for homeowners and small builders who want a straight answer before they book.",
    service: "hiab-truck-hire",
  },
  {
    slug: "pricing-planning",
    name: "Pricing & Planning",
    description: "What affects HIAB hire costs and how to plan and prepare for a lift in Auckland.",
    intro:
      "Most of the cost and time on a HIAB job comes down to planning: distance, weight, reach and site access. These articles explain how HIAB hire is priced in Auckland and how to get your site ready so the lift is quick, safe and on budget.",
    service: "hiab-truck-hire",
  },
  {
    slug: "spa-pools",
    name: "Spa Pools",
    description: "How to drain, prepare the base and lift and place a spa pool or hot tub, with NZ rules and HIAB hire tips.",
    intro:
      "Spa pools are one of the most common things we lift. These guides cover draining a spa, preparing the base or deck, and moving a spa across the backyard or across Auckland, including lifts over fences and houses.",
    service: "spa-pool-delivery",
  },
  {
    slug: "sheds-sleepouts",
    name: "Sheds & Sleepouts",
    description: "Moving sleepouts, sheds and cabins, plus the NZ consent rules to know first.",
    intro:
      "Sleepouts, sheds and cabins are a popular way to add space to an Auckland section. These articles cover how small buildings are moved with a HIAB and the New Zealand consent rules to check before you buy or relocate one.",
    service: "shed-sleepout-relocation",
  },
  {
    slug: "shipping-containers",
    name: "Shipping Containers",
    description: "Container sizes, weights and how to deliver or move a container on your property.",
    intro:
      "Shipping containers make great storage for homes, farms and building sites. Here you will find container sizes and weights, and practical advice on delivering or moving a container on your property.",
    service: "shipping-container-transport",
  },
  {
    slug: "builders-construction",
    name: "Builders & Construction",
    description: "HIAB deliveries and lifting for building sites, renovations and trades.",
    intro:
      "For builders, renovators and trades: how HIAB deliveries work, what to ask your supplier, and how to get heavy materials like steel, trusses and blocks placed where your crew needs them.",
    service: "construction-materials-delivery",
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

import { areas } from "./areas";
import { blogAuthor } from "./credentials";
import type { Faq, Service } from "./services";
import { services } from "./services";
import { site } from "./site";

export const BUSINESS_ID = `${site.url}/#business`;
export const WEBSITE_ID = `${site.url}/#website`;

export const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

export const businessDescription =
  "Auckland HIAB truck hire specialist. Certified operator for lifting, transporting and placing spa pools, sheds, sleepouts, containers, steel beams, machinery and building materials. Tight access experts, 7 days.";

export function businessLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MovingCompany", "LocalBusiness"],
        "@id": BUSINESS_ID,
        name: site.name,
        url: site.url,
        logo: abs("/images/hiabman-logo.webp"),
        image: [abs("/images/hiab-truck-hire-auckland-hero.webp"), abs("/images/fassi-hiab-crane-truck-auckland.webp")],
        description: businessDescription,
        telephone: "+64220334410",
        email: site.email,
        priceRange: "$$",
        address: { "@type": "PostalAddress", addressLocality: "Auckland", addressRegion: "Auckland", addressCountry: "NZ" },
        areaServed: [
          { "@type": "City", name: "Auckland" },
          ...areas.map((a) => ({ "@type": "Place", name: `${a.name}, Auckland` })),
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "09:00",
            closes: "17:00",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+64220334410",
          email: site.email,
          contactType: "customer service",
          areaServed: "NZ",
          availableLanguage: "English",
        },
        sameAs: [site.facebook, site.instagram, site.googleProfile],
        // No self-serving aggregateRating here. Google does not render stars
        // from a business's own markup, and the count would drift out of sync
        // with the live Google Business Profile (3 reviews). Real stars come
        // from the GBP link in sameAs, not from this schema.
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "HIAB services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, url: abs(`/services/${s.slug}`) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: site.name,
        publisher: { "@id": BUSINESS_ID },
        inLanguage: "en-NZ",
      },
    ],
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function webPageLd(opts: { path: string; name: string; description: string; type?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    inLanguage: "en-NZ",
  };
}

export function serviceLd(s: Service, opts?: { areaName?: string; path?: string }) {
  const area = opts?.areaName;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(opts?.path ?? `/services/${s.slug}`)}#service`,
    name: area ? `${s.name} ${area}` : s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: abs(opts?.path ?? `/services/${s.slug}`),
    image: abs(s.image.src),
    provider: { "@id": BUSINESS_ID },
    areaServed: area
      ? { "@type": "Place", name: `${area}, Auckland, New Zealand` }
      : { "@type": "City", name: "Auckland", address: { "@type": "PostalAddress", addressCountry: "NZ" } },
  };
}

export function blogPostingLd(p: {
  slug: string;
  title: string;
  metaDescription: string;
  date: string;
  updated?: string;
  image: string;
  keyword: string;
  categoryName?: string;
  wordCount: number;
}) {
  const url = abs(`/blog/${p.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    headline: p.title,
    description: p.metaDescription,
    image: { "@type": "ImageObject", url: abs(p.image), width: 1200, height: 630 },
    datePublished: `${p.date}T09:00:00+13:00`,
    dateModified: `${p.updated ?? p.date}T09:00:00+13:00`,
    // Named operator once credentials are confirmed; brand otherwise.
    author: blogAuthor()?.name
      ? { "@type": "Person", name: blogAuthor()!.name, jobTitle: blogAuthor()?.role, url: abs("/about") }
      : { "@type": "Organization", name: "HiabMan", url: site.url },
    publisher: {
      "@type": "Organization",
      "@id": BUSINESS_ID,
      name: "HiabMan",
      logo: { "@type": "ImageObject", url: abs("/images/hiabman-logo.webp") },
    },
    articleSection: p.categoryName,
    keywords: p.keyword,
    wordCount: p.wordCount,
    inLanguage: "en-NZ",
    isPartOf: { "@type": "Blog", "@id": `${site.url}/blog#blog` },
  };
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${site.url}/images/hiab-truck-hire-auckland-hero.webp`,
        `${site.url}/images/fassi-hiab-crane-truck-auckland.webp`,
        `${site.url}/images/hiab-crane-truck-rear-view-auckland.webp`,
        `${site.url}/images/hiab-truck-flat-deck-auckland.webp`,
      ],
    },
  ];
}

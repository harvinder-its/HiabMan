import { getCategory, posts } from "@/lib/blog";
import { abs } from "@/lib/schema";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${abs(`/blog/${p.slug}`)}</link>
      <guid>${abs(`/blog/${p.slug}`)}</guid>
      <pubDate>${new Date(`${p.date}T09:00:00+13:00`).toUTCString()}</pubDate>
      <category>${esc(getCategory(p.category)?.name ?? "")}</category>
      <description>${esc(p.excerpt)}</description>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>HiabMan Blog</title>
    <link>${site.url}/blog</link>
    <description>HIAB hire guides and tips from HiabMan, Auckland.</description>
    <language>en-nz</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

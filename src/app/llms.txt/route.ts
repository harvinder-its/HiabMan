import { areas } from "@/lib/areas";
import { generalFaqs } from "@/lib/faqs";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/**
 * llms.txt is a plain-text, LLM-friendly summary of the site so AI search
 * engines and chat assistants can describe HiabMan accurately without
 * crawling every page. Generated from the same data files the pages use,
 * so it stays in sync automatically.
 */

const flatFaqs = generalFaqs.flatMap((g) => g.faqs);

const lines = [
  `# ${site.name}`,
  ``,
  `${site.name} is an owner-operated HIAB truck hire business covering ${site.serviceArea.charAt(0) + site.serviceArea.slice(1).toLowerCase()}. A Fassi crane truck driven by one certified operator: lifting, transporting and placing heavy items such as spa pools, sheds, sleepouts, shipping containers, steel beams, portacoms, concrete products, machinery, generators, HVAC units and building materials.`,
  ``,
  `## Contact`,
  `- Phone / text: ${site.phoneDisplay} (${site.phoneHref})`,
  `- Email: ${site.email}`,
  `- Web: ${site.url}`,
  `- Availability: ${site.availability}`,
  `- Google reviews: ${site.googleProfile}`,
  ``,
  `## Services`,
  ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.cardText}`),
  ``,
  `## Service areas`,
  `All of Auckland, including: ${areas.map((a) => a.name).join(", ")}.`,
  ``,
  `## Key facts`,
  ...flatFaqs.map((f) => `- ${f.q} ${f.a}`),
  ``,
  `## Key pages`,
  `- [Home](${site.url}/): HIAB truck hire Auckland overview`,
  `- [Services](${site.url}/services): full service list`,
  `- [Areas](${site.url}/areas): suburb by suburb access notes`,
  `- [FAQ](${site.url}/faq): questions and answers about HIAB hire`,
  `- [Blog](${site.url}/blog): guides on spa pool moves, sleepout moves, containers, cost and site preparation`,
  `- [Get a quote](${site.url}/contact): quote request form`,
];

export function GET() {
  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

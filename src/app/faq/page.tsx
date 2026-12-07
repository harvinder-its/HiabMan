import Link from "next/link";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { generalFaqs } from "@/lib/faqs";
import { pageMeta } from "@/lib/meta";
import { faqLd, webPageLd } from "@/lib/schema";
import { services } from "@/lib/services";

const title = "HIAB Hire FAQ | Costs, Weight Limits & Booking | HiabMan Auckland";
const description =
  "Answers to common HIAB hire questions: what a HIAB is, how much it costs, weight limits, same-day bookings, site preparation and the Auckland areas we cover.";

export const metadata = pageMeta({ title, description, path: "/faq" });

export default function FaqPage() {
  const all = generalFaqs.flatMap((g) => g.faqs);
  return (
    <>
      <JsonLd data={[webPageLd({ path: "/faq", name: title, description }), faqLd(all)]} />
      <PageHero
        eyebrow="Questions & Answers"
        title="HIAB Hire FAQ"
        intro="Everything you need to know before booking a HIAB truck in Auckland. Can't find your answer? Call or text 022 033 4410."
        image={{ src: "/images/hiab-truck-flat-deck-auckland.webp", alt: "HiabMan HIAB truck, frequently asked questions" }}
        crumbs={[{ name: "FAQ", path: "/faq" }]}
      />

      <section className="section">
        <div className="container narrow">
          {generalFaqs.map((g) => (
            <div key={g.group} className="faq-group">
              <h2>{g.group}</h2>
              <FaqList faqs={g.faqs} />
            </div>
          ))}
          <div className="faq-group prose">
            <h2>Questions about a specific service</h2>
            <p>
              Each service page has its own FAQ, and our <Link href="/blog">blog</Link> has detailed guides:
            </p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}#faq`}>{s.name} FAQ</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <QuoteSection />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ServiceCards } from "@/components/Cards";
import { ThumbsUp } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import QuoteSection from "@/components/QuoteSection";
import { pageMeta } from "@/lib/meta";
import { webPageLd } from "@/lib/schema";
import { services } from "@/lib/services";
import { reasons } from "@/lib/site";
import { credentials, hasOperator, hasSpecs, hasTrust } from "@/lib/credentials";

const title = "About HiabMan | Owner-Operated HIAB Truck Hire in Auckland";
const description =
  "HiabMan is an owner-operated HIAB truck hire business in Auckland. One truck, one certified operator, upfront quotes and tight access expertise.";

export const metadata = pageMeta({ title, description, path: "/about" });

export default function AboutPage() {
  const op = credentials.operator;
  const specs = credentials.specs;
  const showPeople = hasOperator() || hasTrust();
  const showSpecs = hasSpecs();
  return (
    <>
      <JsonLd data={webPageLd({ path: "/about", name: title, description, type: "AboutPage" })} />
      <PageHero
        eyebrow="About Us"
        title="About HiabMan"
        intro="Auckland's dedicated HIAB truck hire specialist. One truck, one experienced operator and a simple promise: turn up on time, lift safely and place it exactly where you need it."
        image={{ src: "/images/fassi-hiab-crane-truck-auckland.webp", alt: "The HiabMan Fassi HIAB crane truck" }}
        crumbs={[{ name: "About", path: "/about" }]}
      />

      <section className="section">
        <div className="container why-grid">
          <div className="prose">
            <h2>Owner-operated, start to finish</h2>
            <p>
              HiabMan is a small, owner-operated business. When you call or text, you talk to the same person who will
              turn up with the truck. There are no call centres or handovers, so the details you give us are the details
              we work from on the day.
            </p>
            <p>
              We run a compact HIAB crane truck that suits the kind of work most Auckland customers need: spa pools over
              fences, sheds and sleepouts into backyards, containers onto tight sites and building materials onto
              residential builds.
            </p>
            <h2>Built for tight access</h2>
            <p>
              Large crane trucks are great for big commercial lifts, but they struggle on narrow driveways, steep sections
              and infill sites. Being smaller means we can get closer to where the load needs to go, which makes lifts
              safer and often cheaper. Read more about our{" "}
              <Link href="/services/residential-lifting">residential and tight access lifting</Link>.
            </p>
            <h2>Our truck and crane</h2>
            <p>
              We run a compact flat deck truck with a Fassi F65 loader crane. Every lift is checked against the crane&rsquo;s
              load chart before we book it, so you know up front whether the job is a fit. Send us the item&rsquo;s weight
              and where it needs to go, and we will confirm.
            </p>
            <h2>How we work</h2>
            <ul className="why-mini">
              {reasons.map((r) => (
                <li key={r.title}>
                  <ThumbsUp size={18} />
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="why-image">
            <Image
              src="/images/hiab-crane-truck-rear-view-auckland.webp"
              alt="Rear view of the HiabMan HIAB crane truck"
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-head">
            <h2>What we can do for you</h2>
            <p className="section-sub">
              See all our <Link href="/services">HIAB services</Link> or check the <Link href="/areas">areas we cover</Link>.
            </p>
          </div>
          <ServiceCards items={services.slice(0, 4)} />
        </div>
      </section>

      {showPeople && (
        <section className="section credentials">
          <div className="container content-grid">
            <div className="prose">
              <div className="credentials-head">
                {op?.photo ? (
                  <Image
                    src={op.photo}
                    alt={`${op.name ?? "The HiabMan operator"}, certified HIAB operator`}
                    width={120}
                    height={120}
                    className="credentials-photo"
                  />
                ) : null}
                <div>
                  <h2>{op?.name ?? "Your HiabMan operator"}</h2>
                  {op?.role && <p className="credentials-role">{op.role}</p>}
                  {op?.since && <p className="credentials-since">In the trade since {op.since}</p>}
                </div>
              </div>
              {op?.bio && <p>{op.bio}</p>}
              {(op?.certifications?.length ?? 0) > 0 && (
                <>
                  <h3>Qualifications</h3>
                  <ul className="tick-list">
                    {(op?.certifications ?? []).map((c, i) => (
                      <li key={i}>
                        {c.name}
                        {c.issuer && ` (${c.issuer})`}
                        {c.year && `, ${c.year}`}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {credentials.nzbn && (
                <div className="callout">
                  <strong>New Zealand Business Number:</strong> {credentials.nzbn}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {showSpecs && (
        <section className="section soft credentials-specs">
          <div className="container">
            <div className="section-head">
              <h2>The truck and crane we work from</h2>
              <p className="section-sub">Every job is planned around the machine below.</p>
            </div>
            <div className="specs-grid">
              {specs?.crane && <div className="spec-card"><span>Crane</span><p>{specs.crane}</p></div>}
              {specs?.truck && <div className="spec-card"><span>Truck</span><p>{specs.truck}</p></div>}
              {specs?.liftCapacity && <div className="spec-card"><span>Lift capacity</span><p>{specs.liftCapacity}</p></div>}
              {specs?.reach && <div className="spec-card"><span>Reach</span><p>{specs.reach}</p></div>}
              {specs?.deckSize && <div className="spec-card"><span>Deck size</span><p>{specs.deckSize}</p></div>}
            </div>
            {credentials.insurance && (
              <div className="callout">
                <strong>Cover:</strong> {credentials.insurance}
              </div>
            )}
          </div>
        </section>
      )}

      <QuoteSection />
    </>
  );
}

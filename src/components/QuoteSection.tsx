import QuoteForm from "@/components/QuoteForm";
import { Clock, Mail, MapPin, Phone } from "@/components/Icons";
import { site } from "@/lib/site";

export default function QuoteSection({
  heading = "Get a free quote",
  text = "Tell us what needs lifting and where. We'll come back with a clear price, usually within the hour.",
  defaultLocation,
  headingLevel = "h2",
}: {
  heading?: string;
  text?: string;
  defaultLocation?: string;
  headingLevel?: "h1" | "h2";
}) {
  const H = headingLevel;
  return (
    <section className="section contact" id="quote">
      <div className="container contact-grid">
        <div>
          <H className="contact-title">{heading}</H>
          <p className="section-sub">{text}</p>
          <ul className="contact-list">
            <li>
              <span className="contact-icon">
                <Phone size={22} />
              </span>
              <div>
                <small>Call or text</small>
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </div>
            </li>
            <li>
              <span className="contact-icon">
                <Mail size={22} />
              </span>
              <div>
                <small>Email</small>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </li>
            <li>
              <span className="contact-icon">
                <MapPin size={22} />
              </span>
              <div>
                <small>Service area</small>
                <strong>{site.serviceArea}</strong>
              </div>
            </li>
            <li>
              <span className="contact-icon">
                <Clock size={22} />
              </span>
              <div>
                <small>Availability</small>
                <strong>{site.availability}</strong>
              </div>
            </li>
          </ul>
        </div>
        <QuoteForm defaultLocation={defaultLocation} />
      </div>
    </section>
  );
}

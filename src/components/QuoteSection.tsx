import QuoteForm from "@/components/QuoteForm";
import { Clock, Mail, MapPin, Phone } from "@/components/Icons";
import { site } from "@/lib/site";

export default function QuoteSection({
  heading = "Get a Free Quote Today",
  text = "Ready to get your job done? Reach out and we'll give you a fast, no-obligation quote. We're friendly, responsive, and easy to deal with.",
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
          <p className="eyebrow eyebrow-muted">Let&rsquo;s Talk</p>
          <H className="contact-title">{heading}</H>
          <p className="section-sub left">{text}</p>
          <ul className="contact-list">
            <li>
              <span className="contact-icon">
                <Phone size={22} />
              </span>
              <div>
                <small>Phone / Text</small>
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
                <small>Service Area</small>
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

import Image from "next/image";
import Header from "@/components/Header";
import QuoteForm from "@/components/QuoteForm";
import {
  CircleArrowDown,
  Clock,
  FacebookIcon,
  InstagramIcon,
  Mail,
  MapPin,
  Phone,
  serviceIcons,
  ThumbsUp,
} from "@/components/Icons";
import { gallery, heroStats, liftItems, reasons, services, site, steps, testimonials } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        {/* Hero */}
        <section className="hero" id="top">
          <Image
            src="/images/hiab-truck-hire-auckland-hero.webp"
            alt="HiabMan HIAB crane truck parked on a residential driveway in Auckland"
            fill
            priority
            sizes="100vw"
            className="hero-bg"
          />
          <div className="hero-overlay" />
          <div className="container hero-content">
            <p className="hero-eyebrow">HIAB Truck Hire · Auckland</p>
            <h1>Reliable HIAB Truck Hire in Auckland</h1>
            <p className="hero-lead">
              Auckland&rsquo;s dedicated HIAB truck hire specialist. One truck, one experienced operator, ready to tackle
              any lifting and transport job, big or small.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-red btn-lg">
                <Phone size={20} /> Get a Free Quote
              </a>
              <a href="#services" className="btn btn-outline btn-lg">
                <Clock size={20} /> Our Services
              </a>
            </div>
            <ul className="hero-stats">
              {heroStats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Services */}
        <section className="section services" id="services">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow">What We Do</p>
              <h2>HIAB Services</h2>
              <p className="section-sub">
                From tight residential access to large commercial sites, our HIAB truck handles it all with precision and
                care.
              </p>
            </div>
            <div className="service-grid">
              {services.map((s) => {
                const Icon = serviceIcons[s.icon];
                return (
                  <article key={s.title} className="service-card">
                    <span className="service-icon">
                      <Icon size={26} />
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* What we lift */}
        <section className="section lift" id="what">
          <div className="container">
            <p className="eyebrow eyebrow-white">No Job Too Heavy</p>
            <h2>What We Can Lift</h2>
            <p className="lift-sub">
              Our HIAB crane handles a massive range of items. If it&rsquo;s heavy and needs moving, chances are we can
              handle it.
            </p>
            <ul className="lift-tags">
              {liftItems.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Why us */}
        <section className="section why" id="why">
          <div className="container why-grid">
            <div>
              <p className="eyebrow">Why Choose HiabMan</p>
              <h2>The HIAB Specialists</h2>
              <p className="section-sub left">
                Getting your job done with HiabMan is easy. Certified, insured and built for the jobs bigger trucks
                can&rsquo;t reach.
              </p>
              <ul className="why-list">
                {reasons.map((r) => (
                  <li key={r.title}>
                    <span className="why-icon">
                      <ThumbsUp size={20} />
                    </span>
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
                src="/images/fassi-hiab-crane-truck-auckland.webp"
                alt="Fassi HIAB crane on the HiabMan truck, ready for lifting work in Auckland"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section how" id="how">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow">Simple Process</p>
              <h2>How It Works</h2>
              <p className="section-sub">
                Getting your job done with HiabMan is easy. Four simple steps from enquiry to completion.
              </p>
            </div>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.title}>
                  <CircleArrowDown size={64} strokeWidth={1.5} className="step-icon" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section reviews">
          <div className="container">
            <div className="section-head center">
              <p className="eyebrow">Customer Reviews</p>
              <h2>What Our Clients Say</h2>
            </div>
            <div className="review-grid">
              {testimonials.map((t) => (
                <figure key={t.name} className="review-card">
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="section gallery" id="gallery">
          <div className="container gallery-grid">
            <div className="gallery-title">
              <p className="eyebrow">Our Gallery</p>
              <h2>Gallery</h2>
            </div>
            {gallery.map((g) => (
              <div key={g.src} className="gallery-item">
                <Image src={g.src} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 25vw" />
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="section contact" id="contact">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow eyebrow-muted">Let&rsquo;s Talk</p>
              <h2>Get a Free Quote Today</h2>
              <p className="section-sub left">
                Ready to get your job done? Reach out and we&rsquo;ll give you a fast, no-obligation quote. We&rsquo;re
                friendly, responsive, and easy to deal with.
              </p>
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
            <QuoteForm />
          </div>
        </section>

        <section className="map" aria-label="HiabMan service area map">
          <iframe
            src={site.mapEmbed}
            title="HiabMan Auckland on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Image src="/images/hiabman-logo-white.webp" alt="HiabMan logo" width={107} height={125} />
            <p className="footer-tag">HIAB Truck Hire Specialists · Auckland, New Zealand</p>
            <div className="socials">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="HiabMan on Facebook">
                <FacebookIcon />
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="HiabMan on Instagram">
                <InstagramIcon />
              </a>
            </div>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#services">Services</a>
            <a href="#what">What We Lift</a>
            <a href="#why">Why Us</a>
            <a href="#contact">Contact</a>
          </nav>
          <p className="copyright">© {new Date().getFullYear()} HiabMan.co.nz · All rights reserved</p>
        </div>
        <div className="container powered">
          Powered By{" "}
          <a href="https://thehawktech.com/" target="_blank" rel="noopener">
            The Hawk Tech
          </a>
        </div>
      </footer>

      <a href={site.phoneHref} className="mobile-call" aria-label={`Call HiabMan on ${site.phoneDisplay}`}>
        <Phone size={20} /> Call {site.phoneDisplay}
      </a>
    </>
  );
}

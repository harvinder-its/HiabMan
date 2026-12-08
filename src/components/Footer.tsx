import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, Mail, Phone } from "@/components/Icons";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-cols">
        <div className="footer-brand">
          <Link href="/" aria-label="HiabMan home">
            <Image src="/images/hiabman-logo-white.webp" alt="HiabMan logo" width={72} height={84} />
          </Link>
          <p className="footer-tag">HIAB truck hire specialists in Auckland, New Zealand. Certified operator, fully insured, 7 days.</p>
          <p className="footer-contact">
            <a href={site.phoneHref}>
              <Phone size={16} /> {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail size={16} /> {site.email}
            </a>
          </p>
          <div className="socials">
            <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="HiabMan on Facebook">
              <FacebookIcon />
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="HiabMan on Instagram">
              <InstagramIcon />
            </a>
          </div>
        </div>
        <nav aria-label="Services">
          <p className="footer-head">Services</p>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Service areas">
          <p className="footer-head">Service areas</p>
          <ul className="footer-areas">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`}>HIAB hire {a.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <p className="footer-head">Company</p>
          <ul>
            <li>
              <Link href="/about">About HiabMan</Link>
            </li>
            <li>
              <Link href="/faq">HIAB hire FAQ</Link>
            </li>
            <li>
              <Link href="/blog">Blog and guides</Link>
            </li>
            <li>
              <Link href="/contact">Contact and quote</Link>
            </li>
            <li>
              <Link href="/privacy-policy">Privacy policy</Link>
            </li>
            <li>
              <a href={site.googleProfile} target="_blank" rel="noopener noreferrer">
                Google reviews
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} HiabMan.co.nz. All rights reserved.</span>
        <span>
          Powered by{" "}
          <a href="https://thehawktech.com/" target="_blank" rel="noopener nofollow">
            The Hawk Tech
          </a>
        </span>
      </div>
    </footer>
  );
}

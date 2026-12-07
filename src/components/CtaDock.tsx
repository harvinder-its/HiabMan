import QuoteLink from "@/components/QuoteLink";
import { Phone } from "@/components/Icons";
import { site } from "@/lib/site";

/**
 * Desktop call/quote dock. Mobile visitors get the fixed bottom bar
 * (.mobile-call); on desktop there was no persistent action, so this
 * keeps one call and one quote tap within reach on every page, where
 * the quote form is far away on long pages. Clicks are picked up by
 * the delegated CTA tracker, so every tap is recorded as a lead.
 */
export default function CtaDock() {
  return (
    <div className="cta-dock">
      <a href={site.phoneHref} className="btn btn-white cta-dock-call">
        <Phone size={18} /> Call {site.phoneDisplay}
      </a>
      <QuoteLink className="btn btn-red cta-dock-quote">Get a free quote</QuoteLink>
    </div>
  );
}

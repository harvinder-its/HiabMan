import Link from "next/link";
import { Phone } from "@/components/Icons";
import { site } from "@/lib/site";

/**
 * A slim mid-page conversion band for long content pages.
 * Visitors who are halfway through a guide and have not reached the
 * quote form at the bottom get a second chance to convert, instead of
 * leaving with the answer but without the job.
 */
export default function MidCta({ service }: { service?: string }) {
  const label = service ? ` a ${service.toLowerCase()} quote` : " a quote";
  return (
    <section className="mid-cta">
      <div className="container mid-cta-inner">
        <div>
          <p className="mid-cta-title">Ready for{label}?</p>
          <p>We come back fast, usually within the hour. Upfront price, no hidden fees.</p>
        </div>
        <div className="mid-cta-actions">
          <Link href="#quote" className="btn btn-red">
            Get a free quote
          </Link>
          <a href={site.phoneHref} className="btn btn-outline">
            <Phone size={18} /> {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
